/*
 * 标题去重：Volantis 的 generate_title 会把「页面标题」和「站点标题」各拼一次，
 * 首页两者相同，就会得到 "liqz02 - liqz02"。这里仅在两段完全相同时折叠成一段。
 */
hexo.extend.filter.register('after_render:html', function (str) {
  var sep = ' - ';
  return str.replace(/<title>(.*?)<\/title>/g, function (whole, inner) {
    var idx = inner.indexOf(sep);
    if (idx > 0) {
      var left = inner.slice(0, idx).trim();
      var right = inner.slice(idx + sep.length).trim();
      if (left === right) {
        return '<title>' + right + '</title>';
      }
    }
    return whole;
  });
});
