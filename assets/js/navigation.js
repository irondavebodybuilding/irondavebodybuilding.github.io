document.querySelectorAll('.menu-toggle').forEach(button => {
  const nav = document.getElementById(button.getAttribute('aria-controls'));
  if (!nav) return;
  const close = () => { button.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); };
  button.addEventListener('click', () => { const open = button.getAttribute('aria-expanded') !== 'true'; button.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open); });
  nav.addEventListener('keydown', event => { if (event.key === 'Escape') { close(); button.focus(); } });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', close));
});
const privacy = document.getElementById('datenschutz');
const openPrivacy = () => { if (privacy && location.hash === '#datenschutz') privacy.open = true; };
document.getElementById('privacy-link')?.addEventListener('click', () => { if (privacy) privacy.open = true; });
window.addEventListener('hashchange', openPrivacy);
openPrivacy();
document.querySelectorAll('button.code[data-code]').forEach(copyButton => {
  copyButton.addEventListener('click', async () => {
    const code = copyButton.getAttribute('data-code');
    const status = document.getElementById(copyButton.getAttribute('aria-controls'));
    try {
      await navigator.clipboard.writeText(code);
      if (status) status.textContent = 'Code ' + code + ' kopiert.';
      copyButton.querySelector('span').textContent = 'Kopiert ✓';
    } catch {
      if (status) status.textContent = 'Dein Code: ' + code + ' – bitte markieren und kopieren.';
    }
  });
});
// Mobile: Kennenlernen-Button erst nach dem Hero einblenden
const mobileCta = document.querySelector('.mobile-cta');
if (mobileCta) { const toggleCta = () => mobileCta.classList.toggle('show', window.scrollY > 480); window.addEventListener('scroll', toggleCta, { passive: true }); toggleCta(); }

/* WEIHNACHTEN-2026 START */
(function () {
  if (document.getElementById('xmas-bar')) return;
  var bar = document.createElement('p');
  bar.id = 'xmas-bar';
  bar.className = 'xmas-bar';
  bar.textContent = 'Frohe Weihnachten & starke Feiertage – auch zwischen den Jahren bleiben wir dran.';
  var header = document.querySelector('.site-header');
  if (header && header.parentNode) header.parentNode.insertBefore(bar, header);
  else document.body.insertBefore(bar, document.body.firstChild);

  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches) return;
  var canvas = document.createElement('canvas');
  canvas.id = 'xmas-snow';
  canvas.className = 'xmas-snow';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  var ctx = canvas.getContext('2d');
  var flakes = [];
  var width = 0;
  var height = 0;
  var running = true;

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var count = width < 700 ? 18 : 35;
    flakes = [];
    for (var i = 0; i < count; i++) {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.6 + Math.random() * 1.3,
        s: 0.22 + Math.random() * 0.42,
        d: (Math.random() - 0.5) * 0.22,
        a: 0.4 + Math.random() * 0.45
      });
    }
  }

  function frame() {
    if (!running) return;
    ctx.clearRect(0, 0, width, height);
    for (var i = 0; i < flakes.length; i++) {
      var flake = flakes[i];
      ctx.beginPath();
      ctx.fillStyle = 'rgba(255,250,242,' + flake.a + ')';
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fill();
      flake.y += flake.s;
      flake.x += flake.d;
      if (flake.y > height + 6) {
        flake.y = -6;
        flake.x = Math.random() * width;
      }
      if (flake.x < -6) flake.x = width + 6;
      if (flake.x > width + 6) flake.x = -6;
    }
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', function () {
    var hidden = document.hidden;
    if (hidden) running = false;
    else if (!running) {
      running = true;
      requestAnimationFrame(frame);
    }
  });
  if (motion.addEventListener) {
    motion.addEventListener('change', function (event) {
      if (event.matches) {
        running = false;
        canvas.remove();
      }
    });
  }
  requestAnimationFrame(frame);
})();
/* WEIHNACHTEN-2026 ENDE */
