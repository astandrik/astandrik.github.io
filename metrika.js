'use strict';

if (location.hostname === 'astandrik.github.io' && !window.ym) {
  const id = 115169524;
  window.ym = function () {
    window.ym.a.push(arguments);
  };
  window.ym.a = [];
  window.ym.l = Date.now();

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://mc.yandex.ru/metrika/tag.js?id=${id}`;
  document.head.appendChild(tag);

  window.ym(id, 'init', {
    ssr: true,
    url: location.href,
    referrer: document.referrer,
    accurateTrackBounce: true,
    trackLinks: true,
    clickmap: false,
    webvisor: false,
  });
}
