/* 列表页的独立 meta description
 *
 * 主题对标签页、归档页不写独立描述，全站几十个列表页共用同一句站点描述，
 * 搜索结果里会出现大量重复。这里在渲染后按页面标题生成各自的描述：
 *   标签页  → 「素描」标签下的全部文章…
 *   归档页  → 2026 年 12 月的文章归档…
 * 只处理列表页，文章页的描述由 scripts/meta-clean.js 从正文截取，不动。
 *
 * 优先级 102：排在主题的过滤器（99）和 meta-clean（100/101）之后。
 */
'use strict';

function localize(zh, en) {
  return /^zh/i.test(String(hexo.config.language || '')) ? zh : en;
}

function replaceDescriptions(str, text) {
  var escaped = text.replace(/"/g, '&quot;');
  var hit = false;
  str = str.replace(/(<meta name="description" content=")[^"]*(")/i, function (m, a, b) {
    hit = true;
    return a + escaped + b;
  });
  str = str.replace(/(<meta property="og:description" content=")[^"]*(")/i, function (m, a, b) {
    return a + escaped + b;
  });
  str = str.replace(/(<meta name="twitter:description" content=")[^"]*(")/i, function (m, a, b) {
    return a + escaped + b;
  });
  return hit ? str : str;
}

hexo.extend.filter.register('after_render:html', function (str, data) {
  var path = String((data && data.path) || '');
  if (!/\.html$/i.test(path)) return str;

  var titleMatch = /<title>([^<]*)<\/title>/i.exec(str);
  var title = titleMatch ? titleMatch[1] : '';
  // 标题里的 / 等字符被转义过，取出来先用原文
  title = title.replace(/&#x2F;|&#47;/gi, '/').replace(/&amp;/g, '&');

  // 标签汇总页（/tags/）：主题只留了占位符 "tags"
  if (/^tags\/(page\/\d+\/)?index\.html$/i.test(path)) {
    return replaceDescriptions(
      str,
      localize(
        '全部标签一览：素描、水墨、油画、手工与电脑创作，按主题找文章最快的一条路，作者 liqz02。',
        'Every tag on the site — sketching, ink, oil, craft and digital work. The quickest way to find posts by subject, by liqz02.'
      )
    );
  }

  // 标签页：Tag: X - 站名 / 标签：X - 站名
  var tag = /^(?:Tag|标签)：?\s*[:：]?\s*(.+?)\s+-\s+/.exec(title);
  if (tag && /(^|\/)tags\//i.test(path)) {
    var name = tag[1];
    return replaceDescriptions(
      str,
      localize(
        '「' + name + '」标签下的全部文章：素描与绘画教学记录，作者 liqz02。',
        'All articles tagged “' + name + '” — sketching and drawing lessons by liqz02.'
      )
    );
  }

  // 归档页：Archive: 2026/12 - 站名 / 归档：2026/12 - 站名
  var arch = /^(?:Archive|归档)：?\s*[:：]?\s*(.*?)\s+-\s+/.exec(title);
  if (arch && /(^|\/)archives\//i.test(path)) {
    var span = arch[1].trim();
    if (span) {
      return replaceDescriptions(
        str,
        localize(
          span + ' 的文章归档：素描与绘画教学记录，按时间排列，作者 liqz02。',
          'Post archive for ' + span + ' — sketching and drawing lessons in chronological order by liqz02.'
        )
      );
    }
    return replaceDescriptions(
      str,
      localize(
        '全部文章归档：从第一课线条到最新一篇，按时间排列。',
        'Full post archive, from the first lesson on lines to the latest — in chronological order.'
      )
    );
  }

  return str;
}, 102);