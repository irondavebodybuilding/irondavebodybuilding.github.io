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
  var tree = '<svg class="xmas-tree" viewBox="0 0 40 52" aria-hidden="true"><polygon points="20,1 23.2,7.2 16.8,7.2" fill="#e6c36a"/><polygon points="20,5 33,22 7,22" fill="#1b4332" stroke="#d4a84b" stroke-width="0.7"/><polygon points="20,16 36,34 4,34" fill="#16392b" stroke="#e0b85a" stroke-width="0.7"/><polygon points="20,26 38,46 2,46" fill="#10281e" stroke="#d4a84b" stroke-width="0.7"/><rect x="17" y="46" width="6" height="5" rx="0.5" fill="#6d4c2f"/></svg>';
  var sprig = '<svg class="xmas-sprig xmas-sprig-left" viewBox="0 0 92 42" aria-hidden="true"><path d="M6 34C24 30 40 16 78 7" fill="none" stroke="#1d4a34" stroke-width="1.7" stroke-linecap="round"/><path d="M30 29C38 18 48 16 56 22" fill="none" stroke="#2a6246" stroke-width="1.2" stroke-linecap="round"/><ellipse cx="24" cy="27" rx="8" ry="3.2" transform="rotate(-32 24 27)" fill="#1a4632"/><ellipse cx="40" cy="18" rx="9" ry="3.3" transform="rotate(-18 40 18)" fill="#1e5640"/><ellipse cx="58" cy="13" rx="8" ry="3" transform="rotate(12 58 13)" fill="#173f2e" stroke="#d4a84b" stroke-width="0.45"/><ellipse cx="72" cy="9" rx="6.5" ry="2.5" transform="rotate(-8 72 9)" fill="#215c42"/><circle cx="46" cy="23" r="2.3" fill="#8d2d2d"/><circle cx="51.5" cy="25.5" r="2" fill="#a33832"/><circle cx="48" cy="28.2" r="1.7" fill="#d4a84b"/></svg>';
  var sprigRight = sprig.replace('xmas-sprig-left', 'xmas-sprig-right');
  var bar = document.createElement('div');
  bar.id = 'xmas-bar';
  bar.className = 'xmas-bar';
  bar.setAttribute('role', 'note');
  bar.innerHTML = sprig + tree + '<p>Frohe Weihnachten &amp; starke Feiertage – auch zwischen den Jahren bleiben wir dran.</p>' + tree + sprigRight;
  var header = document.querySelector('.site-header');
  if (header && header.parentNode) header.parentNode.insertBefore(bar, header);
  else document.body.insertBefore(bar, document.body.firstChild);

  var capSvg = '<svg viewBox="0 0 1200 36" preserveAspectRatio="none" aria-hidden="true"><path fill="#f7fbff" d="M0 0h1200v10c-80 0-120 18-210 14-100-5-140-16-230-6-80 8-140 16-230 6-110-12-160-4-250 6-90 10-150-4-200 0-40 3-60 8-80 4V10z"/><path fill="#d5dee8" opacity=".75" d="M0 16c100 10 160-4 250 2 110 8 160 14 270 2 100-12 170-6 270 6 110 14 180 0 280-6 70-4 100 4 130 2v10H0z"/></svg>';
  document.querySelectorAll('.januar-offer').forEach(function (box) {
    if (box.querySelector('.xmas-cap')) return;
    var cap = document.createElement('div');
    cap.className = 'xmas-cap';
    cap.setAttribute('aria-hidden', 'true');
    cap.innerHTML = capSvg;
    box.insertBefore(cap, box.firstChild);
  });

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
    var count = width < 700 ? 22 : 45;
    flakes = [];
    for (var i = 0; i < count; i++) {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 2 + Math.random() * 3.5,
        s: 0.35 + Math.random() * 0.55,
        swing: 0.35 + Math.random() * 0.7,
        w: Math.random() * Math.PI * 2,
        a: 0.45 + Math.random() * 0.4
      });
    }
  }

  function frame() {
    if (!running) return;
    ctx.clearRect(0, 0, width, height);
    for (var i = 0; i < flakes.length; i++) {
      var flake = flakes[i];
      ctx.beginPath();
      ctx.fillStyle = 'rgba(255,252,246,' + (flake.a * 0.28) + ')';
      ctx.arc(flake.x, flake.y, flake.r * 1.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.fillStyle = 'rgba(255,252,246,' + flake.a + ')';
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fill();
      flake.w += 0.012;
      flake.y += flake.s;
      flake.x += Math.sin(flake.w) * flake.swing;
      if (flake.y > height + 8) {
        flake.y = -8;
        flake.x = Math.random() * width;
      }
      if (flake.x < -8) flake.x = width + 8;
      if (flake.x > width + 8) flake.x = -8;
    }
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) running = false;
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

