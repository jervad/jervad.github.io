// Picks a seasonal theme for the page based on the current month.
// Christmas runs 1-26 December, then winter until the end of February.
// For previewing, add ?season=autumn (or spring, summer, winter, christmas) to the address.
(function () {
  var built = ['spring', 'summer', 'autumn', 'winter', 'christmas'];
  var now = new Date();
  var month = now.getMonth(); // 0 = January
  var day = now.getDate();
  var season =
    month >= 2 && month <= 4 ? 'spring' :
    month >= 5 && month <= 7 ? 'summer' :
    month >= 8 && month <= 10 ? 'autumn' :
    month === 11 && day <= 26 ? 'christmas' : 'winter';

  try {
    var forced = new URLSearchParams(location.search).get('season');
    if (forced) season = forced;
  } catch (e) {}

  if (built.indexOf(season) === -1) season = 'spring';
  document.documentElement.setAttribute('data-season', season);
  document.documentElement.classList.add('js'); // the phone menu needs JavaScript; without it the links stay visible
})();

// Keep the copyright year in the footer current.
document.addEventListener('DOMContentLoaded', function () {
  var year = String(new Date().getFullYear());
  document.querySelectorAll('.year').forEach(function (el) { el.textContent = year; });
});

// Phone menu: the ☰ button opens and closes the list of pages.
// It closes again on Escape, on a click outside it, or when a link is chosen.
document.addEventListener('DOMContentLoaded', function () {
  var header = document.querySelector('.top');
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('hovedmenu');
  if (!header || !toggle || !nav) return;

  function setOpen(open) {
    header.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('click', function (e) {
    if (!header.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
});
