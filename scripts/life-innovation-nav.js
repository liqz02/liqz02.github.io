/* 导航文字按语言替换
 *
 * 主题的 navbar.menu 只有一份配置，中英文构建共用；
 * 这里把占位符 __LIFE_INNOVATION__ 换成当前构建的 life_innovation_label，
 * 于是中文站显示「生活创新」，英文站显示 "Everyday Innovation"。
 * 标签本身写在 _config.en.yml / _config.zh.yml。
 */
'use strict';

var TOKEN = '__LIFE_INNOVATION__';

hexo.extend.filter.register('after_render:html', function (str) {
  if (str.indexOf(TOKEN) === -1) return str;

  var label = String((hexo.config && hexo.config.life_innovation_label) || 'Everyday Innovation').trim();
  if (!label) label = 'Everyday Innovation';

  var safe = label
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  return str.split(TOKEN).join(safe);
}, 20);
