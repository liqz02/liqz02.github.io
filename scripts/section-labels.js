/* 导航文字按语言替换（专区名称）
 *
 * 主题的 navbar.menu 只有一份配置，中英文构建共用；
 * 这里把占位符换成当前构建对应的标签：
 *   __TRADITIONAL_ART__ → _config.*.yml 的 traditional_art_label
 *   __LIFE_INNOVATION__ → _config.*.yml 的 life_innovation_label
 * 于是中文站显示「传统艺术 / 生活创新」，英文站显示 "Traditional Art / Everyday Innovation"。
 */
'use strict';

var PAIRS = [
  { token: '__TRADITIONAL_ART__', key: 'traditional_art_label', fallback: 'Traditional Art' },
  { token: '__LIFE_INNOVATION__', key: 'life_innovation_label', fallback: 'Everyday Innovation' }
];

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

hexo.extend.filter.register('after_render:html', function (str) {
  if (str.indexOf('__TRADITIONAL_ART__') === -1 && str.indexOf('__LIFE_INNOVATION__') === -1) {
    return str;
  }

  PAIRS.forEach(function (pair) {
    if (str.indexOf(pair.token) === -1) return;
    var label = String((hexo.config && hexo.config[pair.key]) || '').trim();
    if (!label) label = pair.fallback;
    str = str.split(pair.token).join(escapeHtml(label));
  });

  return str;
}, 20);
