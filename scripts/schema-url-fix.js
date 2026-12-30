/* 中文站结构化数据里的双重 /zh/ 修正
 *
 * 中文站配置是 url: https://yeolle.com/zh + root: /zh/，主题的
 * structured-data 系列 helper 用 config.url + config.root 拼绝对地址，
 * 于是 JSON-LD 里的 WebSite / Person / Organization / BreadcrumbList
 * 的 url 与 @id 全变成 https://yeolle.com/zh/zh/。
 * canonical 走的是 autoCanonical（url + canonical_path），本身是对的，
 * 所以不动配置，只在渲染结果里把重复的那一层去掉。
 */
'use strict';

hexo.extend.filter.register('after_render:html', function (str) {
  if (str.indexOf('yeolle.com/zh/zh') === -1) return str;
  return str.split('https://yeolle.com/zh/zh').join('https://yeolle.com/zh');
}, 30);
