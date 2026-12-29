'use strict';

/**
 * 导航栏微调：带子菜单的项加一个 ▾ 记号，下拉面板给个最小宽度。
 *
 * 主题本身支持 navbar.menu 的 rows 子菜单（鼠标移上去展开），但没有视觉提示，
 * 用户看不出「工具专区」是可以展开的；这里只补记号，不改结构、不改交互。
 * :has 不支持的浏览器只是不显示箭头，功能不受影响。
 */
hexo.extend.injector.register(
  'head_end',
  [
    '<style id="nav-menu-css">',
    'ul.m-pc>li>a{white-space:nowrap}',
    'ul.m-pc>li:has(>ul.list-v)>a::after{content:"\\25BE";display:inline-block;margin-left:5px;',
    'font-size:.62em;line-height:1;opacity:.55;transform:translateY(-1px);pointer-events:none}',
    'ul.m-pc>li:has(>ul.list-v):hover>a::after{opacity:.95}',
    'ul.m-pc ul.list-v{min-width:170px;padding:6px 0;',
    'border:1px solid rgba(0,0,0,.07);box-shadow:0 10px 28px rgba(0,0,0,.13)}',
    'ul.m-pc ul.list-v>li>a{white-space:nowrap}',
    '.menu-phone ul.list-v{min-width:170px;border:1px solid rgba(0,0,0,.07)}',
    /* 主题只在 500px 以下才切成汉堡菜单，8 项横排实测约 910px 宽（含内边距），
     * 再加上 logo 与搜索框，实测窄于约 1180px 就会溢出容器右侧。这里把
     * 切换点上提到 1180px。汉堡菜单里子菜单不再靠 hover 飞出，直接缩进展开。 */
    '@media (max-width:1180px){',
    '.l_header .menu{display:none!important}',
    '.l_header ul.switcher.m-phone{display:flex!important}',
    '.menu-phone{display:block!important}',
    '.menu-phone ul.list-v{display:block!important;position:static!important;min-width:0!important;',
    'margin:0!important;padding:0 0 2px 14px!important;border:0!important;box-shadow:none!important;',
    'background:transparent!important}',
    '.menu-phone li:has(>ul.list-v)>a::after{content:"\\25BE";display:inline-block;margin-left:6px;',
    'font-size:.68em;line-height:1;opacity:.5}',
    '}',
    '</style>'
  ].join(''),
  'default'
);
