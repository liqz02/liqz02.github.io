/* 标题收尾：404 与分页页
 *
 * 1) 404 页的 <title> 原来与首页完全相同（都是站名），搜索结果里无法区分；
 *    这里改成「页面不存在 - 站名」/「Page Not Found - 站名」。
 * 2) 分页页（/page/2/、/tags/素描/page/3/、/archives/2026/page/2/ …）的标题
 *    与第一页一模一样，几十个页面共用一条 title；这里补上页码。
 *
 * 优先级 104：排在 meta-clean（100/101）、seo-descriptions（102）、
 * schema-url-fix（30）之后，此时 <title> 已是最终文案。
 */
'use strict';

function localize(zh, en) {
  return /^zh/i.test(String(hexo.config.language || '')) ? zh : en;
}

function setTitles(str, newTitle) {
  var esc = newTitle.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  str = str.replace(/(<title>)[^<]*(<\/title>)/i, function (m, a, b) {
    return a + esc + b;
  });
  str = str.replace(/(<meta property="og:title" content=")[^"]*(")/i, function (m, a, b) {
    return a + esc + b;
  });
  str = str.replace(/(<meta name="twitter:title" content=")[^"]*(")/i, function (m, a, b) {
    return a + esc + b;
  });
  return str;
}

hexo.extend.filter.register('after_render:html', function (str, data) {
  var path = String((data && data.path) || '');
  if (!/\.html$/i.test(path)) return str;

  var m = /<title>([^<]*)<\/title>/i.exec(str);
  if (!m) return str;
  var title = m[1].replace(/&#x2F;|&#47;/gi, '/').replace(/&amp;/g, '&').trim();

  // 404
  if (/(^|\/)404\.html$/i.test(path)) {
    return setTitles(str, localize('页面不存在 - ' + title, 'Page Not Found - ' + title));
  }

  // 分页页：.../page/N/index.html
  var pg = /\/(?:page|分页)\/(\d+)\/index\.html$/i.exec('/' + path.replace(/^\//, ''));
  if (pg) {
    var n = pg[1];
    if (/page\/1\//.test(path)) return str;
    return setTitles(str, title + localize(' · 第 ' + n + ' 页', ' · Page ' + n));
  }

  return str;
}, 104);
