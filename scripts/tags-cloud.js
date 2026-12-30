/* 标签词云
 *
 * 1) /tags/ 页：把主题那列「名字 + 数字」的清单重排成词云。
 *    字号按文章数分四档，桌面端从中间往外散开成云，词会缓慢浮动，
 *    底下铺一层像水彩/陈纸的底色，两块柔光缓慢漂移 —— 当画纸的质感用。
 *    窄屏自动退回「大小不一的标签流」，不排散、不溢出。
 * 2) 侧栏「热门标签」：同一份标签，按字号分档上色，hover 时收成一枚小药丸，
 *    并补一个「看完整词云 →」的入口，把人引到 /tags/。
 *
 * 只做展示层的重排：链接、计数、rel/tag 全部沿用主题原有输出，
 * 不新增页面、不改动标签数据；没有 JS 时仍然是一组可点可爬的标签。
 */
'use strict';

function isZh(lang) {
  return /^zh/i.test(String(lang || ''));
}

/* ---------- 读取标签：name / href / count ---------- */
function parseTags(html) {
  var ulm = /<ul class="tag-list"[\s\S]*?<\/ul>/.exec(html);
  if (!ulm) return [];
  var list = [];
  var re = /<a class="tag-list-link" href="([^"]*)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?<span class="tag-list-count">(\d+)<\/span>/g;
  var m;
  while ((m = re.exec(ulm[0]))) {
    list.push({
      href: m[1],
      name: m[2].replace(/<[^>]+>/g, '').trim(),
      count: Number(m[3])
    });
  }
  return list;
}

/* ---------- 字号与层级 ---------- */
function buildCloud(tags, zh) {
  if (!tags.length) return '';

  var counts = tags.map(function (t) { return t.count; });
  var min = Math.min.apply(null, counts);
  var max = Math.max.apply(null, counts);
  var span = Math.max(1, max - min);

  // 字号：用平方根压缩差距，最大的词不至于把整页撑爆
  function sizeOf(c) {
    var r = (c - min) / span;
    return Math.round((14 + 40 * Math.sqrt(r)) * 2) / 2;
  }

  var sorted = tags.slice().sort(function (a, b) {
    if (b.count !== a.count) return b.count - a.count;
    return a.name.localeCompare(b.name);
  });

  var out = sorted.map(function (t) {
    var r = (t.count - min) / span;
    var tier = r >= 0.72 ? 1 : r >= 0.45 ? 2 : r >= 0.2 ? 3 : 4;
    var label = t.name + ' · ' + t.count + (zh ? ' 篇文章' : t.count === 1 ? ' post' : ' posts');
    return '<a class="wc-tag wc-t' + tier + '" href="' + t.href + '" rel="tag"' +
      ' title="' + label.replace(/"/g, '&quot;') + '"' +
      ' style="--fs:' + sizeOf(t.count) + 'px">' +
      '<span class="wc-name">' + t.name + '</span>' +
      '<sup class="wc-n">' + t.count + '</sup>' +
      '</a>';
  }).join('');

  var hint = zh
    ? '字号越大，这个词下面的文章越多。点任意一个词，进入它的全部文章。'
    : 'The bigger the word, the more posts sit under it. Click any word to see them all.';

  return '<div class="all-tags wc-page">' +
    '<i class="wc-grain" aria-hidden="true"></i>' +
    '<p class="wc-hint">' + hint + '</p>' +
    '<div class="wc" data-wc>' + out + '</div>' +
    '</div>';
}

/* ---------- 只有 /tags/ 页才会用到的样式：画纸底 + 浮动 ---------- */
var CSS_PAGE = [
  '<style id="wc-css">',
  /* 画纸：暖白底 + 三团极淡的水彩光，边缘柔化，不抢字 */
  '.wc-page{position:relative;overflow:hidden;isolation:isolate;margin:2px 0 6px;padding:20px 16px 26px;',
  'border-radius:18px;border:1px solid rgba(20,20,20,.055);',
  'background:radial-gradient(120% 100% at 6% 0%,rgba(61,217,182,.13),transparent 62%),',
  'radial-gradient(110% 95% at 100% 100%,rgba(255,171,84,.13),transparent 60%),',
  'radial-gradient(85% 75% at 82% 6%,rgba(122,142,255,.085),transparent 66%),#fffdf9;',
  'box-shadow:inset 0 1px 0 rgba(255,255,255,.8)}',
  /* 两块柔光缓速漂移，制造「纸上的水色在动」的感觉 */
  '.wc-page::before,.wc-page::after{content:"";position:absolute;z-index:0;border-radius:50%;',
  'filter:blur(38px);pointer-events:none}',
  '.wc-page::before{width:46%;height:56%;left:-10%;top:-18%;opacity:.62;',
  'background:radial-gradient(circle,rgba(61,217,182,.5),rgba(61,217,182,0) 70%);',
  'animation:wcDriftA 23s ease-in-out infinite alternate}',
  '.wc-page::after{width:48%;height:60%;right:-12%;bottom:-20%;opacity:.55;',
  'background:radial-gradient(circle,rgba(255,168,88,.5),rgba(255,168,88,0) 70%);',
  'animation:wcDriftB 29s ease-in-out infinite alternate}',
  '@keyframes wcDriftA{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(16%,12%,0) scale(1.14)}}',
  '@keyframes wcDriftB{from{transform:translate3d(0,0,0) scale(1.06)}to{transform:translate3d(-14%,-10%,0) scale(1)}}',
  /* 细纸纹：45° 极淡纤维，只增加手感，不干扰阅读 */
  '.wc-grain{position:absolute;inset:0;z-index:0;pointer-events:none;opacity:.5;',
  'background-image:repeating-linear-gradient(45deg,rgba(90,70,40,.028) 0 1px,transparent 1px 4px),',
  'repeating-linear-gradient(-45deg,rgba(90,70,40,.022) 0 1px,transparent 1px 5px)}',
  '.wc-page .wc-hint,.wc-page .wc{position:relative;z-index:1}',
  '.wc-page .wc-hint{margin:2px 0 14px;font-size:13px;line-height:1.7;opacity:.6}',
  '.wc{position:relative;display:flex;flex-wrap:wrap;align-items:baseline;justify-content:center;',
  'gap:10px 18px;padding:6px 2px 10px;min-height:220px}',
  '.wc-tag{display:inline-block;text-decoration:none;border:0;line-height:1.15;',
  'font-size:var(--fs,18px);white-space:nowrap;border-radius:8px;',
  'transition:color .2s,opacity .2s,background-color .25s}',
  '.wc-tag .wc-name{display:inline-block}',
  '.wc-n{font-size:.44em;font-weight:500;opacity:.42;margin-left:.15em;vertical-align:super;',
  'font-feature-settings:"tnum"}',
  /* 四档权重：最重的词近黑压版面，计数用主题色点一下，其余按深浅灰排开 */
  '.wc-t1{color:#111;font-weight:800;letter-spacing:-.01em}',
  '.wc-t2{color:#2f2f2f;font-weight:700}',
  '.wc-t3{color:var(--color-text,#444);font-weight:600;opacity:.84}',
  '.wc-t4{color:var(--color-text,#444);font-weight:500;opacity:.64}',
  '.wc-t1 .wc-n,.wc-t2 .wc-n{color:var(--theme,#3dd9b6);opacity:.85}',
  '.wc-tag:hover,.wc-tag:focus-visible{opacity:1;outline:none}',
  '.wc-tag:hover{background:rgba(61,217,182,.12);box-shadow:0 0 0 4px rgba(61,217,182,.12)}',
  '.wc-t1:hover,.wc-t2:hover{color:#0c5c4e}',
  /* 排散后：绝对定位（用 left/top，把 transform 留给浮动动画）+ 缓慢呼吸 */
  '.wc.is-packed{display:block;width:100%;align-self:stretch;padding:0;min-height:0}',
  '.wc.is-packed .wc-tag{position:absolute;left:0;top:0;margin:0;padding:0 6px;',
  'opacity:0;transition:opacity .55s ease,background-color .25s,color .2s;',
  'animation:wcFloat var(--dur,7s) ease-in-out infinite alternate;animation-delay:var(--dly,0s)}',
  '.wc.is-packed.is-ready .wc-tag{opacity:1}',
  '.wc.is-packed.is-ready .wc-t4{opacity:.66}',
  '.wc.is-packed.is-ready .wc-t3{opacity:.82}',
  '@keyframes wcFloat{from{transform:translateY(calc(var(--amp,4px) * -1))}',
  'to{transform:translateY(var(--amp,4px))}}',
  '@media (max-width:640px){.wc{gap:8px 14px;min-height:0}}',
  '@media (max-width:640px){.wc-tag{font-size:max(13px, calc(var(--fs,18px) * .62))}}',
  '@media (prefers-reduced-motion:reduce){',
  '.wc-tag,.wc-page::before,.wc-page::after{animation:none!important}',
  '.wc-tag{transition:opacity .2s}}',
  '</style>'
].join('');

/* ---------- 每一页都需要的样式：侧栏「热门标签」 ---------- */
var CSS_SIDE = [
  '<style id="wc-side-css">',
  '.widget.tagcloud .content{line-height:1.9}',
  '.widget.tagcloud .content a{display:inline-block;padding:1px 4px;margin:0 1px;border-radius:6px;',
  'text-decoration:none;transition:background-color .22s,color .22s,transform .22s}',
  '.widget.tagcloud .content a.tc-t1{color:#0f7666!important;font-weight:700}',
  '.widget.tagcloud .content a.tc-t2{color:#2f6f64!important;font-weight:600}',
  '.widget.tagcloud .content a.tc-t3{color:#4a4a4a!important;font-weight:500}',
  '.widget.tagcloud .content a.tc-t4{color:#7a7a7a!important;font-weight:400}',
  '.widget.tagcloud .content a:hover{background:rgba(61,217,182,.14);color:#0c5c4e!important;',
  'transform:translateY(-1px)}',
  '.widget.tagcloud .content a.tc-more{display:block!important;margin:12px -2px 0;padding:9px 2px 0;text-align:right;',
  'font-size:12.5px!important;font-weight:500!important;letter-spacing:.02em;color:#0f7666!important;',
  'border-top:1px dashed rgba(15,118,102,.22);border-radius:0;text-decoration:none!important}',
  '.widget.tagcloud .content a.tc-more:hover{background:none!important;transform:none;opacity:.72}',
  'html[color-scheme="dark"] .widget.tagcloud .content a.tc-t1{color:#5fe3c6!important}',
  'html[color-scheme="dark"] .widget.tagcloud .content a.tc-t2{color:#8fe6d6!important}',
  'html[color-scheme="dark"] .widget.tagcloud .content a.tc-t3{color:#e6e6e6!important}',
  'html[color-scheme="dark"] .widget.tagcloud .content a.tc-t4{color:#b9b9b9!important}',
  '</style>'
].join('');

/* ---------- 页面脚本（跟着每一页走，只有词云页会真正排版） ---------- */
var JS = [
  '<script id="wc-js">',
  '(function(){',
  '  if(window.__wcBoot) return; window.__wcBoot = 1;',
  '  var PAD = 10;',
  '  function fit(wrap){',
  '    var tags = [].slice.call(wrap.querySelectorAll(".wc-tag"));',
  '    if(!tags.length) return;',
  '    var W = wrap.clientWidth;',
  '    if(!W) return;',
  '    if(W < 560){ wrap.classList.remove("is-packed","is-ready"); wrap.style.height = "";',
  '      tags.forEach(function(t){ t.style.left = ""; t.style.top = ""; }); return; }',
  '    wrap.classList.add("is-packed"); wrap.classList.remove("is-ready");',
  '    tags.forEach(function(t){ t.style.left = "0px"; t.style.top = "0px"; });',
  '    var items = tags.map(function(el){ return { el: el, w: el.offsetWidth, h: el.offsetHeight }; });',
  '    var area = 0;',
  '    items.forEach(function(it){ area += (it.w + PAD * 2) * (it.h + PAD * 2); });',
  '    var H = Math.max(240, Math.min(W * 1.6, area / (W * 0.34)));',
  '    var cx = W / 2, cy = H / 2;',
  '    var placed = [];',
  '    function hits(x, y, w, h){',
  '      for(var i = 0; i < placed.length; i++){',
  '        var p = placed[i];',
  '        if(x < p.x + p.w + PAD && x + w + PAD > p.x && y < p.y + p.h + PAD && y + h + PAD > p.y) return true;',
  '      }',
  '      return false;',
  '    }',
  /* 候选点：6px 网格 + 椭圆距离排序（词从中间往外长成一团云）。
     纯按距离排序时中心那一列的点完全等距，词会顺着中线摞成一根竖柱，
     所以给每个点叠一点点由坐标哈希出来的抖动，让中心附近的词自然散开。 */
  '    var gx, gy, pts = [], STEP = 6, ax = W * 0.60, ay = H * 0.60;',
  '    for(gy = 0; gy <= H + 140; gy += STEP){',
  '      for(gx = 0; gx <= W; gx += STEP){',
  '        var jit = (Math.abs(Math.sin(gx * 0.0173 + gy * 0.0311)) * 0.9 + 0.1) * 0.05;',
  '        pts.push({ x: gx, y: gy, k: Math.sqrt(Math.pow((gx - cx) / ax, 2) + Math.pow((gy - cy) / ay, 2)) + jit });',
  '      }',
  '    }',
  '    pts.sort(function(a, b){ return a.k - b.k; });',
  '    items.forEach(function(it){',
  '      var best = null;',
  '      for(var k = 0; k < pts.length; k++){',
  '        var x = pts[k].x, y = pts[k].y;',
  '        if(x + it.w > W) continue;',
  '        if(!hits(x, y, it.w, it.h)){ best = { x: x, y: y }; break; }',
  '      }',
  '      if(!best) best = { x: Math.max(0, (W - it.w) / 2), y: H + 40 };',
  '      placed.push({ x: best.x, y: best.y, w: it.w, h: it.h });',
  '      it.x = best.x; it.y = best.y;',
  '    });',
  '    pts = null;',
  '    var minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;',
  '    placed.forEach(function(p){',
  '      minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x + p.w);',
  '      minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y + p.h);',
  '    });',
  '    var dx = (W - (maxX - minX)) / 2 - minX, dy = -minY + 4;',
  '    items.forEach(function(it, i){',
  '      it.el.style.left = Math.round(it.x + dx) + "px";',
  '      it.el.style.top = Math.round(it.y + dy) + "px";',
  /* 浮动：越小的词晃得越多，周期错开，整页像水面上浮着的一层字。
     振幅必须小于 PAD，否则相邻两个词各自摆到反相时会互相压住。 */
  '      var amp = it.w < 90 ? 2 : (it.w < 170 ? 1.6 : 1.2);',
  '      it.el.style.setProperty("--amp", amp + "px");',
  '      it.el.style.setProperty("--dur", (6.5 + (i % 7) * 0.55).toFixed(2) + "s");',
  '      it.el.style.setProperty("--dly", (-(i * 0.37) % 7).toFixed(2) + "s");',
  '    });',
  '    wrap.style.height = Math.round(maxY - minY + 8) + "px";',
  '    requestAnimationFrame(function(){ requestAnimationFrame(function(){ wrap.classList.add("is-ready"); }); });',
  '  }',
  /* 侧栏「热门标签」：按字号分档上色，末尾补一个进词云页的入口 */
  '  function side(){',
  '    var box = document.querySelector(".widget.tagcloud .content");',
  '    if(!box || box.__tc) return;',
  '    var as = [].slice.call(box.querySelectorAll("a"));',
  '    if(!as.length) return;',
  '    box.__tc = 1;',
  '    var sizes = as.map(function(a){ return parseFloat(getComputedStyle(a).fontSize) || 14; });',
  '    var mn = Math.min.apply(null, sizes), mx = Math.max.apply(null, sizes);',
  '    as.forEach(function(a, i){',
  '      var r = (sizes[i] - mn) / Math.max(1, mx - mn);',
  '      var t = r >= 0.75 ? 1 : r >= 0.5 ? 2 : r >= 0.25 ? 3 : 4;',
  '      a.className = (a.className ? a.className + " " : "") + "tc-t" + t;',
  '    });',
  '    var head = box.parentNode.querySelector("header a");',
  '    var href = head && head.getAttribute("href");',
  '    if(href){',
  '      var more = document.createElement("a");',
  '      more.className = "tc-more";',
  '      more.href = href;',
  '      more.textContent = (document.documentElement.lang || "").indexOf("zh") === 0',
  '        ? "看完整词云 →" : "See the full word cloud →";',
  '      box.appendChild(more);',
  '    }',
  '  }',
  '  var timer;',
  '  function boot(){',
  '    side();',
  '    var wrap = document.querySelector(".wc[data-wc]");',
  '    if(!wrap || !wrap.querySelector(".wc-tag")) return;',
  '    fit(wrap);',
  /* pjax 切进来时布局/字体可能还没稳，200ms 后再排一次兜底 */
  '    setTimeout(function(){ var w2 = document.querySelector(".wc[data-wc]"); if(w2) fit(w2); }, 200);',
  '    if(window.__wcBound) return; window.__wcBound = 1;',
  /* 字体晚到时宽度会变，等字体就绪再排一次，避免英文词宽变化后互相压住 */
  '    if(document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ var w3 = document.querySelector(".wc[data-wc]"); if(w3) fit(w3); }).catch(function(){});',
  '    window.addEventListener("resize", function(){',
  '      clearTimeout(timer);',
  '      timer = setTimeout(function(){ var w4 = document.querySelector(".wc[data-wc]"); if(w4) fit(w4); }, 180);',
  '    });',
  '  }',
  /* 这段脚本跟着每一页走：别的页面没有词云就只给侧栏上色，
     但要先把 pjax 钩子挂上 —— pjax 换页不会重新执行内联脚本。 */
  '  if(document.readyState !== "loading") boot();',
  '  else document.addEventListener("DOMContentLoaded", boot);',
  '  if(window.volantis && volantis.pjax && volantis.pjax.push) volantis.pjax.push(boot);',
  '  ["pjax:complete","pjax:end","pjax:success"].forEach(function(n){',
  '    document.addEventListener(n, function(){ setTimeout(boot, 60); });',
  '  });',
  '})();',
  '</script>'
].join('');

hexo.extend.filter.register('after_render:html', function (str, data) {
  var p = (data && data.path) || '';
  if (p.slice(-5).toLowerCase() !== '.html') return str;

  var out = str;
  if (/^tags\/(page\/\d+\/)?index\.html$/.test(p) && out.indexOf('class="all-tags"') !== -1) {
    var tags = parseTags(out);
    var block = tags.length ? buildCloud(tags, isZh(hexo.config.language)) : '';
    if (block) {
      var replaced = out.replace(/<div class="all-tags">[\s\S]*?<\/div>/, block);
      if (replaced !== out) out = replaced.replace(/<\/head>/i, CSS_PAGE + '</head>');
    }
  }

  // 侧栏样式与布局脚本注入到每一页：pjax 换页不会重跑内联脚本，钩子必须常驻
  if (out.indexOf('wc-side-css') === -1) out = out.replace(/<\/head>/i, CSS_SIDE + '</head>');
  if (out.indexOf('__wcBoot') === -1) out = out.replace(/<\/body>/i, JS + '</body>');
  return out;
}, 95);


