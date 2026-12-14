// Bee Smart — shared site behaviors
(function () {
  // navy slide-in drawer menu
  var bigBtn = document.getElementById('bigMenuBtn');
  var bigMenu = document.getElementById('bigMenu');
  var bigClose = document.getElementById('bigMenuClose');
  function setBig(open) {
    if (!bigMenu) return;
    bigMenu.classList.toggle('open', open);
    bigMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (bigBtn) bigBtn.addEventListener('click', function () { setBig(true); });
  if (bigClose) bigClose.addEventListener('click', function () { setBig(false); });
  if (bigMenu) {
    bigMenu.addEventListener('click', function (e) {
      if (e.target === bigMenu || e.target.closest('a')) setBig(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setBig(false);
    });
  }

  // mobile hamburger opens the same drawer
  var menuBtn = document.getElementById('menuBtn');
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      menuBtn.setAttribute('aria-expanded', 'true');
      setBig(true);
    });
  }

  // drawer "+" groups
  document.querySelectorAll('.dr-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var group = btn.closest('.dr-group');
      var open = group.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  // highlight the current page and open its group
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#bigMenu a[href]').forEach(function (a) {
    if (a.getAttribute('href') === here) {
      a.classList.add('active');
      var g = a.closest('.dr-group');
      if (g) {
        g.classList.add('open');
        var t = g.querySelector('.dr-toggle');
        if (t) t.setAttribute('aria-expanded', 'true');
      }
    }
  });

  // intake forms: only non-sensitive selections are saved on this device
  document.querySelectorAll('form.demo-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.dataset.inboxType) {
        var allowed = {
          'child-enrollment': ['room', 'ftpt', 'start', 'care'],
          'teacher-enrollment': ['trole', 'tages', 'thours', 'texp'],
          'principal-enrollment': ['pscope', 'phours', 'pexp']
        }[form.dataset.inboxType] || [];
        var fields = [];
        form.querySelectorAll('input:not([type="checkbox"]), select, textarea').forEach(function (control) {
          if (!control.value || allowed.indexOf(control.id) === -1) return;
          var label = control.id ? form.querySelector('label[for="' + control.id + '"]') : null;
          fields.push({ label: label ? label.textContent.trim() : (control.name || control.id || 'Answer'), value: control.value });
        });
        try {
          var key = 'beeSmartPretendInboxV1';
          var entries = JSON.parse(localStorage.getItem(key) || '[]');
          entries.push({ id: String(Date.now()) + Math.random().toString(16).slice(2), type: form.dataset.inboxType, createdAt: new Date().toISOString(), fields: fields });
          localStorage.setItem(key, JSON.stringify(entries));
        } catch (err) {
          var notice = document.createElement('p');
          notice.className = 'form-note';
          notice.setAttribute('role', 'alert');
          notice.textContent = 'This browser could not save the entry. Submissions are not sent to staff.';
          form.insertBefore(notice, form.querySelector('button[type="submit"]'));
          return;
        }
      }
      form.style.display = 'none';
      var ok = document.getElementById(form.dataset.success || 'formSuccess');
      if (ok) {
        ok.classList.add('show');
        ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });

  // scroll reveal
  var targets = document.querySelectorAll('.card, .letter, .program, .lpg, .day-card, .principal, .enroll-cta, .shop-card, .sec-title');
  targets.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('visible'); });
  }
})();
