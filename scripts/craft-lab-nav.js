/* 导航文字按语言替换
 *
 * 主题的 navbar.menu 只有一份配置，中英文构建共用；
 * 这里把占位符 __CRAFT_LAB__ 换成当前构建的 craft_lab_label，
 * 于是中文站显示「变废为宝」，英文站显示 "Craft Lab"。
 * 标签本身写在 _config.en.yml / _config.zh.yml。
 */
'use strict';

var TOKEN = '__CRAFT_LAB__';

hexo.extend.filter.register('after_render:html', function (str) {
  if (str.indexOf(TOKEN) === -1) return str;

  var label = String((hexo.config && hexo.config.craft_lab_label) || 'Craft Lab').trim();
  if (!label) label = 'Craft Lab';

  var safe = label
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  return str.split(TOKEN).join(safe);
}, 20);
