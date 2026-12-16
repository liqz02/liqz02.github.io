/* 站点品牌名按语言替换
 *
 * 主题的 navbar.logo.title 与 cover.title 只有一份配置，中英文构建共用；
 * 这里在渲染后用占位符 __SITE_TITLE__ 替换成当前构建的 config.title，
 * 于是中文站显示「艺术创想」，英文站显示 "Artistic Imagination"。
 *
 * 占位符写在 source/_data/volantis.yml 里；
 * 标题本身写在 _config.en.yml / _config.zh.yml 的 title 字段。
 */
'use strict';

var TOKEN = '__SITE_TITLE__';

hexo.extend.filter.register('after_render:html', function (str) {
  if (str.indexOf(TOKEN) === -1) return str;

  var title = String((this.config && this.config.title) || '').trim();
  if (!title) return str;

  // 纯文本插入，转义避免标题里的 & < > 破坏结构
  var safe = title
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  return str.split(TOKEN).join(safe);
}, 20);
