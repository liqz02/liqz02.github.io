'use strict';

/**
 * SEO 产物：sitemap.xml / robots.txt / 文章作者 meta
 *
 * 双语站是两次独立构建：英文站输出到根 /，中文站输出到 /zh/。
 * 因此 sitemap 与 robots.txt 只在根站构建时生成一份，
 * 其中同时列出 / 与 /zh/ 的地址，并用 hreflang 标注语言版本，
 * 避免两次构建互相覆盖、也避免搜索引擎把两种语言当成重复内容。
 */

var fs = require('fs');
var pathFn = require('path');

var AUTHOR = 'liqz02';

function isRootBuild() {
  return String(hexo.config.root || '/') === '/';
}

function baseUrl() {
  return String(hexo.config.url || '').replace(/\/+$/, '');
}

function iso(date) {
  if (!date) return '';
  var t = new Date(date);
  return isNaN(t.getTime()) ? '' : t.toISOString();
}

function toUrl(base, rel) {
  var clean = String(rel || '').replace(/index\.html$/i, '');
  return encodeURI(base + '/' + clean);
}

hexo.extend.generator.register('seo_sitemap', function (locals) {
  if (!isRootBuild()) return [];
  var base = baseUrl();
  if (!/^https?:\/\//.test(base)) return [];

  var zhPostsDir = pathFn.join(hexo.source_dir, '_posts', 'zh');
  function hasZhTwin(post) {
    try {
      var name = pathFn.basename(post.source || '');
      return !!name && fs.existsSync(pathFn.join(zhPostsDir, name));
    } catch (e) {
      return false;
    }
  }

  var items = [];

  var latest = locals.posts.sort('-date').first();
  var latestIso = latest ? iso(latest.updated || latest.date) : '';
  items.push({ rel: '', lastmod: latestIso, zh: true });

  // 归档 / 标签 / 分类的索引页由生成器产出，不在 locals.pages 里
  var archiveDir = hexo.config.archive_dir || 'archives';
  var tagDir = hexo.config.tag_dir || 'tags';
  var categoryDir = hexo.config.category_dir || 'categories';

  items.push({ rel: archiveDir + '/', lastmod: latestIso, zh: true });
  if (locals.tags && locals.tags.length) {
    items.push({ rel: tagDir + '/', lastmod: latestIso, zh: true });
    locals.tags.each(function (tag) {
      items.push({ rel: tag.path || (tagDir + '/' + tag.slug + '/'), lastmod: '', zh: true });
    });
  }
  if (locals.categories && locals.categories.length) {
    items.push({ rel: categoryDir + '/', lastmod: latestIso, zh: true });
    locals.categories.each(function (cat) {
      items.push({ rel: cat.path || (categoryDir + '/' + cat.slug + '/'), lastmod: '', zh: true });
    });
  }

  locals.pages.forEach(function (page) {
    if (/^404/i.test(String(page.path || ''))) return;
    items.push({ rel: page.path, lastmod: iso(page.updated || page.date), zh: true });
  });

  locals.posts.sort('-date').forEach(function (post) {
    items.push({
      rel: post.path,
      lastmod: iso(post.updated || post.date),
      zh: hasZhTwin(post)
    });
  });

  var out = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'
  ];

  items.forEach(function (item) {
    var en = toUrl(base, item.rel);
    var zh = item.zh ? toUrl(base + '/zh', item.rel) : '';
    var locs = zh ? [en, zh] : [en];

    locs.forEach(function (loc) {
      out.push('  <url>');
      out.push('    <loc>' + loc + '</loc>');
      if (item.lastmod) out.push('    <lastmod>' + item.lastmod + '</lastmod>');
      out.push('    <xhtml:link rel="alternate" hreflang="x-default" href="' + en + '"/>');
      out.push('    <xhtml:link rel="alternate" hreflang="en" href="' + en + '"/>');
      if (zh) out.push('    <xhtml:link rel="alternate" hreflang="zh-CN" href="' + zh + '"/>');
      out.push('  </url>');
    });
  });

  out.push('</urlset>');
  out.push('');

  return [{ path: 'sitemap.xml', data: out.join('\n') }];
});

hexo.extend.generator.register('seo_robots', function () {
  if (!isRootBuild()) return [];
  var base = baseUrl();
  if (!/^https?:\/\//.test(base)) return [];

  var lines = [
    'User-agent: *',
    'Allow: /',
    '',
    '# 站点地图（同时收录中英文页面）',
    'Sitemap: ' + base + '/sitemap.xml',
    ''
  ];

  return [{ path: 'robots.txt', data: lines.join('\n') }];
});

// 给文章页补 <meta name="author">，便于搜索与阅读器识别作者
// 注意：injector 的内容在注册时即求值，因此按页面类型注册静态片段，而不是写回调
hexo.extend.injector.register(
  'head_end',
  '<meta name="author" content="' + String(hexo.config.author || AUTHOR).replace(/"/g, '&quot;') + '">',
  'post'
);