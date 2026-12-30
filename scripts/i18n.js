'use strict';

/**
 * 双语站点：切换入口 + hreflang
 *
 * 语言隔离靠构建配置实现，不在这里做：
 *   英文站（默认，根 /）  _config.yml     忽略 _posts/zh/**
 *   中文站（子路径 /zh/）  _config.zh.yml  忽略 _posts/en/**，输出到 public_zh
 *
 * 本脚本只负责给每个渲染出的 HTML 注入右下角的 EN / 中文 切换胶囊，
 * 并补上 hreflang 互链和 canonical。
 */

var PILL_CLASS = 'hexo-lang-switch';

function isZh(lang) {
  return /^zh/i.test(String(lang || ''));
}

/* ---------- 标签页的语言互跳 ----------
 * 标签名本身是要翻译的（Sketching / 素描），slug 也随之不同，
 * 所以 /tags/Portrait/ 不能简单加 /zh 前缀，否则 404。
 * 这里按「中英文章成对、标签顺序一致」推导出标签 slug 对照表，
 * 让标签页切换到对方语言的同一个标签；找不到对照时退回标签索引页。
 */
var fs = require('fs');
var pathUtil = require('path');
var slugize = require('hexo-util').slugize;

var tagMapCache = null;

var yaml = require('js-yaml');

function readTagsFromFile(file) {
  var text;
  try {
    text = fs.readFileSync(file, 'utf8');
  } catch (e) {
    return [];
  }
  var fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  if (!fm) return [];

  // 优先用 YAML 解析（兼容 tags: [a, b] 这种行内写法）
  try {
    var meta = yaml.load(fm[1]);
    if (meta && meta.tags) {
      return (Array.isArray(meta.tags) ? meta.tags : [meta.tags]).map(function (t) {
        return String(t);
      });
    }
    return [];
  } catch (e) {
    // 解析失败时退回逐行读取
  }

  var tags = [];
  var collecting = false;
  fm[1].split(/\r?\n/).forEach(function (line) {
    if (/^tags:\s*$/.test(line)) {
      collecting = true;
      return;
    }
    if (collecting) {
      var m = /^\s+-\s*(.+?)\s*$/.exec(line);
      if (m) {
        tags.push(m[1].replace(/^["']|["']$/g, ''));
      } else if (/^[A-Za-z_]+:/.test(line)) {
        collecting = false;
      }
    }
  });
  return tags;
}

function buildTagMap() {
  if (tagMapCache) return tagMapCache;

  var map = { en2zh: {}, zh2en: {} };
  var dirEn = pathUtil.join(hexo.source_dir, '_posts', 'en');
  var dirZh = pathUtil.join(hexo.source_dir, '_posts', 'zh');
  var files = [];

  try {
    files = fs.readdirSync(dirEn).filter(function (f) { return /\.md$/i.test(f); });
  } catch (e) {
    files = [];
  }

  // 先按「同位置即同一标签」统计票数，再取票数最高的译法
  // （个别文章同一个英文标签译成了不同的中文，硬判 null 会让整组标签失去对照，
  //  比如 素描 既被当作 Sketching 又被当作 Drawing Basics，投票取多数更稳）
  var votes = { en: {}, zh: {} };

  files.forEach(function (f) {
    var zhFile = pathUtil.join(dirZh, f);
    if (!fs.existsSync(zhFile)) return;

    var enTags = readTagsFromFile(pathUtil.join(dirEn, f));
    var zhTags = readTagsFromFile(zhFile);
    if (!enTags.length || enTags.length !== zhTags.length) return;

    for (var i = 0; i < enTags.length; i++) {
      var enSlug = slugize(enTags[i], { transform: hexo.config.filename_case });
      var zhSlug = slugize(zhTags[i], { transform: hexo.config.filename_case });
      votes.en[enSlug] = votes.en[enSlug] || {};
      votes.en[enSlug][zhSlug] = (votes.en[enSlug][zhSlug] || 0) + 1;
      votes.zh[zhSlug] = votes.zh[zhSlug] || {};
      votes.zh[zhSlug][enSlug] = (votes.zh[zhSlug][enSlug] || 0) + 1;
    }
  });

  function pick(table) {
    var out = {};
    Object.keys(table).forEach(function (key) {
      var best = null;
      var bestN = 0;
      Object.keys(table[key]).forEach(function (other) {
        var n = table[key][other];
        if (n > bestN) {
          bestN = n;
          best = other;
        }
      });
      out[key] = best;
    });
    return out;
  }

  map.en2zh = pick(votes.en);
  map.zh2en = pick(votes.zh);

  tagMapCache = map;
  return map;
}

// 每个标签在各语言下的文章数（用于判断对方语言那个标签有没有第 N 页）
function countTagsIn(dir) {
  var counts = {};
  var list = [];
  try {
    list = fs.readdirSync(dir).filter(function (f) { return /\.md$/i.test(f); });
  } catch (e) {
    return counts;
  }
  list.forEach(function (f) {
    readTagsFromFile(pathUtil.join(dir, f)).forEach(function (t) {
      var s = slugize(t, { transform: hexo.config.filename_case });
      counts[s] = (counts[s] || 0) + 1;
    });
  });
  return counts;
}

// 返回标签页对应的另一种语言的路径（如 'tags/Life-Drawing/page/2/'），无对照则返回标签索引
function tagSuffixFor(path, zhBuild) {
  var m = /^tags\/(.+?)\/(?:page\/(\d+)\/)?index\.html$/.exec(path);
  if (!m) return null;

  var slug = m[1];
  var pageNo = m[2] ? Number(m[2]) : 1;
  var map = buildTagMap();
  var pair = zhBuild ? map.zh2en[slug] : map.en2zh[slug];
  if (!pair) return 'tags/';

  // 对方语言的同一个标签如果分页没那么长，就退回它的第一页，避免切过去 404
  var perPage = Number(hexo.config.per_page) || 10;
  if (!map.countEnAll) {
    map.countEnAll = countTagsIn(pathUtil.join(hexo.source_dir, '_posts', 'en'));
    map.countZhAll = countTagsIn(pathUtil.join(hexo.source_dir, '_posts', 'zh'));
  }
  var count = zhBuild ? (map.countEnAll[pair] || 0) : (map.countZhAll[pair] || 0);
  var pages = Math.max(1, Math.ceil(count / perPage));
  var keepPage = pageNo > 1 && pageNo <= pages;
  // 返回未编码的 slug，交给下面统一编码，避免 % 被二次转义
  return 'tags/' + pair + '/' + (keepPage ? 'page/' + pageNo + '/' : '');
}

hexo.extend.filter.register('after_render:html', function (str, data) {
  var path = (data && data.path) || '';
  if (!/\.html$/i.test(path)) return str;

  var zhBuild = isZh(hexo.config.language);
  var siteUrl = String(hexo.config.url || '').replace(/\/+$/, '');
  var enUrl = zhBuild ? siteUrl.replace(/\/zh$/i, '') : siteUrl;
  var zhUrl = enUrl + '/zh';

  // index.html -> ''，archives/index.html -> 'archives/'
  var rel = path.replace(/index\.html$/i, '');
  if (/\.html$/i.test(rel)) rel = ''; // 404 之类的独立页，退回首页
  var suffix = rel ? (rel.slice(-1) === '/' ? rel : rel + '/') : '';

  // 标签页：两边 slug 不同，按对照表跳到对方语言的同一个标签
  var tagSuffix = tagSuffixFor(path, zhBuild);
  var enSuffix = suffix;
  var zhSuffix = suffix;
  if (tagSuffix !== null) {
    if (zhBuild) {
      enSuffix = tagSuffix;
      zhSuffix = suffix;
    } else {
      zhSuffix = tagSuffix;
      enSuffix = suffix;
    }
  }

  // 站内切换一律用相对路径：换域名（github.io → 自定义域名）时不会指错地方
  // 中文标签 slug 含非 ASCII 字符，统一做一次百分号编码，href / canonical / hreflang 都合法
  var enPath = encodeURI(enSuffix);
  var zhPath = encodeURI(zhSuffix);
  var enTarget = '/' + enPath;
  var zhTarget = '/zh/' + zhPath;
  var enAbs = enUrl + '/' + enPath;
  var zhAbs = zhUrl + '/' + zhPath;

  var pill =
    '<div class="' +
    PILL_CLASS +
    '" role="group" aria-label="Language">' +
    '<a href="' +
    enTarget +
    '" hreflang="en" lang="en"' +
    (zhBuild ? '' : ' class="is-active" aria-current="true"') +
    '>EN</a>' +
    '<a href="' +
    zhTarget +
    '" hreflang="zh-CN" lang="zh-CN"' +
    (zhBuild ? ' class="is-active" aria-current="true"' : '') +
    '>中文</a>' +
    '</div>' +
    '<style>' +
    '.' +
    PILL_CLASS +
    '{position:fixed;right:14px;bottom:14px;z-index:9999;display:flex;align-items:center;gap:2px;' +
    'padding:3px;border-radius:999px;background:rgba(20,20,24,.78);border:1px solid rgba(255,255,255,.16);' +
    'box-shadow:0 6px 20px rgba(0,0,0,.25);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);' +
    'font:500 12px/1 -apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif}' +
    '.' +
    PILL_CLASS +
    ' a{padding:6px 11px;border-radius:999px;color:rgba(255,255,255,.72);text-decoration:none;' +
    'transition:background .18s,color .18s}' +
    '.' +
    PILL_CLASS +
    ' a:hover{color:#fff;background:rgba(255,255,255,.14)}' +
    '.' +
    PILL_CLASS +
    ' a.is-active{background:#fff;color:#111}' +
    '@media(max-width:480px){.' +
    PILL_CLASS +
    '{right:10px;bottom:10px}}' +
    '</style>';

  var out = str.replace(/<html([^>]*?)\slang="[^"]*"/i, '<html$1 lang="' + (zhBuild ? 'zh-CN' : 'en') + '"');

  var head =
    '<link rel="alternate" hreflang="en" href="' + enAbs + '">' +
    '<link rel="alternate" hreflang="zh-CN" href="' + zhAbs + '">' +
    '<link rel="alternate" hreflang="x-default" href="' + enAbs + '">';
  // canonical 由主题的 autoCanonical 输出（下方覆盖实现，负责百分号编码），这里不再重复注入
  out = /<\/head>/i.test(out) ? out.replace(/<\/head>/i, head + '</head>') : out;

  // canonical / og:url 里的中文标签 slug 统一转成百分号编码
  out = out.replace(/(<link rel="canonical" href=")([^"]*)(")/gi, function (m, a, u, b) {
    return a + encodeNonAscii(u) + b;
  });
  out = out.replace(/(<meta property="og:url" content=")([^"]*)(")/gi, function (m, a, u, b) {
    return a + encodeNonAscii(u).replace(/index\.html$/i, '') + b;
  });

  // 404 是任意错误路径的兜底页，主题的 canonical 会指向不存在的 /404，直接去掉
  if (/(^|\/)404\.html$/i.test(path)) {
    out = out.replace(/<link rel="canonical"[^>]*>\s*/i, '');
  }

  return /<\/body>/i.test(out) ? out.replace(/<\/body>/i, pill + '</body>') : out + pill;
});

/* 收尾：canonical 由主题的 autoCanonical 输出，中文标签页路径含非 ASCII 字符，
 * 原实现直接把中文拼进 href。这里把 href 里的非 ASCII 字符编码成 %XX，
 * 既不改动 canonical 的唯一性，也不依赖 helper 的注册顺序。
 */
function encodeNonAscii(s) {
  return s.replace(/[^\x00-\x7F]/g, function (ch) {
    return encodeURIComponent(ch);
  });
}
