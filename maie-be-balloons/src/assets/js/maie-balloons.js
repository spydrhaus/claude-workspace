/* Maie-be Balloons: <maie-balloons> custom element for Wix Studio.
   The two balloon bunches from the hero. Balloons dodge the pointer, can be "booped" with a click or tap,
   and break off their strings one at a time and float away as the visitor scrolls past the hero.
   Place it over the hero section, docked to fill it, with the tag name maie-balloons.
   Self-contained: no other files needed. Honours reduced-motion settings. */
(function () {
  const SVG_L = "<svg data-k=\"svgL\" viewBox=\"0 0 360 620\" aria-hidden=\"true\" class=\"bunch bunch-L\"><defs><filter id=\"shL\" x=\"-40%\" y=\"-30%\" width=\"180%\" height=\"170%\"><feDropShadow dx=\"0\" dy=\"7\" stdDeviation=\"5\" flood-color=\"#0E1F15\" flood-opacity=\"0.38\"></feDropShadow></filter><radialGradient id=\"gLgreen\" cx=\"0.36\" cy=\"0.3\" r=\"0.78\"><stop offset=\"0\" stop-color=\"#F0FAF2\"></stop><stop offset=\"0.55\" stop-color=\"#A8D5B5\"></stop><stop offset=\"1\" stop-color=\"#5E9970\"></stop></radialGradient><radialGradient id=\"gLcream\" cx=\"0.36\" cy=\"0.3\" r=\"0.78\"><stop offset=\"0\" stop-color=\"#F0FAF2\"></stop><stop offset=\"0.55\" stop-color=\"#A8D5B5\"></stop><stop offset=\"1\" stop-color=\"#5E9970\"></stop></radialGradient><radialGradient id=\"gLwhite\" cx=\"0.36\" cy=\"0.3\" r=\"0.78\"><stop offset=\"0\" stop-color=\"#FFFFFF\"></stop><stop offset=\"0.55\" stop-color=\"#F4F1E8\"></stop><stop offset=\"1\" stop-color=\"#BDB5A2\"></stop></radialGradient><radialGradient id=\"gLsage\" cx=\"0.36\" cy=\"0.3\" r=\"0.78\"><stop offset=\"0\" stop-color=\"#F0FAF2\"></stop><stop offset=\"0.55\" stop-color=\"#A8D5B5\"></stop><stop offset=\"1\" stop-color=\"#5E9970\"></stop></radialGradient></defs><path data-k=\"s0\" d=\"M180 600 L105 232\" fill=\"none\" stroke=\"#C9A04F\" stroke-width=\"1.8\"></path><path data-k=\"s1\" d=\"M180 600 L215 189\" fill=\"none\" stroke=\"#C9A04F\" stroke-width=\"1.8\"></path><path data-k=\"s2\" d=\"M180 600 L150 346\" fill=\"none\" stroke=\"#C9A04F\" stroke-width=\"1.8\"></path><path data-k=\"s3\" d=\"M180 600 L265 314\" fill=\"none\" stroke=\"#C9A04F\" stroke-width=\"1.8\"></path><path data-k=\"s4\" d=\"M180 600 L80 418\" fill=\"none\" stroke=\"#C9A04F\" stroke-width=\"1.8\"></path><g data-k=\"b4\" transform=\"translate(80 370) scale(0.78)\"><path d=\"M0 -60 C33 -60 52 -35 52 -7 C52 21 31 45 7 54 C3 55.5 -3 55.5 -7 54 C-31 45 -52 21 -52 -7 C-52 -35 -33 -60 0 -60 Z\" fill=\"url(#gLsage)\" filter=\"url(#shL)\" stroke=\"#1F3D2B\" stroke-opacity=\"0.28\" stroke-width=\"0.8\" vector-effect=\"non-scaling-stroke\"></path><ellipse cx=\"-22\" cy=\"-30\" rx=\"9\" ry=\"16\" transform=\"rotate(32 -22 -30)\" fill=\"#FFFFFF\" opacity=\"0.75\"></ellipse><circle cx=\"-12\" cy=\"-46\" r=\"3.2\" fill=\"#FFFFFF\" opacity=\"0.8\"></circle><path d=\"M-5 58 Q0 53 5 58 L3.5 63 Q0 65 -3.5 63 Z\" fill=\"#14281C\"></path></g><g data-k=\"b2\" transform=\"translate(150 290) scale(0.9)\"><path d=\"M0 -60 C33 -60 52 -35 52 -7 C52 21 31 45 7 54 C3 55.5 -3 55.5 -7 54 C-31 45 -52 21 -52 -7 C-52 -35 -33 -60 0 -60 Z\" fill=\"url(#gLcream)\" filter=\"url(#shL)\" stroke=\"#1F3D2B\" stroke-opacity=\"0.28\" stroke-width=\"0.8\" vector-effect=\"non-scaling-stroke\"></path><ellipse cx=\"-22\" cy=\"-30\" rx=\"9\" ry=\"16\" transform=\"rotate(32 -22 -30)\" fill=\"#FFFFFF\" opacity=\"0.75\"></ellipse><circle cx=\"-12\" cy=\"-46\" r=\"3.2\" fill=\"#FFFFFF\" opacity=\"0.8\"></circle><path d=\"M-5 58 Q0 53 5 58 L3.5 63 Q0 65 -3.5 63 Z\" fill=\"#14281C\"></path></g><g data-k=\"b3\" transform=\"translate(265 255) scale(0.95)\"><path d=\"M0 -60 C33 -60 52 -35 52 -7 C52 21 31 45 7 54 C3 55.5 -3 55.5 -7 54 C-31 45 -52 21 -52 -7 C-52 -35 -33 -60 0 -60 Z\" fill=\"url(#gLwhite)\" filter=\"url(#shL)\" stroke=\"#1F3D2B\" stroke-opacity=\"0.28\" stroke-width=\"0.8\" vector-effect=\"non-scaling-stroke\"></path><ellipse cx=\"-22\" cy=\"-30\" rx=\"9\" ry=\"16\" transform=\"rotate(32 -22 -30)\" fill=\"#FFFFFF\" opacity=\"0.75\"></ellipse><circle cx=\"-12\" cy=\"-46\" r=\"3.2\" fill=\"#FFFFFF\" opacity=\"0.8\"></circle><path d=\"M-5 58 Q0 53 5 58 L3.5 63 Q0 65 -3.5 63 Z\" fill=\"#14281C\"></path></g><g data-k=\"b0\" transform=\"translate(105 170) scale(1.0)\"><path d=\"M0 -60 C33 -60 52 -35 52 -7 C52 21 31 45 7 54 C3 55.5 -3 55.5 -7 54 C-31 45 -52 21 -52 -7 C-52 -35 -33 -60 0 -60 Z\" fill=\"url(#gLwhite)\" filter=\"url(#shL)\" stroke=\"#1F3D2B\" stroke-opacity=\"0.28\" stroke-width=\"0.8\" vector-effect=\"non-scaling-stroke\"></path><ellipse cx=\"-22\" cy=\"-30\" rx=\"9\" ry=\"16\" transform=\"rotate(32 -22 -30)\" fill=\"#FFFFFF\" opacity=\"0.75\"></ellipse><circle cx=\"-12\" cy=\"-46\" r=\"3.2\" fill=\"#FFFFFF\" opacity=\"0.8\"></circle><path d=\"M-5 58 Q0 53 5 58 L3.5 63 Q0 65 -3.5 63 Z\" fill=\"#14281C\"></path></g><g data-k=\"b1\" transform=\"translate(215 120) scale(1.12)\"><path d=\"M0 52 C-40 26 -60 4 -60 -19 C-60 -41 -44 -55 -27 -55 C-13 -55 -4 -47 0 -37 C4 -47 13 -55 27 -55 C44 -55 60 -41 60 -19 C60 4 40 26 0 52 Z\" fill=\"url(#gLgreen)\" filter=\"url(#shL)\" stroke=\"#1F3D2B\" stroke-opacity=\"0.28\" stroke-width=\"0.8\" vector-effect=\"non-scaling-stroke\"></path><ellipse cx=\"-34\" cy=\"-30\" rx=\"8\" ry=\"13\" transform=\"rotate(35 -34 -30)\" fill=\"#FFFFFF\" opacity=\"0.7\"></ellipse><circle cx=\"28\" cy=\"-38\" r=\"3\" fill=\"#FFFFFF\" opacity=\"0.6\"></circle><path d=\"M-5 55 Q0 50 5 55 L3.5 60 Q0 62 -3.5 60 Z\" fill=\"#14281C\"></path></g></svg>";
  const SVG_R = "<svg data-k=\"svgR\" viewBox=\"0 0 360 620\" aria-hidden=\"true\" class=\"bunch bunch-R\"><defs><filter id=\"shR\" x=\"-40%\" y=\"-30%\" width=\"180%\" height=\"170%\"><feDropShadow dx=\"0\" dy=\"7\" stdDeviation=\"5\" flood-color=\"#0E1F15\" flood-opacity=\"0.38\"></feDropShadow></filter><radialGradient id=\"gRgreen\" cx=\"0.36\" cy=\"0.3\" r=\"0.78\"><stop offset=\"0\" stop-color=\"#F0FAF2\"></stop><stop offset=\"0.55\" stop-color=\"#A8D5B5\"></stop><stop offset=\"1\" stop-color=\"#5E9970\"></stop></radialGradient><radialGradient id=\"gRcream\" cx=\"0.36\" cy=\"0.3\" r=\"0.78\"><stop offset=\"0\" stop-color=\"#F0FAF2\"></stop><stop offset=\"0.55\" stop-color=\"#A8D5B5\"></stop><stop offset=\"1\" stop-color=\"#5E9970\"></stop></radialGradient><radialGradient id=\"gRwhite\" cx=\"0.36\" cy=\"0.3\" r=\"0.78\"><stop offset=\"0\" stop-color=\"#FFFFFF\"></stop><stop offset=\"0.55\" stop-color=\"#F4F1E8\"></stop><stop offset=\"1\" stop-color=\"#BDB5A2\"></stop></radialGradient><radialGradient id=\"gRsage\" cx=\"0.36\" cy=\"0.3\" r=\"0.78\"><stop offset=\"0\" stop-color=\"#F0FAF2\"></stop><stop offset=\"0.55\" stop-color=\"#A8D5B5\"></stop><stop offset=\"1\" stop-color=\"#5E9970\"></stop></radialGradient></defs><path data-k=\"s5\" d=\"M180 600 L255 232\" fill=\"none\" stroke=\"#C9A04F\" stroke-width=\"1.8\"></path><path data-k=\"s6\" d=\"M180 600 L140 189\" fill=\"none\" stroke=\"#C9A04F\" stroke-width=\"1.8\"></path><path data-k=\"s7\" d=\"M180 600 L210 346\" fill=\"none\" stroke=\"#C9A04F\" stroke-width=\"1.8\"></path><path data-k=\"s8\" d=\"M180 600 L95 314\" fill=\"none\" stroke=\"#C9A04F\" stroke-width=\"1.8\"></path><path data-k=\"s9\" d=\"M180 600 L280 418\" fill=\"none\" stroke=\"#C9A04F\" stroke-width=\"1.8\"></path><g data-k=\"b9\" transform=\"translate(280 370) scale(0.78)\"><path d=\"M0 -60 C33 -60 52 -35 52 -7 C52 21 31 45 7 54 C3 55.5 -3 55.5 -7 54 C-31 45 -52 21 -52 -7 C-52 -35 -33 -60 0 -60 Z\" fill=\"url(#gRwhite)\" filter=\"url(#shR)\" stroke=\"#1F3D2B\" stroke-opacity=\"0.28\" stroke-width=\"0.8\" vector-effect=\"non-scaling-stroke\"></path><ellipse cx=\"-22\" cy=\"-30\" rx=\"9\" ry=\"16\" transform=\"rotate(32 -22 -30)\" fill=\"#FFFFFF\" opacity=\"0.75\"></ellipse><circle cx=\"-12\" cy=\"-46\" r=\"3.2\" fill=\"#FFFFFF\" opacity=\"0.8\"></circle><path d=\"M-5 58 Q0 53 5 58 L3.5 63 Q0 65 -3.5 63 Z\" fill=\"#14281C\"></path></g><g data-k=\"b7\" transform=\"translate(210 290) scale(0.9)\"><path d=\"M0 -60 C33 -60 52 -35 52 -7 C52 21 31 45 7 54 C3 55.5 -3 55.5 -7 54 C-31 45 -52 21 -52 -7 C-52 -35 -33 -60 0 -60 Z\" fill=\"url(#gRgreen)\" filter=\"url(#shR)\" stroke=\"#1F3D2B\" stroke-opacity=\"0.28\" stroke-width=\"0.8\" vector-effect=\"non-scaling-stroke\"></path><ellipse cx=\"-22\" cy=\"-30\" rx=\"9\" ry=\"16\" transform=\"rotate(32 -22 -30)\" fill=\"#FFFFFF\" opacity=\"0.75\"></ellipse><circle cx=\"-12\" cy=\"-46\" r=\"3.2\" fill=\"#FFFFFF\" opacity=\"0.8\"></circle><path d=\"M-5 58 Q0 53 5 58 L3.5 63 Q0 65 -3.5 63 Z\" fill=\"#14281C\"></path></g><g data-k=\"b8\" transform=\"translate(95 255) scale(0.95)\"><path d=\"M0 -60 C33 -60 52 -35 52 -7 C52 21 31 45 7 54 C3 55.5 -3 55.5 -7 54 C-31 45 -52 21 -52 -7 C-52 -35 -33 -60 0 -60 Z\" fill=\"url(#gRsage)\" filter=\"url(#shR)\" stroke=\"#1F3D2B\" stroke-opacity=\"0.28\" stroke-width=\"0.8\" vector-effect=\"non-scaling-stroke\"></path><ellipse cx=\"-22\" cy=\"-30\" rx=\"9\" ry=\"16\" transform=\"rotate(32 -22 -30)\" fill=\"#FFFFFF\" opacity=\"0.75\"></ellipse><circle cx=\"-12\" cy=\"-46\" r=\"3.2\" fill=\"#FFFFFF\" opacity=\"0.8\"></circle><path d=\"M-5 58 Q0 53 5 58 L3.5 63 Q0 65 -3.5 63 Z\" fill=\"#14281C\"></path></g><g data-k=\"b5\" transform=\"translate(255 170) scale(1.0)\"><path d=\"M0 -60 C33 -60 52 -35 52 -7 C52 21 31 45 7 54 C3 55.5 -3 55.5 -7 54 C-31 45 -52 21 -52 -7 C-52 -35 -33 -60 0 -60 Z\" fill=\"url(#gRcream)\" filter=\"url(#shR)\" stroke=\"#1F3D2B\" stroke-opacity=\"0.28\" stroke-width=\"0.8\" vector-effect=\"non-scaling-stroke\"></path><ellipse cx=\"-22\" cy=\"-30\" rx=\"9\" ry=\"16\" transform=\"rotate(32 -22 -30)\" fill=\"#FFFFFF\" opacity=\"0.75\"></ellipse><circle cx=\"-12\" cy=\"-46\" r=\"3.2\" fill=\"#FFFFFF\" opacity=\"0.8\"></circle><path d=\"M-5 58 Q0 53 5 58 L3.5 63 Q0 65 -3.5 63 Z\" fill=\"#14281C\"></path></g><g data-k=\"b6\" transform=\"translate(140 120) scale(1.12)\"><path d=\"M0 52 C-40 26 -60 4 -60 -19 C-60 -41 -44 -55 -27 -55 C-13 -55 -4 -47 0 -37 C4 -47 13 -55 27 -55 C44 -55 60 -41 60 -19 C60 4 40 26 0 52 Z\" fill=\"url(#gRwhite)\" filter=\"url(#shR)\" stroke=\"#1F3D2B\" stroke-opacity=\"0.28\" stroke-width=\"0.8\" vector-effect=\"non-scaling-stroke\"></path><ellipse cx=\"-34\" cy=\"-30\" rx=\"8\" ry=\"13\" transform=\"rotate(35 -34 -30)\" fill=\"#FFFFFF\" opacity=\"0.7\"></ellipse><circle cx=\"28\" cy=\"-38\" r=\"3\" fill=\"#FFFFFF\" opacity=\"0.6\"></circle><path d=\"M-5 55 Q0 50 5 55 L3.5 60 Q0 62 -3.5 60 Z\" fill=\"#14281C\"></path></g></svg>";
  const CSS = `
    :host{display:block;position:relative;width:100%;height:100%;pointer-events:none;overflow:visible}
    .bunch{position:absolute;bottom:0;width:clamp(190px,26vw,380px);height:auto;aspect-ratio:360/620;overflow:visible}
    .bunch-L{left:max(-20px,calc(50% - 720px))}
    .bunch-R{right:max(-20px,calc(50% - 720px))}
    @media (max-width:760px){.bunch{width:min(38vw,180px)}.bunch-L{left:-12px}.bunch-R{right:-12px}}
  `;
  const REST = [[105,170,1.0],[215,120,1.12],[150,290,0.9],[265,255,0.95],[80,370,0.78],[255,170,1.0],[140,120,1.12],[210,290,0.9],[95,255,0.95],[280,370,0.78]];
  const ORDER = [3,7,0,5,9,1,8,4,2,6];

  class MaieBalloons extends HTMLElement {
    connectedCallback() {
      if (this._on) return;
      this._on = true;
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = '<style>' + CSS + '</style>' + SVG_L + SVG_R;
      this.E = {};
      root.querySelectorAll('[data-k]').forEach((el) => { this.E[el.getAttribute('data-k')] = el; });
      this.K = { x: 180, y: 600 };
      this.balls = REST.map((b, i) => ({
        i, side: i < 5 ? 'svgL' : 'svgR', dir: i < 5 ? -1 : 1, rx: b[0], ry: b[1], s: b[2], x: b[0], y: b[1],
        vx: 0, vy: 0, ph: i * 1.7, len: Math.hypot(b[0] - 180, b[1] - 600), cut: 0.03 + ORDER[i] * 0.055,
        free: false, fx: 0, fy: 0, fvy: 0, snap: 0
      }));
      this.mouse = null; this.boop = null;
      this.still = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      this._move = (e) => {
        const p = e.touches ? e.touches[0] : e; if (!p) return;
        const r = this.getBoundingClientRect();
        if (p.clientY < r.top || p.clientY > r.bottom) { this.mouse = null; return; }
        const m = this.mouse, sp = m ? Math.hypot(p.clientX - m.x, p.clientY - m.y) : 0;
        this.mouse = { x: p.clientX, y: p.clientY, sp: Math.min(Math.max(sp, m ? m.sp : 0), 60) };
      };
      this._down = (e) => { const r = this.getBoundingClientRect(); if (e.clientY >= r.top && e.clientY <= r.bottom) this.boop = { x: e.clientX, y: e.clientY }; };
      this._leave = () => { this.mouse = null; };
      window.addEventListener('pointermove', this._move, { passive: true });
      window.addEventListener('touchmove', this._move, { passive: true });
      window.addEventListener('pointerdown', this._down, { passive: true });
      document.addEventListener('mouseleave', this._leave);
      const loop = (t) => { this.step(t / 1000); this.raf = requestAnimationFrame(loop); };
      this.raf = requestAnimationFrame(loop);
    }
    disconnectedCallback() {
      cancelAnimationFrame(this.raf);
      window.removeEventListener('pointermove', this._move);
      window.removeEventListener('touchmove', this._move);
      window.removeEventListener('pointerdown', this._down);
      document.removeEventListener('mouseleave', this._leave);
      this._on = false;
    }
    toLocal(svg, x, y) {
      const m = svg.getScreenCTM(); if (!m) return null;
      const v = m.inverse();
      return { x: v.a * x + v.c * y + v.e, y: v.b * x + v.d * y + v.f };
    }
    step(t) {
      const E = this.E, K = this.K, idle = this.still ? 0 : 1;
      // Once the hero is scrolled off screen, park: hide the bunches and stop touching the page at all,
      // so nothing changes while the visitor reads further down (this caused jumps on iPhone Safari).
      const box = this.getBoundingClientRect();
      const away = box.bottom < 0 || box.top > window.innerHeight;
      if (away !== this._away) { this._away = away; this.shadowRoot.querySelectorAll('svg').forEach((s) => { s.style.visibility = away ? 'hidden' : ''; }); }
      if (away) return;
      let prog = -1;
      if (!this.still) {
        const h = this.getBoundingClientRect();
        // Phones: the bunches sit at the bottom of the hero, so hold on to them until the visitor has scrolled
        // a third of the way, then let them go over the rest, so the stripes never sit empty on screen.
        prog = window.innerWidth <= 760 ? (-h.top - h.height * 0.3) / (h.height * 0.55) : -h.top / (h.height * 0.6);
      }
    const local = {};
    ['svgL', 'svgR'].forEach((s) => {
      if (!E[s]) return;
      local[s] = {
        m: this.mouse ? this.toLocal(E[s], this.mouse.x, this.mouse.y) : null,
        b: this.boop ? this.toLocal(E[s], this.boop.x, this.boop.y) : null
      };
    });
    this.boop = null;
    const sp = this.mouse ? this.mouse.sp : 0;
    if (this.mouse) this.mouse.sp *= 0.9;
    for (const b of this.balls) {
      const lc = local[b.side];
      if (!lc) continue;
      const tx = b.rx + Math.sin(t * 0.8 + b.ph) * 7 * idle;
      const ty = b.ry + Math.sin(t * 1.1 + b.ph * 1.3) * 5 * idle;
      b.vx += (tx - b.x) * 0.016;
      b.vy += (ty - b.y) * 0.016;
      if (lc.m) {
        const dx = b.x - lc.m.x, dy = b.y - lc.m.y, d = Math.hypot(dx, dy) || 1, R = 70 * b.s + 50;
        if (d < R) { const f = 1 - d / R, k = f * f * (0.7 + sp * 0.07); b.vx += (dx / d) * k; b.vy += (dy / d) * k; }
      }
      if (lc.b) {
        const dx = b.x - lc.b.x, dy = b.y - lc.b.y, d = Math.hypot(dx, dy) || 1, R = 180;
        if (d < R) { const k = (1 - d / R) * 11; b.vx += (dx / d) * k; b.vy += (dy / d) * k - 2; }
      }
    }
    for (let i = 0; i < this.balls.length; i++) for (let j = i + 1; j < this.balls.length; j++) {
      const a = this.balls[i], c = this.balls[j];
      if (a.side !== c.side) continue;
      const dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy) || 1, min = 46 * (a.s + c.s);
      if (d < min) { const k = (min - d) * 0.03; a.vx -= (dx / d) * k; a.vy -= (dy / d) * k; c.vx += (dx / d) * k; c.vy += (dy / d) * k; }
    }
    for (const b of this.balls) {
      b.vx *= 0.93; b.vy *= 0.93; b.x += b.vx; b.y += b.vy;
      const dx = b.x - K.x, dy = b.y - K.y, d = Math.hypot(dx, dy) || 1, max = b.len * 1.03;
      if (d > max) {
        b.x = K.x + (dx / d) * max; b.y = K.y + (dy / d) * max;
        const nx = dx / d, ny = dy / d, vn = b.vx * nx + b.vy * ny;
        if (vn > 0) { b.vx -= vn * nx; b.vy -= vn * ny; }
      }
      const gone = prog > b.cut;
      if (gone) {
        if (!b.free) { b.free = true; b.fvy = -2.5; b.snap = 1; }
        b.fvy = Math.max(b.fvy - 0.16, -11);
        b.fy = Math.max(b.fy + b.fvy, -1400);   // stop once well off the top
        b.fx = Math.max(-400, Math.min(400, b.fx + Math.sin(t * 1.6 + b.ph) * 0.9 + b.dir * 0.35));
      } else {
        b.free = false;
        b.fy *= 0.86; b.fx *= 0.86;
        if (Math.abs(b.fy) < 0.5) b.fy = 0;
      }
      b.snap *= 0.9;
      const px = b.x + b.fx, py = b.y + b.fy;
      const loose = gone || b.fy < -24;
      let ang = loose ? Math.sin(t * 2 + b.ph) * 10 + b.fx * 0.02 : Math.atan2(px - K.x, K.y - py) * 57.3 * 0.8 + b.vx * 2;
      ang = Math.max(-45, Math.min(45, ang));
      const body = E['b' + b.i], str = E['s' + b.i];
      if (!body || !str) continue;
      body.setAttribute('transform', 'translate(' + px.toFixed(1) + ' ' + py.toFixed(1) + ') rotate(' + ang.toFixed(1) + ') scale(' + b.s + ')');
      const ar = ang / 57.3, tl = 63 * b.s;
      const ex = px - Math.sin(ar) * tl, ey = py + Math.cos(ar) * tl;
      let path;
      if (loose) {
        const tail = b.len * 0.45, sw = Math.sin(t * 2.4 + b.ph) * 16;
        const tx = ex + sw * 0.6 - b.fvy * 0.8 * b.dir, ty = ey + tail;
        path = 'M' + ex.toFixed(1) + ' ' + ey.toFixed(1) + ' Q' + (ex - sw).toFixed(1) + ' ' + (ey + tail * 0.5 + b.snap * 30).toFixed(1) + ' ' + tx.toFixed(1) + ' ' + ty.toFixed(1);
      } else {
        const cx = (K.x + ex) / 2 - b.vx * 8 + Math.sin(t * 1.7 + b.ph) * 4 * idle;
        const cy = (K.y + ey) / 2;
        path = 'M' + K.x + ' ' + K.y + ' Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1);
      }
      str.setAttribute('d', path);
    }
  }
  }
  if (!customElements.get('maie-balloons')) customElements.define('maie-balloons', MaieBalloons);
})();
