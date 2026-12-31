/* 站内作画工具（纯前端，零外部依赖）
 *
 * 设计要点
 *   1. 每一笔先画在临时画布上，抬笔时按「笔刷基色 alpha × 不透明度」整体压到图层，
 *      同一笔内部不会因分段叠色出现深浅接缝；喷枪/水彩在临时画布内逐点累积，
 *      所以一笔之内可以有由浅到深的堆叠。
 *   2. 图层是独立画布，显示画布每次只做一次合成，用 requestAnimationFrame 节流。
 *   3. 撤销记录「改动前的图层快照」，栈深有限，内存可控。
 *   4. 所有文案按 <html lang> 取中英，中英两个页面共用这一份脚本。
 */
(function () {
  'use strict';

  var host = document.getElementById('dp');
  if (!host) return;

  var ZH = /^zh/i.test(document.documentElement.lang || '');
  var T = ZH
    ? {
        pencil: '铅笔', ink: '墨线', marker: '马克笔', airbrush: '喷枪',
        watercolor: '水彩', eraser: '橡皮', fill: '填充', picker: '吸管',
        undo: '撤销', redo: '重做', save: '保存 PNG', focus: '浮动画布 (Alt+F)',
        newDoc: '重新开始', hide: '隐藏这一层', show: '显示这一层',
        focusOn: '画布已浮在页面上，Esc 退回正文',
        focusOff: '已回到页面',
        brush: '画笔', color: '颜色', layers: '图层', paper: '纸张',
        size: '尺寸', opacity: '浓度', add: '新增', merge: '合并', clear: '清空',
        layer: '图层', white: '白纸', cream: '米黄', none: '透明',
        device: '数位板', pressure: '压感', pressureNote: '按压力度控制笔号',
        devNone: '未检测到。插上数位板后直接落笔即可，浏览器不需要额外授权。',
        devMouse: '当前是鼠标或触控板，没有压力数据，笔号按设定值走。',
        devTouch: '当前是触屏：可以手指画，但没有压感。',
        devPen: '已连接压感笔，压力实时显示在上方。',
        penFirst: '已识别数位板，压感生效',
        penOff: '压感已关闭',
        hint: '拖动即可作画 · [ ] 调笔号 · Ctrl+Z 撤销',
        saved: '已导出 PNG',
        restored: '已恢复上次没画完的作品',
        cleared: '已清空当前图层',
        hidden: '当前图层被隐藏了，点亮眼睛再画',
        merged: '已向下合并',
        filled: '已填充',
        picked: '已取色',
        onlyOne: '只有这一层，无法再合并或删除',
        confirmClear: '清空当前图层上的内容？',
        confirmNew: '重新开始会清掉整幅画，确定吗？',
        pickEmpty: '这里没有可吸取的颜色'
      }
    : {
        pencil: 'Pencil', ink: 'Ink', marker: 'Marker', airbrush: 'Airbrush',
        watercolor: 'Watercolor', eraser: 'Eraser', fill: 'Fill', picker: 'Eyedropper',
        undo: 'Undo', redo: 'Redo', save: 'Save PNG', focus: 'Float canvas (Alt+F)',
        newDoc: 'Start over', hide: 'Hide this layer', show: 'Show this layer',
        focusOn: 'Canvas floated above the page — Esc to go back',
        focusOff: 'Back to the page',
        brush: 'Brush', color: 'Color', layers: 'Layers', paper: 'Paper',
        size: 'Size', opacity: 'Strength', add: 'Add', merge: 'Merge', clear: 'Clear',
        layer: 'Layer', white: 'White', cream: 'Cream', none: 'Clear',
        device: 'Tablet', pressure: 'Pressure', pressureNote: 'Pressure drives size',
        devNone: 'Not detected. Plug in a tablet and just draw — no browser permission needed.',
        devMouse: 'Mouse or trackpad: no pressure data, the brush uses your size setting.',
        devTouch: 'Touch screen: fingers work, but there is no pressure.',
        devPen: 'Pen connected, live pressure is shown above.',
        penFirst: 'Tablet recognised — pressure is active',
        penOff: 'Pressure turned off',
        hint: 'Drag to draw · [ ] brush size · Ctrl+Z undo',
        saved: 'PNG exported',
        restored: 'Restored your unfinished drawing',
        cleared: 'Current layer cleared',
        hidden: 'This layer is hidden — switch the eye back on',
        merged: 'Merged down',
        filled: 'Filled',
        picked: 'Color picked',
        onlyOne: 'Only one layer left',
        confirmClear: 'Clear everything on this layer?',
        confirmNew: 'Start over will wipe the whole drawing. Continue?',
        pickEmpty: 'No color to pick here'
      };

  var W = 1280;
  var H = 960;
  var STORE_KEY = 'dp:autosave:v1';
  var UNDO_MAX = 12;

  /* 笔刷：alpha 为整笔压到图层的基色强度，gap 为落点间距（相对半径），growth 为整体胖瘦 */
  var BRUSH = {
    pencil: { alpha: 0.95, gap: 0.09, soft: 0, growth: 1.0 },
    ink: { alpha: 1, gap: 0.06, soft: 0, growth: 1.0 },
    marker: { alpha: 0.42, gap: 0.1, soft: 0, growth: 1.15, blend: 'multiply' },
    airbrush: { alpha: 1, gap: 0.16, soft: 1, stampAlpha: 0.045, growth: 1.25, blend: 'source-over' },
    watercolor: { alpha: 1, gap: 0.1, soft: 1, stampAlpha: 0.05, growth: 1.3, blend: 'multiply' },
    eraser: { alpha: 1, gap: 0.07, soft: 0, growth: 1.0, erase: true }
  };

  var PAPER = {
    white: { fill: '#ffffff', css: '#ffffff' },
    cream: { fill: '#f7f2e6', css: '#f7f2e6' },
    none: { fill: '', css: '#ffffff' }
  };

  var TOOLS = ['pencil', 'ink', 'marker', 'airbrush', 'watercolor', 'eraser', 'fill', 'picker'];
  var TOOL_ICONS = {
    pencil: 'fa-solid fa-pencil',
    ink: 'fa-solid fa-pen-nib',
    marker: 'fa-solid fa-highlighter',
    airbrush: 'fa-solid fa-spray-can',
    watercolor: 'fa-solid fa-droplet',
    eraser: 'fa-solid fa-eraser',
    fill: 'fa-solid fa-fill-drip',
    picker: 'fa-solid fa-eye-dropper'
  };
  var SWATCHES = [
    '#23201b', '#ffffff', '#8c3b1f', '#c2410c', '#a16207', '#4d5d3a',
    '#2f4f6f', '#3f3a63', '#7a4b6b', '#5b5650', '#a8a29e', '#d9d2c2'
  ];

  var state = { tool: 'pencil', color: '#23201b', size: 8, opacity: 100, paper: 'white', pressure: true };
  var device = 'none'; // none | mouse | touch | pen
  var penSeen = false;
  var layers = [];
  var active = 0;
  var undoStack = [];
  var redoStack = [];
  var drawing = null;
  var rafId = 0;
  var saveTimer = 0;
  var statusTimer = 0;
  var floating = false;
  var homeParent = host.parentNode;
  var homeNext = host.nextSibling;
  var restoreToken = 0; // 自动恢复还没落地时用户就动手了，就丢掉这次恢复

  /* ---------------- 界面骨架 ---------------- */
  host.classList.add('dp-ready');
  host.innerHTML =
    '<div class="dp-rail" role="toolbar" aria-label="' + T.brush + '"></div>' +
    '<div class="dp-stage"><div class="dp-board">' +
    '<canvas id="dp-canvas" class="dp-canvas" aria-label="' + (ZH ? '画布' : 'Canvas') + '"></canvas>' +
    '<div class="dp-ring" aria-hidden="true"></div>' +
    '<div class="dp-hint">' + T.hint + '</div>' +
    '</div></div>' +
    '<div class="dp-panel">' +
    '<div class="dp-card"><h4>' + T.brush + '</h4>' +
    '<div class="dp-row"><span>' + T.size + '</span>' +
    '<input type="range" id="dp-size" min="1" max="120" step="1" value="8" aria-label="' + T.size + '">' +
    '<output id="dp-size-v">8</output></div>' +
    '<div class="dp-row"><span>' + T.opacity + '</span>' +
    '<input type="range" id="dp-opacity" min="5" max="100" step="1" value="100" aria-label="' + T.opacity + '">' +
    '<output id="dp-opacity-v">100%</output></div>' +
    '<div class="dp-paper">' +
    '<button type="button" data-paper="white">' + T.white + '</button>' +
    '<button type="button" data-paper="cream">' + T.cream + '</button>' +
    '<button type="button" data-paper="none">' + T.none + '</button>' +
    '</div></div>' +
    '<div class="dp-card"><h4>' + T.device + '</h4>' +
    '<div class="dp-row dp-switch-row"><span>' + T.pressure + '</span>' +
    '<label class="dp-switch"><input type="checkbox" id="dp-pressure" checked aria-label="' + T.pressure + '"><i></i></label>' +
    '<span class="dp-switch-note">' + T.pressureNote + '</span></div>' +
    '<div class="dp-meter" id="dp-meter"><div class="dp-meter-fill" id="dp-meter-fill"></div></div>' +
    '<div class="dp-device" id="dp-device">' + T.devNone + '</div>' +
    '</div>' +
    '<div class="dp-card"><h4>' + T.color + '</h4>' +
    '<div class="dp-color"><input type="color" id="dp-color" value="#23201b" aria-label="' + T.color + '">' +
    '<span id="dp-color-hex">#23201b</span></div>' +
    '<div class="dp-swatches" id="dp-swatches"></div></div>' +
    '<div class="dp-card dp-card-layers"><h4>' + T.layers + '</h4>' +
    '<div class="dp-layers" id="dp-layers"></div>' +
    '<div class="dp-layer-ops">' +
    '<button type="button" class="dp-btn" data-act="add">' + T.add + '</button>' +
    '<button type="button" class="dp-btn" data-act="merge">' + T.merge + '</button>' +
    '<button type="button" class="dp-btn" data-act="clear">' + T.clear + '</button>' +
    '</div><div class="dp-status" id="dp-status" role="status"></div></div>' +
    '</div>';

  var rail = host.querySelector('.dp-rail');
  var statusEl = host.querySelector('#dp-status');
  var layersEl = host.querySelector('#dp-layers');
  var ring = host.querySelector('.dp-ring');
  var hintEl = host.querySelector('.dp-hint');
  var sizeInput = host.querySelector('#dp-size');
  var sizeOut = host.querySelector('#dp-size-v');
  var opInput = host.querySelector('#dp-opacity');
  var opOut = host.querySelector('#dp-opacity-v');
  var colorInput = host.querySelector('#dp-color');
  var colorHex = host.querySelector('#dp-color-hex');
  var swatchBox = host.querySelector('#dp-swatches');
  var meterEl = host.querySelector('#dp-meter');
  var meterFill = host.querySelector('#dp-meter-fill');
  var deviceEl = host.querySelector('#dp-device');
  var pressureInput = host.querySelector('#dp-pressure');

  /* ---------------- 画布 ---------------- */
  var view = host.querySelector('#dp-canvas');
  var viewCtx = view.getContext('2d');
  view.width = W;
  view.height = H;

  function newCanvas() {
    var c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    return c;
  }

  var strokeCanvas = newCanvas();
  var strokeCtx = strokeCanvas.getContext('2d');

  /* ---------------- 图层 ---------------- */
  function addLayer() {
    var c = newCanvas();
    var layer = {
      id: 'l' + Date.now().toString(36) + Math.random().toString(16).slice(2, 6),
      name: T.layer + ' ' + (layers.length + 1),
      canvas: c,
      ctx: c.getContext('2d', { willReadFrequently: true }),
      visible: true,
      opacity: 1
    };
    layers.push(layer);
    active = layers.length - 1;
    return layer;
  }

  function activeLayer() {
    return layers[active];
  }

  function findLayer(id) {
    for (var i = 0; i < layers.length; i++) if (layers[i].id === id) return layers[i];
    return null;
  }

  function paintPaper(ctx) {
    var p = PAPER[state.paper];
    if (!p.fill) return;
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = p.fill;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  function composite() {
    rafId = 0;
    viewCtx.setTransform(1, 0, 0, 1, 0, 0);
    viewCtx.globalCompositeOperation = 'source-over';
    viewCtx.globalAlpha = 1;
    viewCtx.clearRect(0, 0, W, H);
    paintPaper(viewCtx);

    for (var i = 0; i < layers.length; i++) {
      var l = layers[i];
      if (l.visible && l.opacity > 0) {
        viewCtx.globalAlpha = l.opacity;
        viewCtx.drawImage(l.canvas, 0, 0);
      }
      // 正在画的这一笔压在它所属图层之上，但仍会被更上层的图层遮住
      // 橡皮是直接擦在图层上的，不需要预览
      if (drawing && drawing.layerIndex === i && !BRUSH[drawing.tool].erase) {
        var b = BRUSH[drawing.tool];
        viewCtx.globalAlpha = Math.min(1, b.alpha * (state.opacity / 100));
        viewCtx.globalCompositeOperation = b.blend || 'source-over';
        viewCtx.drawImage(strokeCanvas, 0, 0);
        viewCtx.globalCompositeOperation = 'source-over';
      }
    }
    viewCtx.globalAlpha = 1;
  }

  function requestComposite() {
    if (!rafId) rafId = requestAnimationFrame(composite);
  }

  /* ---------------- 撤销 / 重做 ---------------- */
  function snapshot(layer) {
    var c = newCanvas();
    c.getContext('2d').drawImage(layer.canvas, 0, 0);
    return c;
  }

  function pushUndo(layer) {
    undoStack.push({ layerId: layer.id, before: snapshot(layer) });
    if (undoStack.length > UNDO_MAX) undoStack.shift();
    redoStack.length = 0;
  }

  function restoreCanvas(layer, src) {
    layer.ctx.save();
    layer.ctx.setTransform(1, 0, 0, 1, 0, 0);
    layer.ctx.globalAlpha = 1;
    layer.ctx.globalCompositeOperation = 'source-over';
    layer.ctx.clearRect(0, 0, W, H);
    layer.ctx.drawImage(src, 0, 0);
    layer.ctx.restore();
  }

  function undo() {
    var item = undoStack.pop();
    if (!item) return;
    var layer = findLayer(item.layerId);
    if (!layer) return;
    redoStack.push({ layerId: item.layerId, after: snapshot(layer) });
    restoreCanvas(layer, item.before);
    requestComposite();
    refreshLayers();
    queueAutosave();
  }

  function redo() {
    var item = redoStack.pop();
    if (!item) return;
    var layer = findLayer(item.layerId);
    if (!layer) return;
    undoStack.push({ layerId: item.layerId, before: snapshot(layer) });
    restoreCanvas(layer, item.after);
    requestComposite();
    refreshLayers();
    queueAutosave();
  }

  /* ---------------- 笔迹 ---------------- */
  function pointFrom(e) {
    var r = view.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * (W / r.width),
      y: (e.clientY - r.top) * (H / r.height),
      p: e.pointerType === 'pen' ? Math.max(0.03, Math.min(1, e.pressure || 0.5)) : 0.5
    };
  }

  function hexA(hex, a) {
    var n = parseInt(hex.slice(1), 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }

  function radiusFor(p) {
    var g = (drawing ? BRUSH[drawing.tool] : BRUSH[state.tool]).growth || 1;
    var base = (state.size / 2) * g;
    if (!state.pressure) return Math.max(0.55, base);
    return Math.max(0.55, base * (0.45 + 0.95 * (p || 0.5)));
  }

  function stampSoft(x, y, r, color, alpha) {
    var g = strokeCtx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, hexA(color, alpha));
    g.addColorStop(0.5, hexA(color, alpha * 0.55));
    g.addColorStop(1, hexA(color, 0));
    strokeCtx.fillStyle = g;
    strokeCtx.beginPath();
    strokeCtx.arc(x, y, r, 0, Math.PI * 2);
    strokeCtx.fill();
  }

  function stampHard(x, y, r, color) {
    strokeCtx.fillStyle = color;
    strokeCtx.beginPath();
    strokeCtx.arc(x, y, r, 0, Math.PI * 2);
    strokeCtx.fill();
  }

  function paintStamp(x, y, p) {
    var b = BRUSH[drawing.tool];
    var r = radiusFor(p);
    if (b.erase) {
      // 橡皮直接擦在图层上（destination-out），不留预览层，避免出现"黑色笔迹"假象
      var layer = layers[drawing.layerIndex];
      if (!layer) return;
      layer.ctx.save();
      layer.ctx.setTransform(1, 0, 0, 1, 0, 0);
      layer.ctx.globalCompositeOperation = 'destination-out';
      layer.ctx.globalAlpha = Math.max(0.08, state.opacity / 100);
      layer.ctx.fillStyle = '#000';
      layer.ctx.beginPath();
      layer.ctx.arc(x, y, r, 0, Math.PI * 2);
      layer.ctx.fill();
      layer.ctx.restore();
      return;
    }
    if (b.soft) stampSoft(x, y, r, state.color, b.stampAlpha);
    else stampHard(x, y, r, state.color);
  }

  function walkStroke(from, to, pFrom, pTo) {
    var b = BRUSH[drawing.tool];
    var r = radiusFor((pFrom + pTo) / 2);
    var step = Math.max(0.7, r * b.gap);
    var dx = to.x - from.x;
    var dy = to.y - from.y;
    var dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < step) {
      if (dist < 0.01) paintStamp(to.x, to.y, pTo);
      return;
    }
    var n = Math.ceil(dist / step);
    for (var i = 1; i <= n; i++) {
      var t = i / n;
      paintStamp(from.x + dx * t, from.y + dy * t, pFrom + (pTo - pFrom) * t);
    }
  }

  /* ---------------- 输入设备识别 / 压感 ---------------- */
function trackInput(e) {
    var type = e.pointerType || 'mouse';
    var next = type === 'pen' ? 'pen' : type === 'touch' ? 'touch' : 'mouse';

    if (next === 'pen' && !penSeen) {
      penSeen = true;
      status(T.penFirst);
    }
    if (next !== device) {
      device = next;
      refreshDevice();
    }
    updateMeter(state.pressure && device === 'pen' ? e.pressure || 0 : 0);
  }

  function updateMeter(v) {
    if (!meterFill) return;
    var pct = Math.max(0, Math.min(1, v)) * 100;
    meterFill.style.width = pct.toFixed(1) + '%';
    meterEl.classList.toggle('is-off', !state.pressure);
  }

  function refreshDevice() {
    if (!deviceEl) return;
    var text =
      device === 'pen' ? T.devPen : device === 'touch' ? T.devTouch : device === 'mouse' ? T.devMouse : T.devNone;
    deviceEl.innerHTML = device === 'pen' ? '<strong>' + text + '</strong>' : text;
  }

  if (pressureInput) {
    pressureInput.addEventListener('change', function () {
      state.pressure = pressureInput.checked;
      updateMeter(0);
      status(state.pressure ? T.penFirst : T.penOff);
    });
  }

  /* ---------------- 指针事件 ---------------- */
  function beginStroke(e) {
    var layer = activeLayer();
    if (!layer) return;
    if (!layer.visible) return status(T.hidden);

    var tool = state.tool;
    if (tool === 'picker') return pick(e);
    if (tool === 'fill') return fill(e);

    restoreToken++;
    pushUndo(layer);
    strokeCtx.setTransform(1, 0, 0, 1, 0, 0);
    strokeCtx.globalCompositeOperation = 'source-over';
    strokeCtx.globalAlpha = 1;
    strokeCtx.clearRect(0, 0, W, H);

    var pt = pointFrom(e);
    drawing = { tool: tool, layerIndex: active, last: pt, lastP: pt.p };
    paintStamp(pt.x, pt.y, pt.p);
    requestComposite();
    try {
      view.setPointerCapture(e.pointerId);
    } catch (err) {}
  }

  function moveStroke(e) {
    if (!drawing) return;
    var pt = pointFrom(e);
    walkStroke(drawing.last, pt, drawing.lastP, pt.p);
    drawing.last = pt;
    drawing.lastP = pt.p;
    requestComposite();
  }

  function endStroke() {
    if (!drawing) return;
    var layer = layers[drawing.layerIndex];
    var b = BRUSH[drawing.tool];
    if (layer && !b.erase) {
      layer.ctx.save();
      layer.ctx.setTransform(1, 0, 0, 1, 0, 0);
      layer.ctx.globalAlpha = Math.min(1, b.alpha * (state.opacity / 100));
      layer.ctx.globalCompositeOperation = b.erase ? 'destination-out' : b.blend || 'source-over';
      layer.ctx.drawImage(strokeCanvas, 0, 0);
      layer.ctx.restore();
    }
    drawing = null;
    strokeCtx.clearRect(0, 0, W, H);
    requestComposite();
    refreshLayers();
    queueAutosave();
  }

  /* ---------------- 填充 / 吸管 ---------------- */
  function hexRgb(hex) {
    var n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function rgbHex(r, g, b) {
    return (
      '#' +
      [r, g, b]
        .map(function (v) {
          var s = Math.max(0, Math.min(255, Math.round(v))).toString(16);
          return s.length === 1 ? '0' + s : s;
        })
        .join('')
    );
  }

  function sameColor(data, i, c, tol) {
    return (
      Math.abs(data[i] - c[0]) <= tol &&
      Math.abs(data[i + 1] - c[1]) <= tol &&
      Math.abs(data[i + 2] - c[2]) <= tol &&
      Math.abs(data[i + 3] - c[3]) <= tol
    );
  }

  function flood(data, w, h, sx, sy, target, rgb, tol) {
    var stack = [sx, sy];
    var seen = new Uint8Array(w * h);
    while (stack.length) {
      var y = stack.pop();
      var x = stack.pop();
      if (x < 0 || y < 0 || x >= w || y >= h) continue;
      var k = y * w + x;
      if (seen[k]) continue;
      var i = k * 4;
      if (!sameColor(data, i, target, tol)) continue;
      seen[k] = 1;
      data[i] = rgb[0];
      data[i + 1] = rgb[1];
      data[i + 2] = rgb[2];
      data[i + 3] = 255;
      stack.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1);
    }
  }

  function fill(e) {
    var layer = activeLayer();
    if (!layer.visible) return status(T.hidden);
    var pt = pointFrom(e);
    var x = Math.round(pt.x);
    var y = Math.round(pt.y);
    if (x < 0 || y < 0 || x >= W || y >= H) return;

    pushUndo(layer);
    var img = layer.ctx.getImageData(0, 0, W, H);
    var data = img.data;
    var idx = (y * W + x) * 4;
    var target = [data[idx], data[idx + 1], data[idx + 2], data[idx + 3]];
    flood(data, W, H, x, y, target, hexRgb(state.color), 42);
    layer.ctx.putImageData(img, 0, 0);
    requestComposite();
    refreshLayers();
    queueAutosave();
    status(T.filled);
  }

  function pick(e) {
    var pt = pointFrom(e);
    var x = Math.round(pt.x);
    var y = Math.round(pt.y);
    if (x < 0 || y < 0 || x >= W || y >= H) return;
    var d = viewCtx.getImageData(x, y, 1, 1).data;
    if (d[3] < 8) return status(T.pickEmpty);
    state.color = rgbHex(d[0], d[1], d[2]);
    syncColor();
    status(T.picked);
  }

  /* ---------------- 图层操作 ---------------- */
  function clearLayer() {
    var layer = activeLayer();
    if (!layer) return;
    if (!window.confirm(T.confirmClear)) return;
    pushUndo(layer);
    restoreCanvas(layer, newCanvas());
    requestComposite();
    refreshLayers();
    queueAutosave();
    status(T.cleared);
  }

  function mergeDown() {
    if (active === 0) return status(T.onlyOne);
    var upper = layers[active];
    var lower = layers[active - 1];
    pushUndo(lower);
    lower.ctx.save();
    lower.ctx.setTransform(1, 0, 0, 1, 0, 0);
    lower.ctx.globalAlpha = upper.visible ? upper.opacity : 0;
    lower.ctx.globalCompositeOperation = 'source-over';
    lower.ctx.drawImage(upper.canvas, 0, 0);
    lower.ctx.restore();
    layers.splice(active, 1);
    active = active - 1;
    requestComposite();
    refreshLayers();
    queueAutosave();
    status(T.merged);
  }

  function resetAll() {
    if (!window.confirm(T.confirmNew)) return;
    restoreToken++;
    layers.length = 0;
    undoStack.length = 0;
    redoStack.length = 0;
    addLayer();
    requestComposite();
    refreshLayers();
    queueAutosave();
  }

  /* ---------------- 导出 / 自动保存 ---------------- */
  function flatCanvas() {
    var out = newCanvas();
    var ctx = out.getContext('2d');
    paintPaper(ctx);
    layers.forEach(function (l) {
      if (!l.visible || l.opacity <= 0) return;
      ctx.globalAlpha = l.opacity;
      ctx.drawImage(l.canvas, 0, 0);
    });
    ctx.globalAlpha = 1;
    return out;
  }

  function exportPNG() {
    var a = document.createElement('a');
    a.href = flatCanvas().toDataURL('image/png');
    a.download = (ZH ? '作画-' : 'drawing-') + new Date().toISOString().slice(0, 10) + '.png';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    status(T.saved);
  }

  function queueAutosave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(autosave, 1500);
  }

  function autosave() {
    try {
      var png = flatCanvas().toDataURL('image/png');
      if (png.length > 3400000) return;
      localStorage.setItem(STORE_KEY, JSON.stringify({ at: Date.now(), png: png }));
    } catch (e) {}
  }

  function restore() {
    var raw = null;
    try {
      raw = localStorage.getItem(STORE_KEY);
    } catch (e) {
      return;
    }
    if (!raw) return;
    var data;
    try {
      data = JSON.parse(raw);
    } catch (e) {
      return;
    }
    if (!data || !data.png) return;
    var token = restoreToken;
    var img = new Image();
    img.onload = function () {
      if (token !== restoreToken) return; // 期间用户已经重新开始或落笔，放弃这次恢复
      activeLayer().ctx.drawImage(img, 0, 0, W, H);
      requestComposite();
      refreshLayers();
      status(T.restored);
    };
    img.src = data.png;
  }

  /* ---------------- 控件 ---------------- */
  function status(msg) {
    if (!msg) return;
    statusEl.textContent = msg;
    clearTimeout(statusTimer);
    statusTimer = setTimeout(function () {
      statusEl.textContent = '';
    }, 2600);
  }

  function iconBtn(icon, title, extraClass) {
    var b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = '<i class="' + icon + '"></i>';
    b.title = title;
    b.setAttribute('aria-label', title);
    if (extraClass) b.className = extraClass;
    return b;
  }

  var toolBtns = {};
  TOOLS.forEach(function (tool) {
    var b = iconBtn(TOOL_ICONS[tool], T[tool]);
    b.dataset.tool = tool;
    b.addEventListener('click', function () {
      setTool(tool);
    });
    toolBtns[tool] = b;
    rail.appendChild(b);
  });

  var sep = document.createElement('div');
  sep.className = 'dp-sep';
  rail.appendChild(sep);

  var undoBtn = iconBtn('fa-solid fa-rotate-left', T.undo + ' (Ctrl+Z)');
  undoBtn.addEventListener('click', undo);
  var redoBtn = iconBtn('fa-solid fa-rotate-right', T.redo + ' (Ctrl+Shift+Z)');
  redoBtn.addEventListener('click', redo);
  var saveBtn = iconBtn('fa-solid fa-download', T.save + ' (Ctrl+S)');
  saveBtn.addEventListener('click', exportPNG);
  var focusBtn = iconBtn('fa-solid fa-expand', T.focus);
  focusBtn.addEventListener('click', function () {
    setFloat(!floating);
  });
  var newBtn = iconBtn('fa-solid fa-file-circle-plus', T.newDoc, 'dp-danger');
  newBtn.addEventListener('click', resetAll);

  [undoBtn, redoBtn, saveBtn, focusBtn, newBtn].forEach(function (b) {
    rail.appendChild(b);
  });

  /* ---------------- 浮动画布：页面虚化、工具钉在视口上 ----------------
   * 浮动时把 #dp 挪到 body 下，避免祖先容器的 transform / overflow 影响 fixed 定位；
   * 退出时放回原来的位置，页面的其它功能（导航、语言切换、滚动）原样恢复。
   */
  var veil = document.createElement('div');
  veil.className = 'dp-veil';
  veil.setAttribute('aria-hidden', 'true');
  veil.addEventListener('click', function () {
    setFloat(false);
  });
  document.body.appendChild(veil);

  function setFloat(on) {
    on = !!on;
    if (on === floating) return;
    floating = on;

    if (on) {
      homeParent = host.parentNode;
      homeNext = host.nextSibling;
      document.body.appendChild(host);
      host.classList.add('dp-float');
      veil.classList.add('is-on');
      document.documentElement.classList.add('dp-lock');
      focusBtn.classList.add('is-on');
      focusBtn.innerHTML = '<i class="fa-solid fa-compress"></i>';
      status(T.focusOn);
    } else {
      host.classList.remove('dp-float');
      veil.classList.remove('is-on');
      document.documentElement.classList.remove('dp-lock');
      focusBtn.classList.remove('is-on');
      focusBtn.innerHTML = '<i class="fa-solid fa-expand"></i>';
      if (homeParent) homeParent.insertBefore(host, homeNext || null);
      status(T.focusOff);
    }

    ring.style.opacity = '0';
    requestComposite();
  }

  function setTool(tool) {
    state.tool = tool;
    Object.keys(toolBtns).forEach(function (k) {
      toolBtns[k].classList.toggle('is-on', k === tool);
    });
    view.style.cursor = tool === 'picker' ? 'copy' : tool === 'fill' ? 'cell' : 'crosshair';
    updateRing();
  }

  sizeInput.addEventListener('input', function () {
    state.size = +sizeInput.value;
    sizeOut.textContent = state.size;
    updateRing();
  });

  opInput.addEventListener('input', function () {
    state.opacity = +opInput.value;
    opOut.textContent = state.opacity + '%';
  });

  colorInput.addEventListener('input', function () {
    state.color = colorInput.value;
    syncColor();
  });

  function syncColor() {
    colorInput.value = state.color;
    colorHex.textContent = state.color;
    [].forEach.call(swatchBox.children, function (b) {
      b.classList.toggle('is-on', b.dataset.color.toLowerCase() === state.color.toLowerCase());
    });
  }

  SWATCHES.forEach(function (c) {
    var b = document.createElement('button');
    b.type = 'button';
    b.style.background = c;
    b.dataset.color = c;
    b.title = c;
    b.addEventListener('click', function () {
      state.color = c;
      syncColor();
    });
    swatchBox.appendChild(b);
  });

  [].forEach.call(host.querySelectorAll('[data-paper]'), function (b) {
    b.addEventListener('click', function () {
      state.paper = b.dataset.paper;
      view.style.background = PAPER[state.paper].css;
      [].forEach.call(host.querySelectorAll('[data-paper]'), function (x) {
        x.classList.toggle('is-on', x.dataset.paper === state.paper);
      });
      requestComposite();
      queueAutosave();
    });
  });

  [].forEach.call(host.querySelectorAll('[data-act]'), function (b) {
    b.addEventListener('click', function () {
      var act = b.dataset.act;
      if (act === 'add') {
        addLayer();
        requestComposite();
        refreshLayers();
      } else if (act === 'merge') {
        mergeDown();
      } else if (act === 'clear') {
        clearLayer();
      }
    });
  });

  function refreshLayers() {
    layersEl.innerHTML = '';
    layers.forEach(function (l, i) {
      var row = document.createElement('div');
      row.className = 'dp-layer' + (i === active ? ' is-on' : '');

      var eye = document.createElement('button');
      eye.type = 'button';
      eye.className = 'dp-eye' + (l.visible ? '' : ' is-off');
      eye.innerHTML = '<i class="fa-solid ' + (l.visible ? 'fa-eye' : 'fa-eye-slash') + '"></i>';
      eye.title = l.visible ? T.hide : T.show;
      eye.addEventListener('click', function (ev) {
        ev.stopPropagation();
        l.visible = !l.visible;
        requestComposite();
        refreshLayers();
        queueAutosave();
      });

      var name = document.createElement('span');
      name.className = 'dp-name';
      name.textContent = l.name;

      var thumb = document.createElement('div');
      thumb.className = 'dp-thumb';
      try {
        thumb.style.backgroundImage = 'url(' + l.canvas.toDataURL('image/png') + ')';
      } catch (e) {}

      row.appendChild(eye);
      row.appendChild(name);
      row.appendChild(thumb);
      row.addEventListener('click', function () {
        active = i;
        refreshLayers();
      });
      layersEl.appendChild(row);
    });
  }

  /* ---------------- 光标圈 ---------------- */
  function updateRing(e) {
    if (!e) {
      ring.style.opacity = '0';
      return;
    }
    var r = view.getBoundingClientRect();
    var scale = r.width / W;
    var d = state.size * (BRUSH[state.tool].growth || 1) * scale;
    ring.style.width = d + 'px';
    ring.style.height = d + 'px';
    ring.style.left = e.clientX - r.left + 'px';
    ring.style.top = e.clientY - r.top + 'px';
    ring.style.opacity = '1';
  }

  /* ---------------- 事件绑定 ---------------- */
  view.addEventListener('pointerdown', function (e) {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    trackInput(e);
    if (!hintEl.classList.contains('is-show')) {
      // 提示只在第一次落笔时露一下，随后自动收走，免得挡住画面
      hintEl.classList.add('is-show');
      setTimeout(function () {
        hintEl.classList.remove('is-show');
      }, 3200);
    }
    beginStroke(e);
  });

  view.addEventListener('pointermove', function (e) {
    trackInput(e);
    updateRing(e);
    if (!drawing) return;
    // 合并事件队列里丢掉的历史点，避免快速滑动出现直线
    var evts = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
    if (evts && evts.length > 1) {
      for (var i = 0; i < evts.length; i++) moveStroke(evts[i]);
    } else {
      moveStroke(e);
    }
  });

  view.addEventListener('pointerup', endStroke);
  view.addEventListener('pointercancel', endStroke);
  view.addEventListener('pointerleave', function (e) {
    if (!drawing) updateRing();
    ring.style.opacity = '0';
  });
  view.addEventListener('pointerenter', function (e) {
    updateRing(e);
  });
  view.addEventListener('contextmenu', function (e) {
    e.preventDefault();
  });

  window.addEventListener('resize', function () {
    ring.style.opacity = '0';
  });

  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName) || '';
    var key = e.key.toLowerCase();

    // 浮动画布：Alt+F 切换，Esc 退出（不受输入框焦点影响）
    if (e.altKey && key === 'f') {
      e.preventDefault();
      setFloat(!floating);
      return;
    }
    if (key === 'escape' && floating) {
      e.preventDefault();
      setFloat(false);
      return;
    }

    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;

    if ((e.ctrlKey || e.metaKey) && key === 'z') {
      e.preventDefault();
      if (e.shiftKey) redo();
      else undo();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && key === 'y') {
      e.preventDefault();
      redo();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && key === 's') {
      e.preventDefault();
      exportPNG();
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (key === '[') {
      sizeInput.value = Math.max(1, state.size - 2);
      sizeInput.dispatchEvent(new Event('input'));
    } else if (key === ']') {
      sizeInput.value = Math.min(120, state.size + 2);
      sizeInput.dispatchEvent(new Event('input'));
    } else if (key === 'b') setTool('pencil');
    else if (key === 'e') setTool('eraser');
    else if (key === 'k') setTool('marker');
    else if (key === 'f') setTool('fill');
    else if (key === 'i') setTool('picker');
  });

  /* ---------------- 启动 ---------------- */
  addLayer();
  state.size = 8;
  sizeInput.value = 8;
  sizeOut.textContent = '8';
  syncColor();
  setTool('pencil');
  var paperBtn = host.querySelector('[data-paper="white"]');
  if (paperBtn) paperBtn.classList.add('is-on');
  view.style.background = PAPER.white.css;
  composite();
  refreshLayers();
  refreshDevice();
  updateMeter(0);
  restore();
})();