/* 导航 / 侧栏文案按语言替换（专区名称 + 通用 UI 词）
 *
 * 主题的 navbar.menu、cover.features、widgets 只有一份配置，中英文构建共用；
 * 这里把占位符换成当前构建对应的文案，于是：
 *   中文站显示「博客 / 归档 / 标签 / 热门标签 / 最近更新 …」
 *   英文站显示 "Blog / Archives / Tags / Popular Tags / Recent …"
 *
 * 专区名称（传统艺术 / 生活创新 / 现代艺术）仍走 _config.*.yml 的
 * traditional_art_label 等配置键，便于在配置层覆盖；
 * 通用 UI 词内置双语表，按 hexo.config.language 是否为 zh 取值。
 */
'use strict';

// 专区名：值来自配置键，缺失时用 fallback（英文）
var SECTION_PAIRS = [
  { token: '__TRADITIONAL_ART__', key: 'traditional_art_label', fallback: 'Traditional Art' },
  { token: '__LIFE_INNOVATION__', key: 'life_innovation_label', fallback: 'Everyday Innovation' },
  { token: '__MODERN_ART__', key: 'modern_art_label', fallback: 'Modern Art' }
];

// 通用 UI 词：内置中英双语，按当前构建语言选取
var UI_PAIRS = [
  // 导航一级项用短名（英文全名如 "Everyday Innovation" 会让 9 项在 1280 宽溢出）
  { token: '__NAV_SEC_TRAD__', en: 'Traditional', zh: '传统艺术' },
  { token: '__NAV_SEC_LIFE__', en: 'Everyday', zh: '生活创新' },
  { token: '__NAV_SEC_MODERN__', en: 'Modern', zh: '现代艺术' },
  { token: '__NAV_BLOG__', en: 'Blog', zh: '博客' },
  { token: '__NAV_ARCHIVES__', en: 'Archives', zh: '归档' },
  { token: '__NAV_TAGS__', en: 'Tags', zh: '标签' },
  { token: '__NAV_DRAW__', en: 'Draw', zh: '作画' },
  { token: '__NAV_MODEL__', en: 'Model', zh: '模特' },
  { token: '__NAV_FOUNDATIONS__', en: 'Foundations', zh: '基础训练营' },
  { token: '__NAV_TOOLS__', en: 'Tools', zh: '工具专区' },
  { token: '__NAV_TOOL_CANVAS__', en: 'Sketchpad', zh: '作画板' },
  { token: '__NAV_TOOL_MODEL__', en: 'Mannequin', zh: '模特' },
  { token: '__NAV_ART_SKETCH__', en: 'Pencil and Charcoal', zh: '铅笔与炭' },
  { token: '__NAV_ART_INK__', en: 'Ink & Brush', zh: '墨与笔' },
  { token: '__NAV_ART_OIL__', en: 'Colour & Body', zh: '色与厚' },
  { token: '__NAV_ART_MASTER__', en: 'Reading Pictures', zh: '读画' },
  { token: '__NAV_SEARCH__', en: 'Search', zh: '搜索' },
  { token: '__COVER_BLOG__', en: 'Blog', zh: '博客' },
  { token: '__COVER_TAGS__', en: 'Tags', zh: '标签' },
  { token: '__COVER_DRAW__', en: 'Draw', zh: '作画' },
  { token: '__COVER_MODEL__', en: 'Model', zh: '模特' },
  { token: '__COVER_SOURCE__', en: 'Source', zh: '源码' },
  { token: '__COVER_SEARCH__', en: 'Search posts', zh: '搜索文章' },
  { token: '__W_TAGCLOUD__', en: 'Popular Tags', zh: '热门标签' },
  { token: '__W_CATEGORY__', en: 'Categories', zh: '文章分类' },
  { token: '__W_RECENT__', en: 'Recent', zh: '最近更新' },
  { token: '__W_TOC__', en: 'On This Page', zh: '本文目录' },
  { token: '[[W_BLOGGER_SUB]]', en: 'Notes & archives', zh: '记录与整理' },
  { token: '__META_DATE__', en: 'Posted on:', zh: '发布于：' },
  { token: '__META_UPDATED__', en: 'Updated at:', zh: '更新于：' },
  { token: '__TAG_PAGE_TITLE__', en: 'All Tags', zh: '所有标签' },
  { token: '__CAT_PAGE_TITLE__', en: 'All Categories', zh: '所有分类' }
];

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

hexo.extend.filter.register('after_render:html', function (str) {
  var zhBuild = /^zh/i.test(String((hexo.config && hexo.config.language) || ''));

  SECTION_PAIRS.forEach(function (pair) {
    if (str.indexOf(pair.token) === -1) return;
    var label = String((hexo.config && hexo.config[pair.key]) || '').trim();
    if (!label) label = pair.fallback;
    str = str.split(pair.token).join(escapeHtml(label));
  });

  UI_PAIRS.forEach(function (pair) {
    if (str.indexOf(pair.token) === -1) return;
    var label = zhBuild ? pair.zh : pair.en;
    str = str.split(pair.token).join(escapeHtml(label));
  });

  // 站内静态资源前缀：英文站是 /，中文站是 /zh/，画布页引用 CSS/JS 时用这个占位符
  if (str.indexOf('__ASSET_ROOT__') !== -1) {
    str = str.split('__ASSET_ROOT__').join(String((hexo.config && hexo.config.root) || '/'));
  }

  return str;
}, 20);
