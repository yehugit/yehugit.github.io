// Google Analytics for everything under dryehu.com: this site, the study cards,
// the workbooks, the vibe coding companion site, and the language cards.
// To change or turn off tracking everywhere, edit this one file.
(function () {
  var id = 'G-RCXLR1DYJY';
  // Count visits on the live sites only, not local previews.
  if (!id || !/(^|\.)(dryehu\.com|yehugit\.github\.io)$/.test(location.hostname)) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id);
})();
