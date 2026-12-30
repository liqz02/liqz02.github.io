/* 标签页词云
 *
 * 主题自带的 /tags/ 是一列「名字 + 数字」的普通清单，翻起来像目录。
 * 这里把同一份标签数据重新排成词云：字号按该标签下的文章数走，
 * 桌面端用螺旋布局散开（互不重叠），窄屏自动退回「大小不一的标签流」。
 *
 * 只做展示层的重排：链接、计数、rel/tag 全部沿用主题原有输出，
 * 不新增页面、不改动标签数据本身；没有 JS 时就是一组按大小排开的标签，
 * 仍然可点、可爬。
 */
'use strict';

var fs = require('fs');
var pathUtil = require('path');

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
    return Math.round((15 + 34 * Math.sqrt(r)) * 2) / 2;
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
    '<p class="wc-hint">' + hint + '</p>' +
    '<div class="wc" data-wc>' + out + '</div>' +
    '</div>';
}

var CSS = [
  '<style id="wc-css">',
  '.wc-page .wc-hint{margin:2px 0 14px;font-size:13px;line-height:1.7;opacity:.62}',
  '.wc{position:relative;display:flex;flex-wrap:wrap;align-items:baseline;justify-content:center;',
  'gap:10px 18px;padding:6px 2px 10px;min-height:220px}',
  '.wc-tag{display:inline-block;text-decoration:none;border:0;line-height:1.15;',
  'font-size:var(--fs,18px);white-space:nowrap;border-radius:8px;',
  'transition:color .2s,opacity .2s,background-color .2s}',
  '.wc-tag .wc-name{display:inline-block;transition:transform .22s}',
  '.wc-n{font-size:.44em;font-weight:500;opacity:.42;margin-left:.15em;vertical-align:super;',
  'font-feature-settings:"tnum"}',
  /* 四档权重：最重的词用近黑的墨色压住版面，计数用主题色点一下，
     其余按深浅灰排开 —— 不靠彩色块抢眼睛，读起来像印刷品的字号层级 */
  '.wc-t1{color:#111;font-weight:800;letter-spacing:-.01em}',
  '.wc-t2{color:#2f2f2f;font-weight:700}',
  '.wc-t3{color:var(--color-text,#444);font-weight:600;opacity:.84}',
  '.wc-t4{color:var(--color-text,#444);font-weight:500;opacity:.64}',
  '.wc-t1 .wc-n,.wc-t2 .wc-n{color:var(--theme,#3dd9b6);opacity:.85}',
  '.wc-tag:hover,.wc-tag:focus-visible{opacity:1;outline:none}',
  '.wc-tag:hover .wc-name,.wc-tag:focus-visible .wc-name{transform:translateY(-2px)}',
  '.wc-tag:hover{background:rgba(127,127,127,.09)}',
  /* 螺旋布局生效后：绝对定位 + 位移动画 */
  '.wc.is-packed{display:block;width:100%;align-self:stretch;padding:0;min-height:0}',
  '.wc.is-packed .wc-tag{position:absolute;left:0;top:0;margin:0;padding:0 6px;',
  'opacity:0;transition:transform .3s ease,opacity .5s ease,color .2s,background-color .2s}',
  '.wc.is-packed.is-ready .wc-tag{opacity:1}',
  '.wc.is-packed.is-ready .wc-t4{opacity:.66}',
  '.wc.is-packed.is-ready .wc-t3{opacity:.82}',
  'html[color-scheme="dark"] .wc-tag:hover{background:rgba(255,255,255,.10)}',
  'html[color-scheme="dark"] .wc-t1{color:#f2f2f2}',
  'html[color-scheme="dark"] .wc-t2{color:#e6e6e6}',
  'html[color-scheme="dark"] .wc-t3,html[color-scheme="dark"] .wc-t4{color:var(--color-text,#d8d8d8)}',
  '@media (max-width:640px){.wc{gap:8px 14px;min-height:0}}',
  '@media (max-width:640px){.wc-tag{font-size:max(13px, calc(var(--fs,18px) * .62))}}',
  '@media (prefers-reduced-motion:reduce){.wc-tag{transition:none!important}}',
  '</style>'
].join('');

var JS = [
  '<script id="wc-js">',
  '(function(){',
  '  if(window.__wcBoot) return; window.__wcBoot = 1;',
  '  var PAD = 6;', // 词与词之间留的呼吸位
  '  function fit(wrap){',
  '    var tags = [].slice.call(wrap.querySelectorAll(".wc-tag"));',
  '    if(!tags.length) return;',
  '    var W = wrap.clientWidth;',
  '    if(!W) return;',
  '    if(W < 560){ wrap.classList.remove("is-packed","is-ready"); wrap.style.height = "";',
  '      tags.forEach(function(t){ t.style.transform = ""; t.style.transitionDelay = ""; }); return; }',
  '    wrap.classList.add("is-packed"); wrap.classList.remove("is-ready");',
  '    tags.forEach(function(t){ t.style.transform = "translate(0,0)"; });',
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
  '        var jit = (Math.abs(Math.sin(gx * 0.0173 + gy * 0.0311)) * 0.9 + 0.1) * 0.16;',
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
  '      it.el.style.transform = "translate(" + Math.round(it.x + dx) + "px," + Math.round(it.y + dy) + "px)";',
  '      it.el.style.transitionDelay = Math.min(i * 12, 380) + "ms";',
  '    });',
  '    wrap.style.height = Math.round(maxY - minY + 8) + "px";',
  '    requestAnimationFrame(function(){ requestAnimationFrame(function(){ wrap.classList.add("is-ready"); }); });',
  '  }',
  '  var timer;',
  '  function boot(){',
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
  /* 这段脚本跟着每一页走：别的页面没有词云就什么都不做，
     但要先把 pjax 钩子挂上 —— pjax 换页不会重新执行内联脚本，
     只有从首页点进标签页也能排好，才不至于退化成普通清单。 */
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
      if (replaced !== out) out = replaced.replace(/<\/head>/i, CSS + '</head>');
    }
  }

  // 布局脚本注入到每一页：只有它会挂 pjax 钩子，pjax 换页不会重跑内联脚本
  if (out.indexOf('__wcBoot') === -1) out = out.replace(/<\/body>/i, JS + '</body>');
  return out;
}, 95);
