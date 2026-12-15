/* Loads the shared header and footer (partials/header.html, partials/footer.html)
   into every page, then highlights the current page in the menu.
   Edit those two partial files to change the menu or footer site-wide. */
(function () {
  var page = location.pathname.split('/').pop() || 'index.html';
  if (page.indexOf('.') === -1) page += '.html';
  if (page === 'home-name-left.html') page = 'index.html';
  if (page.indexOf('blog-') === 0) page = 'blog.html';
  // Highlight the top-level menu item for the current page (its dropdown parent if it sits in a submenu).
  function markCurrent(root) {
    root.querySelectorAll('nav.main a').forEach(function (a) {
      if (a.getAttribute('href') !== page) return;
      var dd = a.closest('.dd');
      (dd ? dd.querySelector(':scope > a') : a).classList.add('cur');
    });
  }
  document.querySelectorAll('[data-include]').forEach(function (el) {
    fetch(el.getAttribute('data-include'))
      .then(function (r) { return r.ok ? r.text() : Promise.reject(r.status); })
      .then(function (html) {
        var ph = el.querySelector("[data-placeholder]");
        if (ph) ph.remove();
        el.insertAdjacentHTML("beforeend", html);
        markCurrent(el);
      })
      .catch(function (e) { console.error('Could not load ' + el.getAttribute('data-include'), e); });
  });
})();
