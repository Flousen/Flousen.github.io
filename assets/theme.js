// Theme toggle: cycles auto (system) -> light -> dark -> auto. The choice is kept in localStorage.
// The saved choice is applied by a small inline script in <head>, so the page renders without a flash.
(function () {
  var btn = document.querySelector('.theme-toggle');
  if (!btn) return;
  var order = ['auto', 'light', 'dark'];
  var icons = { auto: '◐', light: '○', dark: '●' };
  function current() {
    return document.documentElement.getAttribute('data-theme') || 'auto';
  }
  function render(mode) {
    btn.querySelector('.theme-icon').textContent = icons[mode];
    btn.querySelector('.theme-label').textContent = mode;
    btn.title = 'Theme: ' + mode;
    btn.setAttribute('aria-label', 'Theme: ' + mode + ' (click to change)');
  }
  btn.addEventListener('click', function () {
    var next = order[(order.indexOf(current()) + 1) % order.length];
    if (next === 'auto') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', next);
    try {
      if (next === 'auto') localStorage.removeItem('theme');
      else localStorage.setItem('theme', next);
    } catch (e) {}
    render(next);
  });
  render(current());
})();
