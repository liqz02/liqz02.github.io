/* 站内人体模特（3D，可摆姿势 + 可调光影）
 *
 * 设计要点
 *   1. 模型是纯粹的"木偶人"：全部由球、圆柱、方块拼成，没有贴图也没有外部模型文件，
 *      因此能离线打开，也不需要任何加载等待。
 *   2. 一个关节一组，按父级挂在链上；旋转是父级带动子级的 FK，和真实的木偶一样。
 *   3. 摆姿势两种方式：直接在模型上拖动（相当于抓住那个部位推），
 *      或者选中关节后用 X/Y/Z 三个滑杆精确输入角度。
 *   4. 光只有三盏：主光（带阴影）、补光、轮廓光，全部用滑杆调方向与强度，
 *      阴影投在地面上——这是判断明暗关系最直接的方式。
 *   5. 文案按 <html lang> 取中英，中英两个页面共用这一份脚本。
 */
(function () {
  'use strict';

  var host = document.getElementById('mm');
  if (!host) return;

  var ZH = /^zh/i.test(document.documentElement.lang || '');
  var T = ZH
    ? {
        fail: '这个浏览器没有开启 WebGL，模型画不出来。换 Chrome / Edge / Safari 的新版本再打开。',
        joints: '关节', angles: '关节角度', pose: '姿态', light: '光', view: '视角', output: '输出',
        zero: '归零', mirror: '镜像', undo: '撤销', resetJoint: '这个关节归零',
        stand: '站立', walk: '行走', sit: '坐姿', reach: '抬手', crouch: '弓身', shift: '重心',
        axisX: 'X 前后', axisY: 'Y 扭转', axisZ: 'Z 侧摆',
        az: '方位', el: '高度', key: '主光', fill: '补光', rim: '轮廓光', shadow: '投影',
        expo: '亮度', soft: '阴影柔', bgLabel: '背景',
        body: '体型', b_child: '小孩', b_teen: '少年', b_adult: '成人', b_slim: '高瘦', b_stout: '宽壮',
        bodyDone: '体型已切换',
        gizmo: '光源把手',
        bg: '背景', front: '正面', side: '侧面', back: '背面', quarter: '三分四',
        ortho: '正交', dist: '距离', lock: '锁视角', save: '保存 PNG', full: '全屏',
        float: '浮动工作区 (Alt+F)',
        pill: '⤢ 浮动工作区', pillOff: '⤡ 回到页面',
        fit: '贴合底座', fitDone: '已按底座对齐', fitNone: '先打开地面，或加一件辅助底座',
        fitAuto: '自动贴合', reset: '全部复原', resetDone: '已复原到初始状态',
        animals: '动物（可选）', a_dog: '狗', a_cat: '猫', a_rabbit: '兔', a_horse: '马',
        a_clear: '清空', aCap: '最多 3 个', animalAdd: '已加入 1 个', animalMax: '最多同时 3 个动物', animalCleared: '动物已清空',
        prop: '底座', groundLabel: '地面', g_on: '有地面', g_off: '无地面',
        seatLabel: '辅助（可选）', p_none: '无', p_floor: '地面', p_stool: '凳', p_chair: '椅',
        p_stairs: '台阶', p_platform: '平台', p_cylinder: '圆柱台',
        floatOn: '工作区已浮起，页面已虚化 · Esc 返回',
        floatOff: '已回到页面内',
        hintOrbit: '拖动空白处转视角 · 拖动模型摆姿势 · 滚轮缩放 · Alt+F 浮起',
        hintPose: '正在摆：{name} —— 拖动即旋转，Esc 取消选中',
        selected: '已选中', undoDone: '已撤销一步', zeroDone: '已归零',
        mirrored: '已左右镜像', saved: '参考图已导出', noUndo: '没有可撤销的操作',
        locked: '视角已锁定，只能摆姿势', unlocked: '视角已解锁',
        fullHint: '按 Esc 退出全屏',
        jointNames: {
          hips: '骨盆', spine: '腰与胸', neck: '头颈',
          shoulderL: '左肩', elbowL: '左肘', wristL: '左手',
          shoulderR: '右肩', elbowR: '右肘', wristR: '右手',
          hipL: '左胯', kneeL: '左膝', ankleL: '左踝',
          hipR: '右胯', kneeR: '右膝', ankleR: '右踝'
        }
      }
    : {
        fail: 'This browser has no WebGL, so the figure cannot be drawn. Try a current Chrome, Edge or Safari.',
        joints: 'Joints', angles: 'Joint angles', pose: 'Pose', light: 'Light', view: 'View', output: 'Output',
        zero: 'Zero', mirror: 'Mirror', undo: 'Undo', resetJoint: 'Zero this joint',
        stand: 'Stand', walk: 'Walk', sit: 'Sit', reach: 'Reach', crouch: 'Crouch', shift: 'Weight',
        axisX: 'X bend', axisY: 'Y twist', axisZ: 'Z swing',
        az: 'Azimuth', el: 'Height', key: 'Key', fill: 'Fill', rim: 'Rim', shadow: 'Shadow',
        expo: 'Brightness', soft: 'Shadow soft', bgLabel: 'Backdrop',
        body: 'Build', b_child: 'Child', b_teen: 'Teen', b_adult: 'Adult', b_slim: 'Slim', b_stout: 'Stout',
        bodyDone: 'Build changed',
        gizmo: 'Light handle',
        bg: 'Paper', front: 'Front', side: 'Side', back: 'Back', quarter: '3/4',
        ortho: 'Ortho', dist: 'Distance', lock: 'Lock view', save: 'Save PNG', full: 'Fullscreen',
        float: 'Float workspace (Alt+F)',
        pill: '⤢ Float workspace', pillOff: '⤡ Back in the page',
        fit: 'Fit to base', fitDone: 'Aligned to the base', fitNone: 'Turn the ground on, or add a prop first',
        fitAuto: 'Auto fit', reset: 'Reset all', resetDone: 'Back to the starting state',
        animals: 'Animals (optional)', a_dog: 'Dog', a_cat: 'Cat', a_rabbit: 'Rabbit', a_horse: 'Horse',
        a_clear: 'Clear', aCap: 'Up to 3', animalAdd: 'One added', animalMax: 'Three animals at most', animalCleared: 'Animals cleared',
        prop: 'Base', groundLabel: 'Ground', g_on: 'Ground on', g_off: 'No ground',
        seatLabel: 'Add-ons (optional)', p_none: 'None', p_floor: 'Floor', p_stool: 'Stool', p_chair: 'Chair',
        p_stairs: 'Stairs', p_platform: 'Platform', p_cylinder: 'Plinth',
        floatOn: 'Workspace floated, page dimmed — Esc to return',
        floatOff: 'Back in the page',
        hintOrbit: 'Drag the empty space to orbit · drag the figure to pose · wheel to zoom · Alt+F to float',
        hintPose: 'Posing {name} — drag to rotate, Esc to deselect',
        selected: 'Selected', undoDone: 'Undone', zeroDone: 'Zeroed',
        mirrored: 'Mirrored', saved: 'Reference PNG exported', noUndo: 'Nothing to undo',
        locked: 'View locked — posing only', unlocked: 'View unlocked',
        fullHint: 'Esc leaves fullscreen',
        jointNames: {
          hips: 'Hips', spine: 'Spine & chest', neck: 'Head & neck',
          shoulderL: 'L shoulder', elbowL: 'L elbow', wristL: 'L hand',
          shoulderR: 'R shoulder', elbowR: 'R elbow', wristR: 'R hand',
          hipL: 'L hip', kneeL: 'L knee', ankleL: 'L ankle',
          hipR: 'R hip', kneeR: 'R knee', ankleR: 'R ankle'
        }
      };

  var THREE = window.THREE;
  if (!THREE) {
    host.innerHTML = '<p class="mm-fail">' + T.fail + '</p>';
    return;
  }

  var DEG = Math.PI / 180;
  var STORE_KEY = 'mm:pose:v1';
  var UNDO_MAX = 20;

  /* ---------------- 骨架与零件 ---------------- */

  var KEYS = [
    'hips', 'spine', 'neck',
    'shoulderL', 'elbowL', 'wristL',
    'shoulderR', 'elbowR', 'wristR',
    'hipL', 'kneeL', 'ankleL',
    'hipR', 'kneeR', 'ankleR'
  ];

  /* pos 是相对父关节的位置；parts 里的坐标相对本关节原点
   * tube 的几何已经平移到"从原点朝下伸出"，所以手臂腿的枢轴就在肩/胯上 */
  var SPEC = {
    hips: { parent: null, pos: [0, 0.885, 0], parts: [
      ['ell', [0.135, 0.105, 0.095], [0, 0.015, 0]],
      ['ell', [0.10, 0.055, 0.082], [0, -0.075, 0]]
    ] },
    spine: { parent: 'hips', pos: [0, 0.06, 0], parts: [
      ['ell', [0.152, 0.175, 0.108], [0, 0.16, 0]],
      ['ell', [0.112, 0.10, 0.086], [0, -0.005, 0]]
    ] },
    neck: { parent: 'spine', pos: [0, 0.335, 0], parts: [
      ['tubeUp', [0.046, 0.055, 0.10], [0, 0, 0]],
      ['ell', [0.092, 0.114, 0.10], [0, 0.20, 0]],
      ['ell', [0.068, 0.05, 0.076], [0, 0.115, 0.012]],
      ['ell', [0.026, 0.03, 0.028], [0, 0.185, 0.10]]
    ] },

    shoulderL: { parent: 'spine', pos: [0.185, 0.30, 0], parts: [
      ['ball', [0.058], [0, 0, 0]],
      ['tube', [0.045, 0.038, 0.30], [0, 0, 0]]
    ] },
    elbowL: { parent: 'shoulderL', pos: [0, -0.30, 0], parts: [
      ['ball', [0.045], [0, 0, 0]],
      ['tube', [0.036, 0.030, 0.26], [0, 0, 0]]
    ] },
    wristL: { parent: 'elbowL', pos: [0, -0.26, 0], parts: [
      ['ell', [0.033, 0.058, 0.019], [0, -0.055, 0]],
      ['ell', [0.026, 0.032, 0.015], [0, -0.108, 0.006]]
    ] },

    shoulderR: { parent: 'spine', pos: [-0.185, 0.30, 0], parts: [
      ['ball', [0.058], [0, 0, 0]],
      ['tube', [0.045, 0.038, 0.30], [0, 0, 0]]
    ] },
    elbowR: { parent: 'shoulderR', pos: [0, -0.30, 0], parts: [
      ['ball', [0.045], [0, 0, 0]],
      ['tube', [0.036, 0.030, 0.26], [0, 0, 0]]
    ] },
    wristR: { parent: 'elbowR', pos: [0, -0.26, 0], parts: [
      ['ell', [0.033, 0.058, 0.019], [0, -0.055, 0]],
      ['ell', [0.026, 0.032, 0.015], [0, -0.108, 0.006]]
    ] },

    hipL: { parent: 'hips', pos: [0.095, -0.02, 0], parts: [
      ['ball', [0.062], [0, 0, 0]],
      ['tube', [0.058, 0.046, 0.42], [0, 0, 0]]
    ] },
    kneeL: { parent: 'hipL', pos: [0, -0.42, 0], parts: [
      ['ball', [0.05], [0, 0, 0]],
      ['tube', [0.044, 0.030, 0.40], [0, 0, 0]]
    ] },
    ankleL: { parent: 'kneeL', pos: [0, -0.40, 0], parts: [
      ['box', [0.075, 0.05, 0.20], [0, -0.02, 0.045]]
    ] },

    hipR: { parent: 'hips', pos: [-0.095, -0.02, 0], parts: [
      ['ball', [0.062], [0, 0, 0]],
      ['tube', [0.058, 0.046, 0.42], [0, 0, 0]]
    ] },
    kneeR: { parent: 'hipR', pos: [0, -0.42, 0], parts: [
      ['ball', [0.05], [0, 0, 0]],
      ['tube', [0.044, 0.030, 0.40], [0, 0, 0]]
    ] },
    ankleR: { parent: 'kneeR', pos: [0, -0.40, 0], parts: [
      ['box', [0.075, 0.05, 0.20], [0, -0.02, 0.045]]
    ] }
  };

  /* 体型：torso 躯干长度、limb 四肢长度、girth 体宽、head 头部比例，成人是基准 1 */
  var BODIES = {
    child: { torso: 0.70, limb: 0.70, girth: 0.86, head: 1.30 },
    teen: { torso: 0.88, limb: 0.90, girth: 0.93, head: 1.12 },
    adult: { torso: 1, limb: 1, girth: 1, head: 1 },
    slim: { torso: 1.02, limb: 1.06, girth: 0.92, head: 0.98 },
    stout: { torso: 1, limb: 1, girth: 1.18, head: 1.0 }
  };

  /* 按体型把基础骨架放大/缩小：关节位置分方向缩放，零件半径与长度分开处理，
   * 头部几个球单独用 head 系数，小孩才是"头大身子短"而不是整体缩小 */
  function makeSpec(b) {
    var T = b.torso, L = b.limb, G = b.girth, H = b.head;
    var PF = {
      hips: [G, L, G], spine: [G, T, G], neck: [G, T, G],
      shoulderL: [G, T, G], shoulderR: [G, T, G],
      elbowL: [G, L, G], elbowR: [G, L, G],
      wristL: [G, L, G], wristR: [G, L, G],
      hipL: [G, T, G], hipR: [G, T, G],
      kneeL: [G, L, G], kneeR: [G, L, G],
      ankleL: [G, L, G], ankleR: [G, L, G]
    };
    var out = {};
    KEYS.forEach(function (k) {
      var sp = SPEC[k];
      var f = PF[k];
      var parts = sp.parts.map(function (p, i) {
        var kind = p[0];
        var a = p[1].slice();
        var at = p[2].slice();
        var head = (k === 'neck' && i >= 1);
        var rs = head ? H : G;
        var ls = (kind === 'tube' || kind === 'tubeUp') ? (k === 'neck' ? T : L) : rs;
        if (kind === 'ell' || kind === 'ball') {
          a[0] *= rs;
          if (a.length > 1) a[1] *= rs;
          if (a.length > 2) a[2] *= rs;
        } else if (kind === 'tube' || kind === 'tubeUp') {
          a[0] *= rs; a[1] *= rs; a[2] *= ls;
        } else if (kind === 'box') {
          a[0] *= rs; a[1] *= rs; a[2] *= rs;
        }
        at = [at[0] * rs, at[1] * ls, at[2] * rs];
        return [kind, a, at];
      });
      out[k] = {
        parent: sp.parent,
        pos: [sp.pos[0] * f[0], sp.pos[1] * f[1], sp.pos[2] * f[2]],
        parts: parts
      };
    });
    return out;
  }

  var PRESETS = {
    stand: { rootY: 0, shoulderL: [0, 0, 8], shoulderR: [0, 0, -8], elbowL: [-6, 0, 0], elbowR: [-6, 0, 0], hipL: [0, 0, 3], hipR: [0, 0, -3] },
    walk: {
      rootY: -0.02, hipL: [-24, 0, 2], kneeL: [8, 0, 0], ankleL: [8, 0, 0],
      hipR: [22, 0, -2], kneeR: [26, 0, 0], ankleR: [-14, 0, 0],
      spine: [2, -5, 0], neck: [-2, 6, 0],
      shoulderL: [20, 0, 6], elbowL: [-22, 0, 0],
      shoulderR: [-24, 0, -6], elbowR: [-38, 0, 0]
    },
    sit: {
      rootY: -0.345,
      hipL: [-88, 0, 4], kneeL: [86, 0, 0], ankleL: [-4, 0, 0],
      hipR: [-88, 0, -4], kneeR: [86, 0, 0], ankleR: [-4, 0, 0],
      spine: [6, 0, 0], neck: [4, 0, 0],
      /* 手臂略向外、手垂在体侧：之前的手正好落在膝盖上，会插进大腿里 */
      shoulderL: [-10, 0, 22], elbowL: [-14, 0, 0],
      shoulderR: [-10, 0, -22], elbowR: [-14, 0, 0]
    },
    reach: {
      rootY: 0, shoulderR: [0, 0, -158], elbowR: [-8, 0, 0],
      shoulderL: [6, 0, 12], elbowL: [-10, 0, 0],
      spine: [0, 10, -3], neck: [0, -12, 0],
      hipL: [0, 0, 4], hipR: [0, 0, -4], kneeL: [4, 0, 0]
    },
    crouch: {
      rootY: -0.20,
      hipL: [-72, 0, 5], kneeL: [96, 0, 0], ankleL: [-24, 0, 0],
      hipR: [-72, 0, -5], kneeR: [96, 0, 0], ankleR: [-24, 0, 0],
      spine: [24, 0, 0], neck: [-18, 0, 0],
      shoulderL: [-42, 0, 12], elbowL: [-56, 0, 0],
      shoulderR: [-42, 0, -12], elbowR: [-56, 0, 0]
    },
    shift: {
      rootY: -0.015,
      hipR: [4, 0, -5], kneeR: [6, 0, 0], ankleR: [0, 0, 4],
      hipL: [-2, 0, 7], kneeL: [16, 0, 0], ankleL: [-2, 0, -3],
      spine: [-3, 0, 7], neck: [2, 0, -5],
      shoulderL: [4, 0, 15], elbowL: [-18, 0, 0],
      shoulderR: [-6, 0, -8], elbowR: [-12, 0, 0]
    }
  };

  /* 背景款式：前四档纯色，第五档是影棚渐变，第六档是环幕（三面围起来的背幕） */
  var BG = [
    { key: 'white', bg: 0xffffff, ground: 0xf2eee6, css: '#ffffff', flat: true },
    { key: 'cream', bg: 0xf6efe2, ground: 0xe8e0cf, css: '#f6efe2', flat: true },
    { key: 'grey', bg: 0xcfc9bc, ground: 0xbfb9ac, css: '#cfc9bc', flat: true },
    { key: 'dark', bg: 0x2a2724, ground: 0x35312c, css: '#2a2724', flat: true },
    { key: 'grad', bg: 0xece5d6, ground: 0xe4dccc, css: 'radial-gradient(circle at 50% 38%, #fffdf8, #f3ecdd 58%, #d5cdbd)', grad: true },
    { key: 'wall', bg: 0xf1ebde, ground: 0xe6dfd0, wallTone: 0xe4ddcd, css: 'linear-gradient(#f4eee1 0 55%, #cfc7b6 55% 100%)', wall: true }
  ];

  /* 底座分两层：地面是常驻的基本盘（默认开着），凳、椅、台阶、平台、圆柱台是可选的辅助件，
   * 加在地面之上，用来当坐具、垫高、练单腿站立 */
  var SEATS = ['none', 'stool', 'chair', 'stairs', 'platform', 'cylinder'];
  /* 这里记的是"承托面"的真实高度，即凳面/椅面的上表面，不是板子中心：
   * 凳面 0.05 厚、中心 0.515，所以面上是 0.54；之前写 0.515 会让人坐下时陷进板子 2.5cm */
  var SEAT_TOP = { none: 0, stool: 0.54, chair: 0.54, stairs: 0.48, platform: 0.18, cylinder: 0.46 };

  /* ---------------- 场景 ---------------- */

  var scene = new THREE.Scene();
  /* 雾在建材质之前就挂上，材质编译时才会带 fog 指令；只改颜色就不需要重编译 */
  scene.fog = new THREE.Fog(0xf6efe2, 4.6, 11);
  var stage = null;
  var canvas = null;
  var renderer = null;
  var figure = new THREE.Group();
  var joints = {};
  var hitMeshes = [];
  var dirty = true;

  function makeGeo(kind, a) {
    var g;
    if (kind === 'ell') {
      g = new THREE.SphereGeometry(1, 24, 18);
      g.scale(a[0], a[1], a[2]);
    } else if (kind === 'ball') {
      g = new THREE.SphereGeometry(a[0], 20, 16);
    } else if (kind === 'tube') {
      // 从原点向下伸出
      g = new THREE.CylinderGeometry(a[0], a[1], a[2], 18, 1);
      g.translate(0, -a[2] / 2, 0);
    } else if (kind === 'tubeUp') {
      g = new THREE.CylinderGeometry(a[0], a[1], a[2], 18, 1);
      g.translate(0, a[2] / 2, 0);
    } else if (kind === 'box') {
      g = new THREE.BoxGeometry(a[0], a[1], a[2], 2, 2, 2);
    }
    return g;
  }

  var curSpec = SPEC;

  function buildFigure(colorHex, spec) {
    KEYS.forEach(function (k) {
      var sp = spec[k];
      var g = new THREE.Group();
      g.position.fromArray(sp.pos);
      var mat = new THREE.MeshStandardMaterial({
        color: colorHex, roughness: 0.82, metalness: 0.02
      });
      sp.parts.forEach(function (p) {
        var geo = makeGeo(p[0], p[1]);
        var mesh = new THREE.Mesh(geo, mat);
        mesh.position.fromArray(p[2]);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.userData.joint = k;
        g.add(mesh);
        hitMeshes.push(mesh);
      });
      joints[k] = { group: g, mat: mat };
      if (sp.parent) joints[sp.parent].group.add(g);
      else figure.add(g);
    });
  }

  buildFigure(0xded5c4, curSpec);

  /* 体型高度（站直时的头顶高度）与一个缩放系数，用来让镜头对不同体型保持同样的构图 */
  var bodyTop = 1.58;
  var bodyK = 1;

  function measureBody() {
    var box = new THREE.Box3().setFromObject(figure);
    if (isFinite(box.max.y) && box.max.y > 0.2) bodyTop = box.max.y;
    bodyK = bodyTop / 1.58;
  }

  /* 换体型：整个骨架按新体型的系数重建，然后把手上的姿态原样贴回去 */
  function setBody(key, force) {
    if (!BODIES[key] || (key === S.body && !force)) return;
    var pose = readPose();
    KEYS.forEach(function (k) {
      var g = joints[k].group;
      g.traverse(function (o) { if (o.isMesh) o.geometry.dispose(); });
      joints[k].mat.dispose();
      if (g.parent) g.parent.remove(g);
    });
    joints = {};
    hitMeshes.length = 0;
    S.body = key;
    curSpec = makeSpec(BODIES[key]);
    figure.position.y = 0;
    buildFigure(0xded5c4, curSpec);
    measureBody();
    applyPose(pose, false);
    select(current, true);
    autoAlign(60);
  }

  measureBody();

  /* 道具（底座）与环幕：默认都不建，只有选了才挂上来 */
  var propGroup = new THREE.Group();
  scene.add(propGroup);
  var propMeshes = [];
  var wallMesh = null;
  var propMat = new THREE.MeshStandardMaterial({ color: 0xc4b6a0, roughness: 0.86, metalness: 0.02 });

  function pBox(w, h, d, x, y, z) {
    var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), propMat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }

  function pCyl(rt, rb, h, x, y, z) {
    var m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 24), propMat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }

  function leg(x, z, topY) {
    return pCyl(0.017, 0.021, topY, x, topY / 2, z);
  }

  function buildProp(ground, seat) {
    propMeshes.forEach(function (m) { m.geometry.dispose(); propGroup.remove(m); });
    propMeshes = [];
    var add = function (m) { propMeshes.push(m); propGroup.add(m); };

    if (ground) {
      var floor = new THREE.Mesh(new THREE.CircleGeometry(30, 72), new THREE.MeshStandardMaterial({
        color: 0xe8e0cf, roughness: 1, metalness: 0
      }));
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      add(floor);
    }
    if (seat === 'stool') {
      add(pCyl(0.19, 0.19, 0.05, 0, 0.515, 0));
      [[0.12, 0.12], [-0.12, 0.12], [0.12, -0.12], [-0.12, -0.12]].forEach(function (p) {
        add(leg(p[0], p[1], 0.49));
      });
    } else if (seat === 'chair') {
      add(pBox(0.42, 0.05, 0.4, 0, 0.515, 0));
      add(pBox(0.42, 0.4, 0.045, 0, 0.73, -0.18));
      [[0.17, 0.16], [-0.17, 0.16], [0.17, -0.16], [-0.17, -0.16]].forEach(function (p) {
        add(leg(p[0], p[1], 0.49));
      });
    } else if (seat === 'stairs') {
      /* 台阶由前向后升高，最高一级正好压在人体中轴上：站着/坐着都在最高一级上，
       * 之前是把台阶往身后叠，人等于悬在台阶前方 */
      for (var i = 0; i < 3; i++) {
        var h = 0.16 * (i + 1);
        add(pBox(0.86, h, 0.30, 0, h / 2, 0.30 * (2 - i)));
      }
    } else if (seat === 'platform') {
      add(pBox(0.94, 0.18, 0.94, 0, 0.09, 0));
    } else if (seat === 'cylinder') {
      add(pCyl(0.34, 0.36, 0.46, 0, 0.23, 0));
    }
    markDirty();
  }

  function buildWall() {
    if (wallMesh) return wallMesh;
    /* 背幕用不受光的基础材质：像无缝纸，亮度恒定，不会因为光打不到而变成一块脏灰 */
    var m = new THREE.Mesh(
      new THREE.CylinderGeometry(7.5, 7.5, 9, 48, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xe4ddcd, side: THREE.BackSide })
    );
    m.position.y = 3.4;
    wallMesh = m;
    scene.add(m);
    return m;
  }

  scene.add(figure);

  /* ---------------- 动物（拓展件，可以和人体同时在场） ----------------
   * 同样只用球、圆柱、方块拼，没有外部模型文件。狗、猫、兔、马四档，
   * 默认站在人体两侧当比例参照；和人体共用同一套主光/补光/轮廓光与地面阴影。
   */
  var ANIMALS = {
    dog: { tone: 0xd7cbb6, scale: 1 },
    cat: { tone: 0xdfd6c4, scale: 1 },
    rabbit: { tone: 0xe3dbcb, scale: 1 },
    horse: { tone: 0xcfc2ad, scale: 0.82 }     /* 马按小马的比例放，不然比人还高，画面装不下 */
  };
  var ANIMAL_CAP = 3;                 /* 同时最多 3 个，连人一共 4 个形体 */
  /* 站位相对"当前视线"错开：加进来的第一、二只落在左右两侧，第三只落在斜后方。
   * 这样无论你此刻是正面还是 3/4，动物都不会压住模特本人；之后转视角它们留在原地。 */
  var ANIMAL_OFFS = [90, -90, 135];
  var ANIMAL_R = 1.36;
  var animalGroup = new THREE.Group();
  scene.add(animalGroup);
  var animals = [];                   /* [{kind, slot, group, mat}] */
  var animalBtnBox = null;

  function animalMesh(g, mat, kind, a, at, rot) {
    var m = new THREE.Mesh(makeGeo(kind, a), mat);
    m.position.fromArray(at);
    if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
    return m;
  }

  /* 四个物种各自的拼法：y 向上、+z 朝前。腿一律用 tube（从原点向下伸），
   * 所以腿零件的 y 就是"腿根高度"，长度按腿根高度给，脚正好落到 0 */
  function buildAnimal(kind) {
    var mat = new THREE.MeshStandardMaterial({ color: ANIMALS[kind].tone, roughness: 0.85, metalness: 0.02 });
    var g = new THREE.Group();
    var A = function (k, a, at, rot) { return animalMesh(g, mat, k, a, at, rot); };

    if (kind === 'dog') {
      A('ell', [0.135, 0.115, 0.30], [0, 0.40, 0]);            /* 躯干 */
      A('ell', [0.105, 0.10, 0.09], [0, 0.42, 0.20]);          /* 胸 */
      A('ell', [0.11, 0.11, 0.10], [0, 0.40, -0.16]);          /* 后臀 */
      [[0.092, 0.17], [-0.092, 0.17], [0.088, -0.18], [-0.088, -0.18]].forEach(function (p) {
        A('tube', [0.030, 0.026, 0.38], [p[0], 0.38, p[1]]);
      });
      A('ell', [0.095, 0.088, 0.108], [0, 0.545, 0.30]);        /* 头 */
      A('ell', [0.048, 0.040, 0.068], [0, 0.520, 0.415]);       /* 吻 */
      A('box', [0.026, 0.075, 0.048], [0.058, 0.625, 0.295], [0.85, 0, -0.15]);   /* 耳（向后折） */
      A('box', [0.026, 0.075, 0.048], [-0.058, 0.625, 0.295], [0.85, 0, 0.15]);
      A('tube', [0.020, 0.014, 0.24], [0, 0.46, -0.27], [2.4, 0, 0]);             /* 尾（翘起） */
    } else if (kind === 'cat') {
      A('ell', [0.090, 0.110, 0.120], [0, 0.225, 0.01]);       /* 上身 */
      A('ell', [0.105, 0.100, 0.115], [0, 0.130, -0.09]);      /* 后臀 */
      A('tube', [0.020, 0.018, 0.205], [0.050, 0.215, 0.09]);
      A('tube', [0.020, 0.018, 0.205], [-0.050, 0.215, 0.09]);
      A('ell', [0.078, 0.075, 0.078], [0, 0.350, 0.055]);      /* 头 */
      A('ell', [0.030, 0.024, 0.026], [0, 0.330, 0.122]);      /* 吻 */
      A('box', [0.044, 0.062, 0.020], [0.038, 0.412, 0.050], [0, 0, -0.28]);      /* 耳 */
      A('box', [0.044, 0.062, 0.020], [-0.038, 0.412, 0.050], [0, 0, 0.28]);
      A('tube', [0.017, 0.012, 0.24], [0, 0.105, -0.17], [2.9, 0, 0]);            /* 尾（垂地） */
    } else if (kind === 'rabbit') {
      A('ell', [0.090, 0.100, 0.130], [0, 0.155, -0.01]);
      A('ell', [0.100, 0.088, 0.095], [0, 0.110, -0.09]);
      A('tube', [0.018, 0.016, 0.120], [0.042, 0.100, 0.075]);
      A('tube', [0.018, 0.016, 0.120], [-0.042, 0.100, 0.075]);
      A('ell', [0.068, 0.066, 0.075], [0, 0.260, 0.100]);
      A('ell', [0.018, 0.072, 0.028], [0.028, 0.375, 0.090], [0.18, 0, -0.10]);   /* 耳 */
      A('ell', [0.018, 0.072, 0.028], [-0.028, 0.375, 0.090], [0.18, 0, 0.10]);
      A('ell', [0.038, 0.038, 0.042], [0, 0.120, -0.190]);                        /* 尾球 */
    } else {
      /* horse */
      A('ell', [0.160, 0.170, 0.380], [0, 0.780, 0]);
      A('ell', [0.145, 0.155, 0.130], [0, 0.800, 0.220]);
      [[0.102, 0.250], [-0.102, 0.250], [0.098, -0.250], [-0.098, -0.250]].forEach(function (p) {
        A('tube', [0.036, 0.030, 0.700], [p[0], 0.700, p[1]]);
      });
      A('ell', [0.075, 0.185, 0.075], [0, 0.980, 0.340], [0.55, 0, 0]);   /* 颈 */
      A('ell', [0.070, 0.072, 0.130], [0, 1.150, 0.520], [0.28, 0, 0]);   /* 头 */
      A('ell', [0.052, 0.048, 0.052], [0, 1.100, 0.620], [0.28, 0, 0]);   /* 吻 */
      A('box', [0.026, 0.070, 0.032], [0.052, 1.250, 0.470], [0.2, 0, -0.2]);
      A('box', [0.026, 0.070, 0.032], [-0.052, 1.250, 0.470], [0.2, 0, 0.2]);
      A('tube', [0.042, 0.018, 0.400], [0, 0.880, -0.400], [2.3, 0, 0]);  /* 尾 */
    }
    return { group: g, mat: mat };
  }

  function placeAnimal(inst) {
    var base = ((S.view && S.view.az) || 0) * Math.PI / 180;
    var a = base + ANIMAL_OFFS[inst.slot % ANIMAL_OFFS.length] * Math.PI / 180;
    var x = Math.sin(a) * ANIMAL_R;
    var z = Math.cos(a) * ANIMAL_R;
    inst.group.position.set(x, 0, z);
    inst.group.rotation.y = Math.atan2(-x, -z);   /* 一律面向人体，便于比较比例 */
    inst.group.scale.setScalar(ANIMALS[inst.kind].scale || 1);
  }

  function paintAnimals() {
    if (!animalBtnBox) return;
    animalBtnBox.innerHTML = S.animals.length
      ? S.animals.map(function (a, i) {
          return '<button class="mm-btn mm-tag" data-animal-rm="' + i + '">' + T['a_' + a.kind] + ' ✕</button>';
        }).join('')
      : '<span class="mm-empty">' + T.aCap + '</span>';
    Array.prototype.forEach.call(host.querySelectorAll('[data-animal]'), function (b) {
      b.disabled = S.animals.length >= ANIMAL_CAP;
    });
  }

  /* 按 S.animals 重建场景里的动物：一键复原、刷新页面都走这里 */
  function applyAnimals() {
    animals.forEach(function (a) {
      a.group.traverse(function (o) { if (o.isMesh) o.geometry.dispose(); });
      a.mat.dispose();
      animalGroup.remove(a.group);
    });
    animals = [];
    S.animals.forEach(function (rec, i) {
      var built = buildAnimal(rec.kind);
      var inst = { kind: rec.kind, slot: i, group: built.group, mat: built.mat };
      placeAnimal(inst);
      animalGroup.add(inst.group);
      animals.push(inst);
    });
    paintAnimals();
    applyView();
    markDirty();
    save();
  }

  function addAnimal(kind) {
    if (!ANIMALS[kind]) return;
    if (S.animals.length >= ANIMAL_CAP) { status(T.animalMax); return; }
    S.animals.push({ kind: kind });
    applyAnimals();
    status(T.animalAdd);
  }

  function removeAnimal(i) {
    if (i < 0 || i >= S.animals.length) return;
    S.animals.splice(i, 1);
    applyAnimals();
  }

  function clearAnimals() {
    if (!S.animals.length) return;
    S.animals = [];
    applyAnimals();
    status(T.animalCleared);
  }

  var keyLight = new THREE.DirectionalLight(0xfff2df, 2.1);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  /* 偏移只留极小一点点：原来的 -0.0008 在 far=14 的深度范围里相当于把影子整体推开
   * 十几厘米，影子会离开脚底、边缘缺一块和地面同色的空隙（就是"影子不贴合"的来源） */
  keyLight.shadow.bias = -0.0002;
  if ('normalBias' in keyLight.shadow) keyLight.shadow.normalBias = 0.02;
  keyLight.shadow.radius = 2.5;
  keyLight.target.position.set(0, 0.85, 0);
  scene.add(keyLight);
  scene.add(keyLight.target);

  /* 阴影相机自适应：按"当前实际在场的东西"（人 + 动物 + 底座）算包围盒，
   * 再把它们的影子在地面上的落点一起算进框里——
   * 只框住物体是不够的：光越斜影子越长，影子长度一超出框就被齐刷刷切掉，
   * 看上去就是"影子少了一块、那块和地面同色"。深度范围也要跟着收紧，
   * 否则 bias 会被放大成肉眼可见的位移（影子离开脚底）。 */
  var shBox = new THREE.Box3();
  var shTmp = new THREE.Box3();
  var shCtr = new THREE.Vector3();
  var shSize = new THREE.Vector3();
  var shDir = new THREE.Vector3();
  function fitShadow() {
    var any = false;
    function acc(o) {
      if (!o || !o.visible) return;
      shTmp.setFromObject(o);
      if (shTmp.isEmpty()) return;
      if (any) shBox.union(shTmp); else { shBox.copy(shTmp); any = true; }
    }
    acc(figure);
    acc(animalGroup);
    propMeshes.forEach(function (m) {
      if (m.geometry.type === 'CircleGeometry') return;   /* 地面无限大，不算进框 */
      acc(m);
    });
    if (!any) return;

    var L = S.light;
    var a = L.az * DEG, e = L.el * DEG;
    shDir.set(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).normalize();

    var casters = shBox.clone();
    /* 影子落点也要进框：把包围盒 8 个角沿着"光的反方向"投到地面（y=0）。
     * 只框住物体不框影子的话，光一斜、影子长出框就被齐刷刷截断，
     * 断口之外的地面又完全受光 —— 看上去就是"影子缺一块、那块地面白得像底座"。 */
    if (shDir.y > 0.03) {
      var CAP = 6;                                  /* 光极低时影子拉十几米，超出画面就不必再框 */
      for (var i = 0; i < 8; i++) {
        var cx = (i & 1) ? casters.max.x : casters.min.x;
        var cy = (i & 2) ? casters.max.y : casters.min.y;
        var cz = (i & 4) ? casters.max.z : casters.min.z;
        var t = Math.max(0, cy) / shDir.y;           /* 沿 -shDir 落到 y=0 的距离 */
        if (t > CAP) t = CAP;
        shTmp.makeEmpty();
        shTmp.expandByPoint(new THREE.Vector3(cx - shDir.x * t, 0, cz - shDir.z * t));
        shBox.union(shTmp);
      }
    }

    shBox.getCenter(shCtr);
    shBox.getSize(shSize);
    var R = Math.max(1.0, shSize.length() * 0.5);
    var dist = R * 2.4 + 0.8;
    var sc = keyLight.shadow.camera;
    var ext = R * 1.06 + 0.06;

    keyLight.target.position.copy(shCtr);
    keyLight.target.updateMatrixWorld();
    keyLight.position.copy(shCtr).addScaledVector(shDir, dist);

    sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext;
    sc.near = 0.05;
    sc.far = dist + R * 1.6;
    /* 光几乎垂直时默认的 up 会和视线平行导致图翻转，换一根轴 */
    if (Math.abs(shDir.y) > 0.97) sc.up.set(0, 0, 1); else sc.up.set(0, 1, 0);
    sc.updateProjectionMatrix();
    /* "Shadow soft" 换算成世界尺度再折回阴影贴图像素，换体型/加动物时软硬不会跳。
     * PCF 的采样核是固定的，radius 太大只会出层状条带，上限压到 8 个 texel。 */
    var texel = (2 * ext) / keyLight.shadow.mapSize.x;
    var want = (L.soft == null ? 2.5 : L.soft) * 0.012;
    keyLight.shadow.radius = Math.max(0.6, Math.min(8, want / Math.max(0.0005, texel)));
  }

  var fillLight = new THREE.DirectionalLight(0xd9e4f2, 0.55);
  scene.add(fillLight);
  var rimLight = new THREE.DirectionalLight(0xffffff, 0);
  scene.add(rimLight);
  var ambLight = new THREE.HemisphereLight(0xffffff, 0x9a917f, 0.34);
  scene.add(ambLight);

  /* 虚拟实体光源：一盏看得见的"灯"，钉在主光的入射方向上，抓住它拖就能改方位和高度 */
  var lampGizmo = new THREE.Group();
  var lampBall = new THREE.Mesh(
    new THREE.SphereGeometry(0.062, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xfff0c8 })
  );
  lampGizmo.add(lampBall);
  var lampStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.006, 0.006, 0.30, 8),
    new THREE.MeshBasicMaterial({ color: 0xd8b483 })
  );
  lampStem.position.y = 0.19;
  lampGizmo.add(lampStem);
  var lampGlow = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xffe6ae, transparent: true, opacity: 0.16 })
  );
  lampGizmo.add(lampGlow);
  lampGizmo.visible = true;
  scene.add(lampGizmo);

  var persp = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
  var ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 60);
  var cam = persp;

  var S = {
    pose: {},
    fit: true,                 /* 自动贴合开关：关掉之后只有手动点「贴合底座」才对齐 */
    animals: [],               /* 在场动物（与人体同时存在，上限 ANIMAL_CAP） */
    view: { az: 0, el: 5, dist: 3.7, ortho: false, lock: false },
    light: {
      az: 38, el: 46, key: 2.1, fill: 0.55, rim: 0, shadow: true,
      expo: 1, soft: 2.5, bg: 'cream', ground: true, seat: 'none', gizmo: true
    }
  };
  var current = 'hips';
  var undoStack = [];
  var tween = null;

  function copyPose(p) {
    var o = { rootY: p.rootY || 0 };
    KEYS.forEach(function (k) { o[k] = (p[k] || [0, 0, 0]).slice(); });
    return o;
  }

  function readPose() {
    var p = { rootY: figure.position.y };
    KEYS.forEach(function (k) {
      var r = joints[k].group.rotation;
      p[k] = [r.x / DEG, r.y / DEG, r.z / DEG];
    });
    return p;
  }

  function setJoint(k, deg) {
    joints[k].group.rotation.set(deg[0] * DEG, deg[1] * DEG, deg[2] * DEG);
  }

  function applyPose(p, animate) {
    var target = copyPose(p);
    if (tween) tween = null;
    if (!animate) {
      figure.position.y = target.rootY;
      KEYS.forEach(function (k) { setJoint(k, target[k]); });
      markDirty();
      syncSliders();
      applyView();
      save();
      return;
    }
    var from = readPose();
    var start = performance.now();
    var dur = 320;
    tween = function (now) {
      var t = Math.min(1, (now - start) / dur);
      var e = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      figure.position.y = from.rootY + (target.rootY - from.rootY) * e;
      KEYS.forEach(function (k) {
        var a = from[k];
        var b = target[k];
        setJoint(k, [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e]);
      });
      markDirty();
      if (t >= 1) {
        tween = null;
        syncSliders();
        applyView();          /* 整体高度变了，镜头重新对准 */
        save();
      }
      return t < 1;
    };
  }

  function mirrorPose(p) {
    var out = { rootY: p.rootY || 0 };
    KEYS.forEach(function (k) {
      var src = p[k] || [0, 0, 0];
      out[k] = [src[0], -src[1], -src[2]];
    });
    var pairs = [['shoulderL', 'shoulderR'], ['elbowL', 'elbowR'], ['wristL', 'wristR'],
      ['hipL', 'hipR'], ['kneeL', 'kneeR'], ['ankleL', 'ankleR']];
    pairs.forEach(function (pr) {
      var a = out[pr[0]];
      out[pr[0]] = out[pr[1]].slice();
      out[pr[1]] = a;
    });
    return out;
  }

  /* ---------------- 光与相机 ---------------- */

  function bgOf(k) {
    for (var i = 0; i < BG.length; i++) if (BG[i].key === k) return BG[i];
    return BG[1];
  }

  function setFog(sc, hex) {
    if (!sc.fog) sc.fog = new THREE.Fog(hex, 4.6, 11);
    sc.fog.color.setHex(hex);
  }

  /* 影棚渐变背景：现画一张径向渐变的贴图，不引外部图片 */
  var gradTex = null;
  function gradTexture() {
    if (gradTex) return gradTex;
    var c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    var g = c.getContext('2d');
    var rg = g.createRadialGradient(128, 92, 8, 128, 128, 190);
    rg.addColorStop(0, '#fffdf8');
    rg.addColorStop(0.55, '#f3ecdd');
    rg.addColorStop(1, '#cfc6b4');
    g.fillStyle = rg;
    g.fillRect(0, 0, 256, 256);
    gradTex = new THREE.CanvasTexture(c);
    if ('encoding' in gradTex && THREE.sRGBEncoding) gradTex.encoding = THREE.sRGBEncoding;
    return gradTex;
  }

  function applyLight() {
    var L = S.light;
    var a = L.az * DEG;
    var e = L.el * DEG;
    var k = L.expo == null ? 1 : L.expo;
    keyLight.intensity = L.key * k;
    keyLight.castShadow = !!L.shadow;
    /* 软硬由 fitShadow() 按阴影贴图的 texel 换算，见那边 */

    var fa = a + Math.PI * 0.92;
    fillLight.position.set(Math.sin(fa) * 2.6, 1.7, Math.cos(fa) * 2.6);
    fillLight.intensity = L.fill * k;

    var ra = a + Math.PI * 1.06;
    rimLight.position.set(Math.sin(ra) * 3.2, 1.4, Math.cos(ra) * 3.2);
    rimLight.intensity = L.rim * k;

    ambLight.intensity = 0.34 * k;

    /* 把手放到灯的来向上，比光源近一点，保证一直在画面里抓得到 */
    var gr = 2.05;
    lampGizmo.position.set(
      Math.sin(a) * Math.cos(e) * gr,
      0.85 + Math.sin(e) * gr * 0.85,
      Math.cos(a) * Math.cos(e) * gr
    );
    lampGizmo.visible = L.gizmo !== false;

    /* 背景：纯色四档 / 渐变 / 环幕 */
    var b = bgOf(L.bg);
    if (b.grad) {
      scene.background = gradTexture();
    } else {
      scene.background = new THREE.Color(b.bg);
    }
    if (b.wall) {
      buildWall().visible = true;
      wallMesh.material.color.setHex(b.wallTone || 0xe4ddcd);
    } else if (wallMesh) {
      wallMesh.visible = false;
    }

    /* 雾只和地面有关：把地面关掉就没有雾；有地面时远端淡进背景 */
    if (L.ground) setFog(scene, b.grad || b.wall ? b.ground : b.bg);
    else scene.fog = null;

    propMeshes.forEach(function (m) {
      if (m.geometry.type === 'CircleGeometry') m.material.color.setHex(b.ground);
    });

    markDirty();
  }

  function applyProp() {
    buildProp(!!S.light.ground, S.light.seat || 'none');
    applyLight();
    save();
  }

  /* ---------------- 姿态与底座自适应 ----------------
   * 量出当前姿态的"最低着力点"，把整个木偶上下移动到与承托面齐平：
   * 地面模式下承托面就是地面（y=0）；加了辅助底座则用它顶面。
   * 站立/行走落点在脚上；坐姿/弓身改用骨盆底面，否则会变成"脚踩在凳面上、屁股悬空"。
   */
  function baseTop() {
    var seat = S.light.seat || 'none';
    if (seat === 'none') return S.light.ground ? 0 : null;
    return SEAT_TOP[seat] == null ? 0 : SEAT_TOP[seat];
  }

  function alignPose(animate) {
    var top = baseTop();
    if (top == null) { status(T.fitNone); return false; }
    figure.updateMatrixWorld(true);

    var seated = Math.abs(joints.hipL.group.rotation.x) > 0.55 &&
      Math.abs(joints.kneeL.group.rotation.x) > 0.35;
    var contact;
    if (seated) {
      /* 骨盆 + 两条大腿的下缘：坐下时下肢和座面接触的是这一块，不是骨盆一个点，
       * 只量骨盆会让大腿压进座面里 */
      figure.updateMatrixWorld(true);
      var hb = new THREE.Box3();
      [joints.hips, joints.hipL, joints.hipR].forEach(function (j) {
        j.group.children.forEach(function (o) { if (o.isMesh) hb.expandByObject(o); });
      });
      contact = hb.min.y;
    } else {
      contact = new THREE.Box3().setFromObject(figure).min.y;
    }

    var pose = copyPose(readPose());
    pose.rootY = (pose.rootY || 0) + (top - contact) + 0.006;   /* 留一丝缝，宁可悬一线也不穿模 */
    applyPose(pose, animate !== false);
    /* 再扫一遍：如果还有零件插进底座里（比如蹲在平台上膝盖戳进台面），
     * 就抬高到刚好不压为止。只在真的压进去了才动，不改变正常贴合的结果 */
    var lift = penetrationLift();
    if (lift > 0.001) {
      var p2 = copyPose(readPose());
      p2.rootY += lift;
      applyPose(p2, false);
    }
    return true;
  }

  /* 人体零件与底座实体（地面那张大圆盘不算）之间的穿透量，返回需要抬高多少 */
  function penetrationLift() {
    figure.updateMatrixWorld(true);
    var boxes = [];
    propMeshes.forEach(function (m) {
      if (m.geometry.type === 'CircleGeometry') return;
      var b = new THREE.Box3().setFromObject(m);
      if (b.max.y > 0.02) boxes.push(b);
    });
    if (!boxes.length) return 0;
    var lift = 0;
    hitMeshes.forEach(function (m) {
      var b = new THREE.Box3().setFromObject(m);
      boxes.forEach(function (p) {
        var flat = b.min.x < p.max.x && b.max.x > p.min.x && b.min.z < p.max.z && b.max.z > p.min.z;
        if (flat && b.min.y < p.max.y - 0.004) {
          lift = Math.max(lift, p.max.y - b.min.y + 0.008);
        }
      });
    });
    return lift;
  }

  function fitBase() {
    if (tween) { setTimeout(fitBase, 160); return; }   /* 正在换姿势，等它落地再量，否则量到的是中间帧 */
    if (!alignPose(true)) return;
    pushUndo();
    status(T.fitDone);
  }

  /* 一键复原：姿态、体型、底座、背景、光影、视角、动物全部回到新访客的状态 */
  function resetAll() {
    if (tween) tween = null;
    undoStack.length = 0;
    S.animals = [];
    applyAnimals();
    S.view = { az: 0, el: 5, dist: 3.7, ortho: false, lock: false };
    S.light = {
      az: 38, el: 46, key: 2.1, fill: 0.55, rim: 0, shadow: true,
      expo: 1, soft: 2.5, bg: 'cream', ground: true, seat: 'none', gizmo: true
    };
    S.fit = true;
    if (S.body !== 'adult') setBody('adult', true);
    applyPose(PRESETS.stand, false);
    buildProp(true, 'none');
    applyLight();
    applyView();
    syncControls();
    save();
    status(T.resetDone);
  }

  function applyView() {
    var v = S.view;
    var a = v.az * DEG;
    var e = v.el * DEG;
    var dir = new THREE.Vector3(
      Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)
    );

    /* 取景按"当前实际占据的体积"和当前视线方向算：把整组东西的八个角投到相机的
     * 左右/上下/前后三个方向上，反推出刚好装下的距离。这样坐、蹲、加动物都不会
     * 出画，转视角也不会突然把侧后方的动物裁掉。 */
    var box = new THREE.Box3().setFromObject(figure);
    if (S.animals.length) {
      var ab = new THREE.Box3().setFromObject(animalGroup);
      if (isFinite(ab.min.x) && isFinite(ab.min.y)) box.union(ab);
    }
    if (!isFinite(box.min.y) || box.max.y < 0.2) {
      box.setFromCenterAndSize(
        new THREE.Vector3(0, bodyTop / 2, 0),
        new THREE.Vector3(0.6, bodyTop, 0.6)
      );
    }
    var ctr = box.getCenter(new THREE.Vector3());
    var right = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), dir);
    if (right.lengthSq() < 1e-6) right.set(1, 0, 0);
    right.normalize();
    var upv = new THREE.Vector3().crossVectors(dir, right).normalize();

    var maxX = 0.05, maxY = 0.05, maxD = 0;
    for (var i = 0; i < 8; i++) {
      var p = new THREE.Vector3(
        i & 1 ? box.max.x : box.min.x,
        i & 2 ? box.max.y : box.min.y,
        i & 4 ? box.max.z : box.min.z
      ).sub(ctr);
      maxX = Math.max(maxX, Math.abs(p.dot(right)));
      maxY = Math.max(maxY, Math.abs(p.dot(upv)));
      maxD = Math.max(maxD, p.dot(dir));
    }

    var vf = 32 * DEG;
    var asp = persp.aspect || 1.6;
    var tY = Math.tan(vf / 2);
    var tX = tY * asp;
    var zoom = (v.dist || 3.7) / 3.7;                      /* 距离滑杆仍然是可以自己推拉的量 */
    var fitD = Math.max(maxX / tX, maxY / tY) * 1.14 + maxD;
    var dist = fitD * zoom;
    var tgt = ctr;

    /* 雾的距离跟着取景距离走：原来写死 4.6~11，镜头一拉远（加动物、换体型、加底座）
     * 整个人被雾糊成一片底色，看着像"影子和模型都被一层同色蒙住了" */
    if (scene.fog) {
      scene.fog.near = dist * 1.15 + 0.6;
      scene.fog.far = dist * 2.6 + 2.4;
    }

    persp.position.copy(tgt).addScaledVector(dir, dist);
    persp.lookAt(tgt);

    var h = Math.max(maxY * 2, (maxX * 2) / asp) * 1.14 * zoom;
    var aspect = ortho.userData.aspect || 1;
    ortho.left = (-h * aspect) / 2;
    ortho.right = (h * aspect) / 2;
    ortho.top = h / 2;
    ortho.bottom = -h / 2;
    ortho.position.copy(tgt).addScaledVector(dir, dist);
    ortho.lookAt(tgt);
    ortho.updateProjectionMatrix();

    cam = v.ortho ? ortho : persp;
    if (badge) badge.textContent = v.ortho ? T.ortho : '';
    markDirty();
  }

  function resize() {
    if (!stage || !renderer) return;
    var wrap = host.parentElement;
    var wrapW = (wrap && wrap.clientWidth) || host.clientWidth || 0;
    if (wrapW) host.classList.toggle('mm-narrow', wrapW < 640);
    var w = stage.clientWidth || 1;
    var h = stage.clientHeight || 1;
    renderer.setSize(w, h, false);
    var aspect = w / h;
    persp.aspect = aspect;
    persp.updateProjectionMatrix();
    ortho.userData.aspect = aspect;
    applyView();
  }

  function markDirty() {
    dirty = true;
  }

  function renderOnce() {
    fitShadow();               /* 姿态/体型/底座/动物一变，阴影框跟着重算 */
    renderer.render(scene, cam);
  }

  function loop(now) {
    if (tween && tween(now)) markDirty();
    if (dirty) {
      dirty = false;
      renderOnce();
    }
    requestAnimationFrame(loop);
  }

  /* ---------------- 界面 ---------------- */

  host.innerHTML =
    '<aside class="mm-side"><div class="mm-card mm-joints-card">' +
      '<h4>' + T.joints + '</h4><div class="mm-joints"></div></div></aside>' +
    '<div class="mm-stage"><canvas></canvas>' +
      '<button class="mm-floatbtn" data-act="float" type="button"></button>' +
      '<div class="mm-badge"></div><div class="mm-hint">' + T.hintOrbit + '</div></div>' +
    '<aside class="mm-panel">' +
      '<div class="mm-card"><h4>' + T.pose + '</h4>' +
        '<div class="mm-grid mm-poses"></div>' +
        '<div class="mm-grid" style="margin-top:5px">' +
          '<button class="mm-btn" data-act="mirror">' + T.mirror + '</button>' +
          '<button class="mm-btn" data-act="undo">' + T.undo + '</button>' +
        '</div>' +
        '<button class="mm-btn mm-wide" data-act="reset" style="margin-top:5px">' + T.reset + '</button></div>' +
      '<div class="mm-card"><h4>' + T.body + '</h4>' +
        '<div class="mm-grid mm-bodies">' + Object.keys(BODIES).map(function (k) {
          return '<button class="mm-btn' + (k === 'adult' ? ' is-on' : '') + '" data-body="' + k + '">' + T['b_' + k] + '</button>';
        }).join('') + '</div></div>' +
      '<div class="mm-card"><h4>' + T.angles + '</h4>' +
        '<div class="mm-selected"><span>' + T.selected + '</span><b class="mm-selname"></b></div>' +
        '<div class="mm-row"><label>' + T.axisX + '</label>' +
          '<input type="range" data-axis="0" min="-180" max="180" step="1" value="0"><output>0°</output></div>' +
        '<div class="mm-row"><label>' + T.axisY + '</label>' +
          '<input type="range" data-axis="1" min="-180" max="180" step="1" value="0"><output>0°</output></div>' +
        '<div class="mm-row"><label>' + T.axisZ + '</label>' +
          '<input type="range" data-axis="2" min="-180" max="180" step="1" value="0"><output>0°</output></div>' +
        '<div class="mm-grid" style="margin-top:6px">' +
          '<button class="mm-btn mm-wide" data-act="zeroOne">' + T.resetJoint + '</button>' +
          '<button class="mm-btn mm-wide" data-act="zero">' + T.zero + '</button>' +
        '</div>' +
        '<div class="mm-status"></div></div>' +
      '<div class="mm-card"><h4>' + T.light + '</h4>' +
        '<div class="mm-row"><label>' + T.az + '</label>' +
          '<input type="range" data-light="az" min="0" max="360" step="1" value="38"><output>38°</output></div>' +
        '<div class="mm-row"><label>' + T.el + '</label>' +
          '<input type="range" data-light="el" min="-10" max="88" step="1" value="46"><output>46°</output></div>' +
        '<div class="mm-row"><label>' + T.key + '</label>' +
          '<input type="range" data-light="key" min="0" max="4" step="0.05" value="2.1"><output>2.1</output></div>' +
        '<div class="mm-row"><label>' + T.fill + '</label>' +
          '<input type="range" data-light="fill" min="0" max="2" step="0.05" value="0.55"><output>0.55</output></div>' +
        '<div class="mm-row"><label>' + T.rim + '</label>' +
          '<input type="range" data-light="rim" min="0" max="2" step="0.05" value="0"><output>0</output></div>' +
        '<div class="mm-row"><label>' + T.expo + '</label>' +
          '<input type="range" data-light="expo" min="0.35" max="2" step="0.05" value="1"><output>1</output></div>' +
        '<div class="mm-row"><label>' + T.soft + '</label>' +
          '<input type="range" data-light="soft" min="0" max="8" step="0.5" value="2.5"><output>2.5</output></div>' +
        '<label class="mm-check"><input type="checkbox" data-light="shadow" checked>' + T.shadow + '</label>' +
        '<label class="mm-check"><input type="checkbox" data-light="gizmo" checked>' + T.gizmo + '</label>' +
        '<div class="mm-sub">' + T.bgLabel + '</div>' +
        '<div class="mm-swatches">' + BG.map(function (b) {
          return '<button class="mm-swatch' + (b.key === 'cream' ? ' is-on' : '') +
            '" data-bg="' + b.key + '" style="background:' + b.css + '" aria-label="' + b.key + '"></button>';
        }).join('') + '</div></div>' +
      '<div class="mm-card"><h4>' + T.prop + '</h4>' +
        '<div class="mm-sub mm-sub-first">' + T.groundLabel + '</div>' +
        '<div class="mm-grid">' +
          '<button class="mm-btn is-on" data-ground="1">' + T.g_on + '</button>' +
          '<button class="mm-btn" data-ground="0">' + T.g_off + '</button>' +
        '</div>' +
        '<div class="mm-sub">' + T.seatLabel + '</div>' +
        '<div class="mm-grid mm-props">' + SEATS.map(function (p) {
          return '<button class="mm-btn' + (p === 'none' ? ' is-on' : '') + '" data-seat="' + p + '">' + T['p_' + p] + '</button>';
        }).join('') + '</div>' +
        '<button class="mm-btn mm-wide" data-act="fit" style="margin-top:5px">' + T.fit + '</button>' +
        '<label class="mm-check"><input type="checkbox" data-mmfit checked>' + T.fitAuto + '</label></div>' +
      '<div class="mm-card"><h4>' + T.animals + '</h4>' +
        '<div class="mm-grid mm-animals">' + Object.keys(ANIMALS).map(function (k) {
          return '<button class="mm-btn" data-animal="' + k + '">' + T['a_' + k] + '</button>';
        }).join('') + '</div>' +
        '<div class="mm-animal-list"></div>' +
        '<div class="mm-grid" style="margin-top:5px">' +
          '<button class="mm-btn mm-wide" data-act="clearAnimals">' + T.a_clear + '</button>' +
        '</div></div>' +
      '<div class="mm-card"><h4>' + T.view + '</h4>' +
        '<div class="mm-grid mm-views">' +
          '<button class="mm-btn is-on" data-view="front">' + T.front + '</button>' +
          '<button class="mm-btn" data-view="quarter">' + T.quarter + '</button>' +
          '<button class="mm-btn" data-view="side">' + T.side + '</button>' +
          '<button class="mm-btn" data-view="back">' + T.back + '</button>' +
        '</div>' +
        '<label class="mm-check" style="margin-top:7px"><input type="checkbox" data-view="ortho">' + T.ortho + '</label>' +
        '<label class="mm-check"><input type="checkbox" data-view="lock">' + T.lock + '</label>' +
        '<div class="mm-row"><label>' + T.dist + '</label>' +
          '<input type="range" data-view="dist" min="2" max="7" step="0.05" value="3.7"><output>3.7</output></div>' +
        '</div>' +
      '<div class="mm-card"><h4>' + T.output + '</h4>' +
        '<div class="mm-grid">' +
          '<button class="mm-btn" data-act="save">' + T.save + '</button>' +
          '<button class="mm-btn" data-act="full">' + T.full + '</button>' +
          '<button class="mm-btn mm-wide" data-act="float">' + T.float + '</button>' +
        '</div></div>' +
    '</aside>';

  stage = host.querySelector('.mm-stage');
  canvas = host.querySelector('.mm-stage canvas');
  var badge = host.querySelector('.mm-badge');
  var hintEl = host.querySelector('.mm-hint');
  var statusEl = host.querySelector('.mm-status');
  var selName = host.querySelector('.mm-selname');
  var jointBox = host.querySelector('.mm-joints');
  var poseBox = host.querySelector('.mm-poses');

  renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  /* PCF 才会读 shadow.radius——PCFSoft 是固定核，「阴影柔」滑杆在它下面是死的 */
  renderer.shadowMap.type = THREE.PCFShadowMap;
  if ('outputEncoding' in renderer && THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;


  /* 关节列表：按父子关系缩进 */
  var DEPTH = {
    hips: 0, spine: 1, neck: 2,
    shoulderL: 2, elbowL: 3, wristL: 4,
    shoulderR: 2, elbowR: 3, wristR: 4,
    hipL: 1, kneeL: 2, ankleL: 3,
    hipR: 1, kneeR: 2, ankleR: 3
  };
  jointBox.innerHTML = KEYS.map(function (k) {
    return '<button class="mm-joint' + (k === current ? ' is-on' : '') +
      '" data-joint="' + k + '" style="padding-left:' + (6 + DEPTH[k] * 9) + 'px">' +
      '<span class="mm-dot"></span>' + T.jointNames[k] + '</button>';
  }).join('');

  /* 姿态预设 */
  poseBox.innerHTML = Object.keys(PRESETS).map(function (k) {
    return '<button class="mm-btn" data-pose="' + k + '">' + T[k] + '</button>';
  }).join('');

  function status(msg) {
    statusEl.textContent = msg;
    clearTimeout(status._t);
    status._t = setTimeout(function () { statusEl.textContent = ''; }, 2600);
  }

  function highlight(k) {
    KEYS.forEach(function (key) {
      var m = joints[key].mat;
      if (key === k) {
        m.emissive.setHex(0x8c3b1f);
        m.emissiveIntensity = 0.22;
      } else {
        m.emissive.setHex(0x000000);
        m.emissiveIntensity = 0;
      }
    });
    markDirty();
  }

  function select(k, silent) {
    current = k;
    selName.textContent = T.jointNames[k];
    Array.prototype.forEach.call(jointBox.children, function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-joint') === k);
    });
    highlight(k);
    syncSliders();
    if (!silent) {
      hintEl.textContent = T.hintPose.replace('{name}', T.jointNames[k]);
    }
  }

  function syncSliders() {
    var r = joints[current].group.rotation;
    var vals = [r.x / DEG, r.y / DEG, r.z / DEG];
    Array.prototype.forEach.call(host.querySelectorAll('input[data-axis]'), function (inp, i) {
      inp.value = Math.round(vals[i]);
      inp.nextElementSibling.textContent = Math.round(vals[i]) + '°';
    });
  }

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        pose: readPose(), view: S.view, light: S.light, body: S.body,
        fit: S.fit, animals: S.animals
      }));
    } catch (e) {}
  }

  function restore() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return false;
      var d = JSON.parse(raw);
      if (d.view) S.view = d.view;
      if (d.light) S.light = d.light;
      if (d.body) S.body = d.body;
      if (typeof d.fit === 'boolean') S.fit = d.fit;
      if (Array.isArray(d.animals)) {
        S.animals = d.animals.filter(function (a) { return a && ANIMALS[a.kind]; })
          .slice(0, ANIMAL_CAP).map(function (a) { return { kind: a.kind }; });
      }
      if (d.pose) {
        figure.position.y = d.pose.rootY || 0;
        KEYS.forEach(function (k) {
          if (d.pose[k]) setJoint(k, d.pose[k]);
        });
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  /* ---------------- 交互 ---------------- */

  var ray = new THREE.Raycaster();
  var ndc = new THREE.Vector2();
  var ptr = { down: false, mode: '', x: 0, y: 0, id: null };
  var dragged = false;

  function pick(ev) {
    var rect = canvas.getBoundingClientRect();
    ndc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    ray.setFromCamera(ndc, cam);
    var hits = ray.intersectObjects(hitMeshes, false);
    return hits.length ? hits[0].object.userData.joint : null;
  }

  function pushUndo() {
    undoStack.push(JSON.stringify(readPose()));
    if (undoStack.length > UNDO_MAX) undoStack.shift();
  }

  function rotateJoint(g, dx, dy) {
    var rect = canvas.getBoundingClientRect();
    var k = 2.6 / Math.max(240, Math.min(rect.width, rect.height));
    var dir = new THREE.Vector3();
    cam.getWorldDirection(dir);
    var right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0);
    var up = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
    var drag = new THREE.Vector3().addScaledVector(right, dx).addScaledVector(up, -dy);
    if (drag.lengthSq() < 0.0001) return;
    var axis = new THREE.Vector3().crossVectors(drag, dir).normalize();
    var angle = Math.min(0.32, drag.length() * k);
    var q = new THREE.Quaternion().setFromAxisAngle(axis, angle);
    g.quaternion.premultiply(q);
    markDirty();
  }

  function pickLamp(ev) {
    if (!lampGizmo.visible) return false;
    var rect = canvas.getBoundingClientRect();
    ndc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    ray.setFromCamera(ndc, cam);
    /* 手指点偏一点也不算落空，用一个大一圈的容差球当判定体 */
    return ray.intersectObject(lampGlow, false).length > 0 ||
      ray.intersectObject(lampBall, false).length > 0;
  }

  canvas.addEventListener('pointerdown', function (ev) {
    if (ptr.down) return;
    ptr.down = true;
    ptr.x = ev.clientX;
    ptr.y = ev.clientY;
    ptr.id = ev.pointerId;
    dragged = false;
    canvas.setPointerCapture(ev.pointerId);
    if (pickLamp(ev)) {
      ptr.mode = 'light';
      return;
    }
    var k = pick(ev);
    if (k) {
      ptr.mode = 'pose';
      select(k);
      pushUndo();
      stage.classList.add('is-posing');
    } else {
      ptr.mode = S.view.lock ? 'none' : 'orbit';
    }
  });

  canvas.addEventListener('pointermove', function (ev) {
    if (!ptr.down) return;
    var dx = ev.clientX - ptr.x;
    var dy = ev.clientY - ptr.y;
    if (!dragged && Math.abs(dx) + Math.abs(dy) < 2) return;
    dragged = true;
    ptr.x = ev.clientX;
    ptr.y = ev.clientY;

    if (ptr.mode === 'pose') {
      rotateJoint(joints[current].group, dx, dy);
    } else if (ptr.mode === 'light') {
      /* 抓住灯拖：横着拖绕一圈，竖着拖抬高或压低，等于方位 + 高度两根滑杆 */
      S.light.az = (S.light.az + dx * 0.55 + 360) % 360;
      S.light.el = Math.max(-10, Math.min(88, S.light.el - dy * 0.32));
      applyLight();
      syncLightInputs();
      save();
    } else if (ptr.mode === 'orbit') {
      S.view.az -= dx * 0.32;
      S.view.el = Math.max(-80, Math.min(86, S.view.el + dy * 0.28));
      applyView();
    }
  });

  function endPointer() {
    if (!ptr.down) return;
    ptr.down = false;
    stage.classList.remove('is-posing');
    if (ptr.mode === 'pose') {
      syncSliders();
      save();
    }
    ptr.mode = '';
  }

  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);

  canvas.addEventListener('wheel', function (ev) {
    ev.preventDefault();
    S.view.dist = Math.max(1.9, Math.min(7, S.view.dist + (ev.deltaY > 0 ? 0.16 : -0.16)));
    var distInp = host.querySelector('input[data-view="dist"]');
    distInp.value = S.view.dist.toFixed(2);
    distInp.nextElementSibling.textContent = S.view.dist.toFixed(1);
    applyView();
    save();
  }, { passive: false });

  canvas.addEventListener('dblclick', function (ev) {
    if (!pick(ev)) select('hips');
  });

  host.querySelector('.mm-joints').addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-joint]');
    if (b) select(b.getAttribute('data-joint'));
  });

  /* 换姿态、换辅助底座之后自动对齐一次：坐姿要落到凳面、站姿要落到地面，
   * 免得每次都得手动点「贴合底座」（点错也能再点一次纠正） */
  var autoTimer = 0;
  function autoAlign(delay) {
    clearTimeout(autoTimer);
    if (!S.fit) return;                     /* 关掉自动贴合就完全交给「贴合底座」按钮 */
    autoTimer = setTimeout(function tick() {
      /* 姿势还在动画里就等它停下：拿中间帧当依据会把身子"冻"在半跪的状态 */
      if (tween) { autoTimer = setTimeout(tick, 120); return; }
      if (baseTop() == null) return;
      alignPose(true);
    }, delay || 400);
  }

  poseBox.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-pose]');
    if (!b) return;
    pushUndo();
    var key = b.getAttribute('data-pose');
    applyPose(PRESETS[key], true);
    autoAlign(400);
    Array.prototype.forEach.call(poseBox.children, function (x) {
      x.classList.toggle('is-on', x === b);
    });
  });

  host.querySelector('.mm-bodies').addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-body]');
    if (!b) return;
    var key = b.getAttribute('data-body');
    if (key === S.body) return;
    pushUndo();
    Array.prototype.forEach.call(host.querySelectorAll('[data-body]'), function (x) {
      x.classList.toggle('is-on', x === b);
    });
    setBody(key);
    status(T.bodyDone);
  });

  host.querySelector('.mm-panel').addEventListener('click', function (ev) {
    var btn = ev.target.closest('[data-act]');
    if (btn) {
      var act = btn.getAttribute('data-act');
      if (act === 'mirror') {
        pushUndo();
        applyPose(mirrorPose(readPose()), true);
        status(T.mirrored);
      } else if (act === 'undo') {
        if (!undoStack.length) { status(T.noUndo); return; }
        applyPose(JSON.parse(undoStack.pop()), true);
        status(T.undoDone);
      } else if (act === 'zero') {
        pushUndo();
        applyPose({}, true);
        status(T.zeroDone);
      } else if (act === 'zeroOne') {
        pushUndo();
        setJoint(current, [0, 0, 0]);
        syncSliders();
        markDirty();
        save();
      } else if (act === 'save') {
        var was = joints[current].mat.emissiveIntensity;
        var wasLamp = lampGizmo.visible;
        joints[current].mat.emissiveIntensity = 0;
        lampGizmo.visible = false;     /* 参考图里不要灯把手 */
        renderOnce();
        var url = canvas.toDataURL('image/png');
        joints[current].mat.emissiveIntensity = was;
        lampGizmo.visible = wasLamp;
        markDirty();
        var a = document.createElement('a');
        a.href = url;
        a.download = 'figure.png';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        status(T.saved);
      } else if (act === 'full') {
        if (document.fullscreenElement) document.exitFullscreen();
        else if (stage.requestFullscreen) stage.requestFullscreen();
        else status(T.fullHint);
      } else if (act === 'fit') {
        fitBase();
      } else if (act === 'reset') {
        resetAll();
      } else if (act === 'clearAnimals') {
        clearAnimals();
      } else if (act === 'float') {
        setFloat(!floating);
      }
      return;
    }

    var sw = ev.target.closest('[data-bg]');
    if (sw) {
      S.light.bg = sw.getAttribute('data-bg');
      Array.prototype.forEach.call(host.querySelectorAll('[data-bg]'), function (x) {
        x.classList.toggle('is-on', x === sw);
      });
      applyLight();
      save();
    }
  });

  /* 地面开关（基本盘） */
  host.querySelectorAll('[data-ground]').forEach(function (b) {
    b.addEventListener('click', function () {
      S.light.ground = b.getAttribute('data-ground') === '1';
      Array.prototype.forEach.call(host.querySelectorAll('[data-ground]'), function (x) {
        x.classList.toggle('is-on', x === b);
      });
      applyProp();
    });
  });

  host.querySelector('.mm-props').addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-seat]');
    if (!b) return;
    S.light.seat = b.getAttribute('data-seat');
    Array.prototype.forEach.call(host.querySelectorAll('[data-seat]'), function (x) {
      x.classList.toggle('is-on', x === b);
    });
    applyProp();
    autoAlign(120);
  });

  /* 动物：按加入顺序占一个站位，围在人体两侧（站位错开，方便比比例） */
  animalBtnBox = host.querySelector('.mm-animal-list');
  host.querySelector('.mm-animals').addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-animal]');
    if (!b || b.disabled) return;
    addAnimal(b.getAttribute('data-animal'));
  });
  animalBtnBox.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-animal-rm]');
    if (!b) return;
    removeAnimal(parseInt(b.getAttribute('data-animal-rm'), 10));
  });

  /* 自动贴合开关：关掉之后换姿势、换底座都不再自动挪人，只能手动点「贴合底座」 */
  var fitBox = host.querySelector('input[data-mmfit]');
  if (fitBox) {
    fitBox.addEventListener('change', function () {
      S.fit = fitBox.checked;
      save();
      if (S.fit) autoAlign(120);
    });
  }

  host.querySelectorAll('input[data-axis]').forEach(function (inp) {
    inp.addEventListener('pointerdown', function () { pushUndo(); });
    inp.addEventListener('input', function () {
      var axis = parseInt(inp.getAttribute('data-axis'), 10);
      var g = joints[current].group;
      var v = parseFloat(inp.value) * DEG;
      if (axis === 0) g.rotation.x = v;
      if (axis === 1) g.rotation.y = v;
      if (axis === 2) g.rotation.z = v;
      inp.nextElementSibling.textContent = Math.round(parseFloat(inp.value)) + '°';
      markDirty();
      save();
    });
  });

  host.querySelectorAll('input[data-light]').forEach(function (inp) {
    inp.addEventListener('input', function () {
      var key = inp.getAttribute('data-light');
      if (inp.type === 'checkbox') S.light[key] = inp.checked;
      else {
        S.light[key] = parseFloat(inp.value);
        inp.nextElementSibling.textContent = (key === 'az' || key === 'el')
          ? Math.round(S.light[key]) + '°' : S.light[key].toFixed(2).replace(/\.?0+$/, '');
      }
      applyLight();
      save();
    });
  });

  var viewBtns = host.querySelectorAll('[data-view]');
  Array.prototype.forEach.call(viewBtns, function (el) {
    el.addEventListener('change', function () {
      if (el.getAttribute('data-view') === 'ortho') S.view.ortho = el.checked;
      if (el.getAttribute('data-view') === 'lock') {
        S.view.lock = el.checked;
        status(el.checked ? T.locked : T.unlocked);
      }
      applyView();
      save();
    });
    el.addEventListener('input', function () {
      if (el.getAttribute('data-view') === 'dist') {
        S.view.dist = parseFloat(el.value);
        el.nextElementSibling.textContent = S.view.dist.toFixed(1);
        applyView();
        save();
      }
    });
  });

  host.querySelector('.mm-views').addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-view]');
    if (!b) return;
    var v = b.getAttribute('data-view');
    var az = { front: 0, quarter: 38, side: 90, back: 180 }[v];
    S.view.az = az;
    S.view.el = 5;
    applyView();
    save();
    Array.prototype.forEach.call(host.querySelector('.mm-views').children, function (x) {
      x.classList.toggle('is-on', x === b);
    });
  });

  /* ---------------- 浮动工作区：页面虚化、工具钉在视口上 ----------------
   * 和站内画布用的是同一套做法：浮动时把 #mm 挪到 body 下，让 fixed 定位不受祖先容器影响；
   * 退出时插回原来的位置，导航、语言切换、页面滚动都原样恢复。
   * 快捷键 Alt+F 切换，Esc 退出；焦点在滑杆上也不拦截，只在没在输入框里时响应。
   */
  var floating = false;
  var homeParent = null;
  var homeNext = null;
  var floatBtns = host.querySelectorAll('[data-act="float"]');
  var pillBtn = host.querySelector('.mm-floatbtn');
  if (pillBtn) {
    pillBtn.setAttribute('aria-label', T.float);
    pillBtn.addEventListener('click', function (ev) { ev.stopPropagation(); setFloat(!floating); });
  }

  var veil = document.createElement('div');
  veil.className = 'mm-veil';
  veil.setAttribute('aria-hidden', 'true');
  veil.addEventListener('click', function () { setFloat(false); });
  document.body.appendChild(veil);

  function paintFloatBtns() {
    Array.prototype.forEach.call(floatBtns, function (b) {
      b.classList.toggle('is-on', floating);
      var isPill = b.classList.contains('mm-floatbtn');
      b.textContent = floating
        ? (isPill ? T.pillOff : T.floatOff)
        : (isPill ? T.pill : T.float);
    });
  }

  function setFloat(on) {
    on = !!on;
    if (on === floating) return;
    floating = on;

    if (on) {
      homeParent = host.parentNode;
      homeNext = host.nextSibling;
      document.body.appendChild(host);
      host.classList.remove('mm-narrow');
      host.classList.add('mm-float');
      veil.classList.add('is-on');
      document.documentElement.classList.add('mm-lock');
      status(T.floatOn);
    } else {
      host.classList.remove('mm-float');
      veil.classList.remove('is-on');
      document.documentElement.classList.remove('mm-lock');
      if (homeParent) homeParent.insertBefore(host, homeNext || null);
      status(T.floatOff);
    }
    paintFloatBtns();
    resize();
    /* 浮动前后画布尺寸变了，等一帧再算一次，避免刚展开时按旧尺寸渲染 */
    setTimeout(function () { resize(); markDirty(); }, 60);
  }

  /* 只刷新光这一栏的滑杆（拖灯把手时每帧都要跟上，不用整块面板对齐） */
  function syncLightInputs() {
    Array.prototype.forEach.call(host.querySelectorAll('input[data-light]'), function (inp) {
      if (inp.type === 'checkbox') return;
      var key = inp.getAttribute('data-light');
      if (key !== 'az' && key !== 'el') return;
      inp.value = S.light[key];
      inp.nextElementSibling.textContent = Math.round(S.light[key]) + '°';
    });
  }

  /* 从本地存的光/视角恢复之后，把面板上的控件也对齐 */
  function syncControls() {
    var L = S.light;
    Array.prototype.forEach.call(host.querySelectorAll('input[data-light]'), function (inp) {
      var key = inp.getAttribute('data-light');
      if (inp.type === 'checkbox') {
        inp.checked = !!L[key];
        return;
      }
      if (L[key] == null) return;
      inp.value = L[key];
      inp.nextElementSibling.textContent = (key === 'az' || key === 'el')
        ? Math.round(L[key]) + '°'
        : (Math.round(L[key] * 100) / 100).toString();
    });
    Array.prototype.forEach.call(host.querySelectorAll('[data-bg]'), function (x) {
      x.classList.toggle('is-on', x.getAttribute('data-bg') === L.bg);
    });
    Array.prototype.forEach.call(host.querySelectorAll('[data-ground]'), function (x) {
      x.classList.toggle('is-on', (x.getAttribute('data-ground') === '1') === !!L.ground);
    });
    Array.prototype.forEach.call(host.querySelectorAll('[data-seat]'), function (x) {
      x.classList.toggle('is-on', x.getAttribute('data-seat') === (L.seat || 'none'));
    });
    Array.prototype.forEach.call(host.querySelectorAll('[data-body]'), function (x) {
      x.classList.toggle('is-on', x.getAttribute('data-body') === (S.body || 'adult'));
    });
    var distInp = host.querySelector('input[data-view="dist"]');
    distInp.value = S.view.dist;
    distInp.nextElementSibling.textContent = S.view.dist.toFixed(1);
    var fb = host.querySelector('input[data-mmfit]');
    if (fb) fb.checked = S.fit !== false;
    var orthoBox = host.querySelector('input[data-view="ortho"]');
    if (orthoBox) orthoBox.checked = !!S.view.ortho;
    var lockBox = host.querySelector('input[data-view="lock"]');
    if (lockBox) lockBox.checked = !!S.view.lock;
  }

  document.addEventListener('keydown', function (ev) {
    var key = (ev.key || '').toLowerCase();

    /* 浮起 / 退出：任何焦点下都响应，Esc 只在自己浮着的时候接管 */
    if (ev.altKey && key === 'f') {
      ev.preventDefault();
      setFloat(!floating);
      return;
    }
    if (key === 'escape' && floating) {
      ev.preventDefault();
      setFloat(false);
      return;
    }

    if (ev.key === 'Escape' && ptr.mode === 'pose') {
      endPointer();
      hintEl.textContent = T.hintOrbit;
    }
    if ((ev.ctrlKey || ev.metaKey) && (ev.key === 'z' || ev.key === 'Z')) {
      if (!undoStack.length) return;
      ev.preventDefault();
      applyPose(JSON.parse(undoStack.pop()), true);
      status(T.undoDone);
    }
  });

  stage.addEventListener('fullscreenchange', resize);
  if (window.ResizeObserver) {
    new ResizeObserver(resize).observe(stage);
  } else {
    window.addEventListener('resize', resize);
  }

  /* ---------------- 启动 ---------------- */

  var had = restore();
  /* 老版本存的数据没有这几个字段，补默认值 */
  if (S.light.expo == null) S.light.expo = 1;
  if (S.light.soft == null) S.light.soft = 2.5;
  /* 旧版只有一档「底座」，这里迁移成"地面 + 辅助件"两层：旧的凳/椅等改成地面开着再叠辅助件 */
  if (S.light.seat == null) {
    var oldProp = S.light.prop;
    if (oldProp === 'none') { S.light.ground = false; S.light.seat = 'none'; }
    else if (!oldProp || oldProp === 'floor') { S.light.ground = true; S.light.seat = 'none'; }
    else { S.light.ground = true; S.light.seat = SEATS.indexOf(oldProp) >= 0 ? oldProp : 'none'; }
    delete S.light.prop;
  }
  if (typeof S.light.ground !== 'boolean') S.light.ground = true;
  if (SEATS.indexOf(S.light.seat) < 0) S.light.seat = 'none';
  if (S.light.gizmo == null) S.light.gizmo = true;
  if (!bgOf(S.light.bg)) S.light.bg = 'cream';
  if (!S.body) S.body = 'adult';
  if (S.fit == null) S.fit = true;
  if (!Array.isArray(S.animals)) S.animals = [];
  /* 存的是别的体型，就按那个体型重建骨架，再把手上的姿态贴回去 */
  if (BODIES[S.body] && S.body !== 'adult') setBody(S.body);
  syncControls();
  paintFloatBtns();
  buildProp(S.light.ground, S.light.seat);
  applyAnimals();
  badge.textContent = S.view.ortho ? T.ortho : '';
  applyLight();
  resize();
  select('hips', true);
  hintEl.textContent = T.hintOrbit;
  if (!had) applyPose(PRESETS.stand, false);
  applyView();
  renderOnce();
  requestAnimationFrame(loop);
})();
