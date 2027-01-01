(function () {
  'use strict';
  var countEl = document.getElementById('free-quote-count');
  if (!countEl) return;
  var count = String(countEl.textContent || '').trim();
  if (!count) return;
  document.querySelectorAll('.free-count').forEach(function (el) {
    el.textContent = count;
  });
})();
