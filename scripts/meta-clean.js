/* 修正 <head> 里两处元信息瑕疵
 *
 * 1) keywords：主题把 config.keywords（本项目留空，即 null）直接拼在标签后面，
 *    于是首页净出来是 content=", 素描,构图,人物,null"。这里做一次清洗：按逗号拆分、
 *    去空项、去 null、去重，再拼回去；全空则整条标签删掉。
 * 2) description：主题输出的是 <meta desc name="description" ...>，多了一个裸属性 desc，
 *    属于非法标签，搜索引擎读不到描述。这里改成标准写法。
 *
 * 优先级 100：在主题自身的 after_render 过滤器（99）之后执行。
 */
'use strict';

function cleanKeywords(csv) {
  var seen = {};
  return String(csv || '')
    .split(',')
    .map(function (s) { return s.trim(); })
    .filter(function (s) {
      if (!s || s === 'null' || s === 'undefined') return false;
      if (seen[s]) return false;
      seen[s] = true;
      return true;
    });
}

hexo.extend.filter.register('after_render:html', function (str) {
  // 1) keywords
  str = str.replace(/<meta name="keywords" content="([^"]*)">/g, function (m, content) {
    var list = cleanKeywords(content);
    if (!list.length) return '';
    return '<meta name="keywords" content="' + list.join(',') + '">';
  });

  // 2) description 标签的非法属性
  str = str.replace(/<meta desc name="description"/g, '<meta name="description"');

  // 清掉因删除空 keywords 留下的空白行
  str = str.replace(/\n[ \t]*\n(?=[ \t]*<meta )/g, '\n');

  return str;
}, 100);

/* 3) 文章页描述：主题只在 front-matter 写了 description 或正文有 <!-- more --> 时才用正文，
 *    本项目两者都没有，于是所有文章共用站点描述。这里在渲染后自动截取正文开头一句，
 *    并去掉主题自动追加的 " - 作者 - 站名" 尾巴，让搜索结果里显示的是文章内容而不是站名。
 */
hexo.extend.filter.register('after_post_render', function (data) {
  if (!data.description) {
    var text = String(data.content || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      // 标签替换成空格后，中文标点两侧会多出空格，先收干净
      .replace(/\s+([，。、：；！？）】」”’])/g, '$1')
      .replace(/([（【「“‘])\s+/g, '$1')
      .replace(/([\u4e00-\u9fa5])\s+(?=[\u4e00-\u9fa5])/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();

    if (text) {
      var limit = 150;
      var cut = text.slice(0, limit);
      // 优先在句末收尾，其次在词边界收尾，避免截出半个词
      var sentence = cut.match(/^[\s\S]*[。！？.!?]/);
      if (sentence && sentence[0].length >= 40) {
        cut = sentence[0];
      } else if (text.length > limit) {
        var space = cut.lastIndexOf(' ');
        if (space > limit * 0.6) cut = cut.slice(0, space) + '…';
      }
      data.description = cut.trim();
    }
  }
  return data;
});

hexo.extend.filter.register('after_render:html', function (str) {
  str = str.replace(/(<meta name="description" content="[^"]*?) - [^"]*?"/g, '$1"');
  return str;
}, 101);
