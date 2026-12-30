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
    /* 宽屏一行到底：主题默认把搜索框塞在 logo 和导航之间（logo 贴左、导航贴右、
     * 搜索框孤零零落在中段），三截看着散。这里改成「站名 + 导航」贴左连成一簇、
     * 搜索框单独靠右当成工具位：站名 导航 ... 搜索。项内边距从 8px 收到 7px 腾位置。 */
    '@media (min-width:1261px){',
    '#wrapper .nav-main{justify-content:flex-start}',
    '#wrapper .nav-main .menu{order:0;margin:0 0 0 10px}',
    '#wrapper .nav-main .m_search{order:0;margin-left:auto;margin-right:0;width:120px;min-width:120px}',
    '.l_header .menu>ul>li>a{padding:0 7px}',
    '}',
    /* 501px 以上搜索框本身就是可见的，右上角那个放大镜图标（主题为小屏做的覆盖式搜索）
     * 就重复了；收起来，右角只留「菜单」一个按钮。 */
    '@media (min-width:501px){',
    '#wrapper .nav-main .switcher li:has(>a.s-search){display:none}',
    '}',
    /* 主题只在 500px 以下才切成汉堡菜单，站名+导航+搜索框一整条实测窄于约 1260px
     * 就会顶到边。这里把切换点上提到 1260px。汉堡菜单里子菜单不再靠 hover
     * 飞出，直接缩进展开。 */
    '@media (max-width:1260px){',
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
