/* The game lives in index.html. If an old cached page loads this file, fetch the current page and show it instead. */
(function () {
  if (window.PFK) return;
  fetch('index.html', { cache: 'reload' }).then(function (r) { return r.text(); }).then(function (t) { if (t.indexOf('window.PFK') < 0) return; document.open(); document.write(t); document.close(); }).catch(function () { });
})();
