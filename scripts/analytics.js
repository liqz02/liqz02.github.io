/* 注入 Google Tag Manager（GTM）与 Google Analytics 4（GA4）
 *
 * 在 _config.yml 里配置：
 *   analytics:
 *     gtm_id: GTM-XXXXXXX     # 容器 ID，留空则关闭
 *     ga4_id: G-XXXXXXXXXX    # 直连 GA4 时用；已有 GTM 容器接管则留空
 *
 * 留空不注入，站点完全不受影响。中英文两套构建都自动生效。
 */
'use strict';

function gtmHead(id) {
  return [
    '<!-- Google Tag Manager -->',
    "<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});" +
      "var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';" +
      "j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;" +
      "f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','" + id + "');</script>",
    '<!-- End Google Tag Manager -->'
  ].join('\n');
}

function gtmBody(id) {
  return [
    '<!-- Google Tag Manager (noscript) -->',
    '<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=' + id +
      '" height="0" width="0" style="display:none;visibility:hidden" title="Google Tag Manager"></iframe></noscript>',
    '<!-- End Google Tag Manager (noscript) -->'
  ].join('\n');
}

function ga4Head(id) {
  return [
    '<!-- Google Analytics 4 -->',
    '<script async src="https://www.googletagmanager.com/gtag/js?id=' + id + '"></script>',
    '<script>',
    '  window.dataLayer = window.dataLayer || [];',
    '  function gtag(){dataLayer.push(arguments);}',
    "  gtag('js', new Date());",
    "  gtag('config', '" + id + "');",
    '</script>'
  ].join('\n');
}

hexo.extend.filter.register('after_render:html', function (str) {
  const cfg = this.config.analytics || {};
  const gtmId = (cfg.gtm_id || '').trim().toUpperCase();
  const ga4Id = (cfg.ga4_id || '').trim().toUpperCase();

  // GTM 容器：head 端脚本 + body 端 noscript
  if (/^GTM-[A-Z0-9]{4,}$/.test(gtmId) && str.indexOf("'" + gtmId + "'") === -1) {
    if (str.indexOf('</head>') !== -1) {
      str = str.replace('</head>', gtmHead(gtmId) + '\n</head>');
    }
    if (/<body[^>]*>/i.test(str)) {
      str = str.replace(/<body([^>]*)>/i, function (m, attrs) {
        return '<body' + attrs + '>\n' + gtmBody(gtmId);
      });
    }
  }

  // 直连 GA4（没有 GTM 接管时可选）
  if (ga4Id && /^G-[A-Z0-9]{6,}$/.test(ga4Id) && str.indexOf('gtag/js?id=' + ga4Id) === -1) {
    if (str.indexOf('</head>') !== -1) {
      str = str.replace('</head>', ga4Head(ga4Id) + '\n</head>');
    }
  }

  return str;
}, 10);
