/* 语言内链收尾：让「站内跳转」始终落在自己这一侧
 *
 * 1) 主题 widgets.yml 里留着演示站的 /blog/tags/、/blog/categories/、/blog/memos/，
 *    渲染出来就是死链（本站没有 /blog/ 这一层），按当前站点的 root 换成 true 路径。
 * 2) 中文站里主题写死的 href="/"（页脚版权、文章作者链接）指向了英文首页，
 *    换成 /zh/；语言切换器里的 href="/" 是「切到英文首页」，必须原样保留。
 */
'use strict';

var LS_RE = /<div class="hexo-lang-switch"[\s\S]*?<\/div>/g;
var TOKEN = '@@LANG_SWITCH_';

hexo.extend.filter.register('after_render:html', function (str) {
  var root = (hexo.config.root || '/').replace(/\/?$/, '/');
  

  // 1) 主题演示站残留路径
  ['tags/', 'categories/', 'memos/'].forEach(function (seg) {
    var bad = '/blog/' + seg;
    if (str.indexOf(bad) !== -1) {
      str = str.split(bad).join(root + seg);

    }
  });

  // 2) 中文站里指向英文首页的 href="/"
  if (root !== '/' && str.indexOf('href="/"') !== -1) {
    var saved = [];
    str = str.replace(LS_RE, function (m) {
      saved.push(m);
      return TOKEN + (saved.length - 1) + '@@';
    });
    if (str.indexOf('href="/"') !== -1) {
      str = str.split('href="/"').join('href="' + root + '"');

    }
    if (saved.length) {
      str = str.replace(/@@LANG_SWITCH_(\d+)@@/g, function (_, i) {
        return saved[Number(i)];
      });
    }
  }

  return str;
}, 28);
