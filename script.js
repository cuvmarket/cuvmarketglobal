// CUVMARKET GLOBAL LLC — contact form (Web3Forms)
(function () {
  var form = document.getElementById('contactForm');
  if (!form) return;
  var status = document.getElementById('formStatus');
  var msgs = {
    sending: form.getAttribute('data-sending'),
    ok: form.getAttribute('data-ok'),
    err: form.getAttribute('data-err'),
    required: form.getAttribute('data-required')
  };
  // Preselect the service if the URL says ?service=...
  var m = /[?&]service=([^&]+)/.exec(location.search);
  if (m) { var s = form.querySelector('select[name="service"]'); if (s) s.value = decodeURIComponent(m[1]); }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var bad = false;
    form.querySelectorAll('[required]').forEach(function (el) { if (!el.value.trim()) bad = true; });
    if (bad) { status.textContent = msgs.required; return; }
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true; status.textContent = msgs.sending;
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (j.success) { form.reset(); status.textContent = msgs.ok; }
      else { status.textContent = msgs.err; }
    }).catch(function () { status.textContent = msgs.err; })
      .finally(function () { btn.disabled = false; });
  });
})();
