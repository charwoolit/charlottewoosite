// Charlotte Woo — small site behaviors

// 1. Experience list: click a role to open or close it
document.querySelectorAll('.role-toggle').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    var open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    btn.querySelector('.sign').textContent = open ? '+' : '−';
    if (panel) panel.hidden = open;
  });
});

// 2. Background videos: stay still for visitors who prefer reduced motion
var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('video[autoplay]').forEach(function (v) {
  v.muted = true;
  if (reduceMotion) { v.pause(); }
  else { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
});

// 3. Contact form: sends through Formspree once a form ID is added (see README)
var form = document.querySelector('form[data-contact]');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var status = form.querySelector('.form-status');
    var action = form.getAttribute('action') || '';
    if (action.indexOf('YOUR_FORM_ID') !== -1) {
      status.textContent = 'The contact form isn’t connected yet. Please reach out on LinkedIn for now.';
      return;
    }
    status.textContent = 'Sending…';
    fetch(action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (r.ok) { form.reset(); status.textContent = 'Thank you — your message is on its way.'; }
        else { status.textContent = 'Something went wrong. Please try again, or reach out on LinkedIn.'; }
      })
      .catch(function () { status.textContent = 'Something went wrong. Please try again, or reach out on LinkedIn.'; });
  });
}

// 4. Footer year
document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
