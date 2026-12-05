/* DIGITAL DEFENSE LAB: cinematic intro (self-contained, load BEFORE script.js, no defer) */
(function () {
'use strict';
var root = document.documentElement, KEY = 'ddl-intro-seen';
try {
  if (sessionStorage.getItem(KEY) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
} catch (e) {}
root.classList.add('intro-on');

var css = `
html.intro-on{overflow:hidden;background:#04070c}
html.intro-on body{visibility:hidden}
html.intro-on #intro{visibility:visible}
html.intro-on .hero [data-reveal]{opacity:0!important;transform:translateY(22px)!important}
#intro{position:fixed;inset:0;z-index:1000;background:#04070c;color:#e6f1f7;font-family:var(--font-sans,system-ui,sans-serif);display:grid;place-items:center;transition:opacity .9s,transform .9s;padding:env(safe-area-inset-top,0) 0 env(safe-area-inset-bottom,0)}
#intro.out{opacity:0;transform:scale(1.04);pointer-events:none}
#intro canvas{position:absolute;inset:0;width:100%;height:100%}
#intro::before{content:"";position:absolute;inset:0;background:radial-gradient(60% 50% at 50% 45%,rgba(34,211,238,.16),transparent 70%)}
.i-scan{position:absolute;left:0;right:0;height:120px;background:linear-gradient(transparent,rgba(34,211,238,.12),transparent);animation:iscan 5s linear infinite}
@keyframes iscan{from{top:-120px}to{top:100%}}
.i-floor{position:absolute;left:-50%;right:-50%;bottom:0;height:45%;background:linear-gradient(rgba(34,211,238,.3) 1px,transparent 1px) 0 0/100% 40px,linear-gradient(90deg,rgba(34,211,238,.3) 1px,transparent 1px) 0 0/60px 100%;transform:perspective(500px) rotateX(68deg);transform-origin:bottom;opacity:.4;animation:ifl 2s linear infinite;-webkit-mask-image:linear-gradient(transparent,#000);mask-image:linear-gradient(transparent,#000)}
@keyframes ifl{to{background-position:0 40px,0 0}}
.i-c{position:absolute;width:22px;height:22px;border:1px solid rgba(34,211,238,.45)}
.i-c.a{top:14px;left:14px;border-right:0;border-bottom:0}.i-c.b{top:14px;right:14px;border-left:0;border-bottom:0}
.i-c.c{bottom:14px;left:14px;border-right:0;border-top:0}.i-c.d{bottom:14px;right:14px;border-left:0;border-top:0}
.i-mono{font:11px/1 var(--font-mono,monospace);letter-spacing:.2em;text-transform:uppercase;color:#8da2b3}
.i-scene{position:relative;text-align:center;padding:20px}
.i-off{display:none}
.i-logo{width:84px;height:84px;margin:0 auto 26px;filter:drop-shadow(0 0 18px rgba(34,211,238,.6));animation:ibob 3s ease-in-out infinite alternate}
@keyframes ibob{to{transform:translateY(-8px) scale(1.04)}}
.i-t{font-size:clamp(26px,6vw,50px);letter-spacing:.07em;text-transform:uppercase;font-weight:800;margin:0}
.i-t.sm{font-size:18px}
.i-sub{max-width:380px;margin:12px auto 24px;color:#8da2b3;font-size:14px}
.i-glitch{position:relative}
.i-glitch::before,.i-glitch::after{content:attr(data-text);position:absolute;left:0;top:0;width:100%;opacity:0}
.i-glitch::before{color:#fb7185;clip-path:inset(0 0 55% 0);animation:ig1 2.6s infinite steps(1)}
.i-glitch::after{color:#22d3ee;clip-path:inset(55% 0 0 0);animation:ig2 2.6s infinite steps(1)}
@keyframes ig1{0%,88%,100%{opacity:0;transform:none}90%{opacity:.9;transform:translateX(-5px)}94%{opacity:.9;transform:translateX(4px)}97%{opacity:0}}
@keyframes ig2{0%,88%,100%{opacity:0;transform:none}91%{opacity:.9;transform:translateX(5px)}95%{opacity:.9;transform:translateX(-4px)}98%{opacity:0}}
#iGo{font:700 12px/1 var(--font-mono,monospace);letter-spacing:.2em;text-transform:uppercase;padding:15px 28px;color:#e6f1f7;background:rgba(34,211,238,.14);border:1px solid #22d3ee;border-radius:12px;cursor:pointer;animation:iglow 1.8s infinite alternate}
@keyframes iglow{to{box-shadow:0 0 34px rgba(34,211,238,.65)}}
.i-ring{width:150px;height:150px;border-radius:50%;border:1px solid rgba(34,211,238,.35);display:grid;place-items:center;position:relative;margin:0 auto 22px}
.i-ring::after{content:"";position:absolute;inset:-8px;border-radius:50%;border:2px solid transparent;border-top-color:#22d3ee;border-right-color:#34d399;animation:ispin 1.2s linear infinite}
@keyframes ispin{to{transform:rotate(360deg)}}
.i-ring b{font-size:34px}
.i-btn{position:absolute;bottom:calc(18px + env(safe-area-inset-bottom,0px));background:rgba(7,12,20,.85);border:1px solid rgba(34,211,238,.35);color:#8da2b3;padding:8px 12px;border-radius:10px;cursor:pointer}
#iSkip{left:18px}#iMu{right:18px}
`;
var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

/* ---- sound (Web Audio, no files) ---- */
var AU = {
  c: null, m: null, on: true,
  init: function () {
    if (this.c) return;
    try {
      var c = this.c = new (window.AudioContext || window.webkitAudioContext)();
      this.m = c.createGain(); this.m.gain.value = this.on ? 1 : 0; this.m.connect(c.destination);
      [55, 82.5].forEach(function (f) {
        var o = c.createOscillator(), g = c.createGain();
        o.frequency.value = f; g.gain.value = .025; o.connect(g); g.connect(AU.m); o.start();
      });
    } catch (e) { this.c = null; }
  },
  o: function (f, d, ty, v, f2) {
    if (!this.c || !this.on) return;
    var c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.type = ty || 'sine'; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(v || .05, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(this.m); o.start(t); o.stop(t + d);
  },
  tick: function (p) { this.o(500 + p * 9, .05, 'square', .025); },
  sweep: function () { this.o(180, .9, 'sawtooth', .04, 1400); },
  whoosh: function () {
    this.o(1600, 1, 'sawtooth', .04, 80);
    [523, 659, 784].forEach(function (f, i) { setTimeout(function () { AU.o(f, 1.4, 'sine', .05); }, 300 + i * 120); });
  }
};

function scr(el, txt) {
  var n = 0, ch = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#@%&01';
  var iv = setInterval(function () {
    n++; var out = '';
    for (var i = 0; i < txt.length; i++) out += (txt[i] === ' ' || i < n / 2) ? txt[i] : ch[Math.floor(Math.random() * ch.length)];
    el.textContent = out; AU.o(700 + Math.random() * 500, .02, 'square', .012);
    if (n / 2 >= txt.length) { clearInterval(iv); el.textContent = txt; }
  }, 45);
}

function build() {
  var ov = document.createElement('div');
  ov.id = 'intro'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Site intro');
  ov.innerHTML =
    '<canvas></canvas><div class="i-floor"></div><div class="i-scan"></div>' +
    '<i class="i-c a"></i><i class="i-c b"></i><i class="i-c c"></i><i class="i-c d"></i>' +
    '<section class="i-scene" id="i1">' +
      '<svg class="i-logo" viewBox="0 0 48 48" aria-hidden="true"><use href="#logo-mark"/></svg>' +
      '<h2 class="i-t i-glitch" data-text="System Initialization">System Initialization</h2>' +
      '<p class="i-sub">Initialize the defense grid. Authenticate your identity. Enter the lab.</p>' +
      '<button id="iGo" type="button">Tap to initialize</button></section>' +
    '<section class="i-scene i-off" id="i2"><div class="i-ring"><b id="iPct">0</b></div>' +
      '<h2 class="i-t sm">Defense Core Boot</h2><p class="i-mono" id="iLog" style="margin-top:12px">Calibrating sensors</p></section>' +
    '<button class="i-btn i-mono" id="iSkip" type="button">Skip intro</button>' +
    '<button class="i-btn i-mono" id="iMu" type="button">Sound: on</button>';
  document.body.appendChild(ov);

  /* particles */
  var cv = ov.querySelector('canvas'), cx = cv.getContext('2d'), P = [], W, H, raf, done = false;
  function rs() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
  rs(); addEventListener('resize', rs);
  for (var i = 0; i < 70; i++) P.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4 });
  (function loop() {
    cx.clearRect(0, 0, W, H);
    for (var i = 0; i < P.length; i++) {
      var a = P[i]; a.x += a.vx; a.y += a.vy;
      if (a.x < 0 || a.x > W) a.vx *= -1; if (a.y < 0 || a.y > H) a.vy *= -1;
      cx.fillStyle = 'rgba(34,211,238,.7)'; cx.fillRect(a.x, a.y, 2, 2);
      for (var j = i + 1; j < P.length; j++) {
        var b = P[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 110) { cx.strokeStyle = 'rgba(52,211,153,' + (.2 * (1 - d / 110)) + ')'; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
      }
    }
    raf = requestAnimationFrame(loop);
  })();

  function finish(snd) {
    if (done) return; done = true; cancelAnimationFrame(raf);
    try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
    if (snd) AU.whoosh();
    var els = document.querySelectorAll('.hero [data-reveal]');
    els.forEach(function (el, i) {
      var d = i * 90;
      el.style.transition = 'opacity .7s ease ' + d + 'ms,transform .7s cubic-bezier(.2,.7,.2,1) ' + d + 'ms';
    });
    ov.classList.add('out');
    root.classList.remove('intro-on');
    var g = document.querySelector('.hero h1 .grad');
    if (g) setTimeout(function () { scr(g, g.textContent); }, 500);
    setTimeout(function () {
      els.forEach(function (el) { el.style.transition = ''; });
      ov.remove(); st.remove(); removeEventListener('resize', rs);
      if (AU.c) AU.c.close();
    }, 2600);
  }

  document.getElementById('iGo').addEventListener('click', function () {
    AU.init(); AU.sweep();
    document.getElementById('i1').classList.add('i-off');
    document.getElementById('i2').classList.remove('i-off');
    var p = 0, pc = document.getElementById('iPct'), lg = document.getElementById('iLog');
    var msgs = ['Calibrating sensors', 'Loading firewall rules', 'Linking threat monitors', 'Access granted'];
    var iv = setInterval(function () {
      p = Math.min(100, p + Math.ceil(Math.random() * 4));
      AU.tick(p); pc.textContent = p; lg.textContent = msgs[Math.min(3, Math.floor(p / 26))];
      if (p >= 100) { clearInterval(iv); setTimeout(function () { finish(true); }, 500); }
    }, 60);
  });
  document.getElementById('iSkip').addEventListener('click', function () { finish(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') finish(false); });
  var mu = document.getElementById('iMu');
  mu.addEventListener('click', function () {
    AU.on = !AU.on; if (AU.m) AU.m.gain.value = AU.on ? 1 : 0;
    mu.textContent = 'Sound: ' + (AU.on ? 'on' : 'off');
  });
  document.getElementById('iGo').focus();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
else build();
})();
