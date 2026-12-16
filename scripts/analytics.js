/* 注入 Google Analytics 4（GA4）代码
 * 用法：在 _config.yml 里设置
 *   analytics:
 *     ga4_id: G-XXXXXXXXXX
 * 留空则不注入，站点完全不受影响。中英文两套构建都会自动生效。
 */
'use strict';

hexo.extend.filter.register('after_render:html', function (str) {
  const cfg = (this.config.analytics || {});
  const id = (cfg.ga4_id || '').trim();

  if (!/^G-[A-Z0-9]{6,}$/.test(id)) return str;
  if (str.indexOf('googletagmanager.com/gtag/js?id=' + id) !== -1) return str;
  if (str.indexOf('</head>') === -1) return str;

  const snippet = [
    '<!-- Google Analytics 4 -->',
    '<script async src="https://www.googletagmanager.com/gtag/js?id=' + id + '"></script>',
    '<script>',
    '  window.dataLayer = window.dataLayer || [];',
    '  function gtag(){dataLayer.push(arguments);}',
    "  gtag('js', new Date());",
    "  gtag('config', '" + id + "');",
    '</script>'
  ].join('\n');

  return str.replace('</head>', snippet + '\n</head>');
}, 10);
