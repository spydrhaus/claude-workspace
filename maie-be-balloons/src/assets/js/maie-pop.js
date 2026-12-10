/* Maie-be Balloons: <maie-pop> custom element for Wix Studio.
   The page transition: a mint balloon inflates, pops into confetti, and the page opens out through a growing circle.
   Plays once each time a page loads. Included on every page by the base layout.
   It covers the screen itself (position: fixed), so its size in the editor doesn't matter.
   Self-contained: no other files needed. Skipped for visitors who have reduced motion turned on. */
(function () {
  const CSS = `
    :host{display:block;width:0;height:0}
    .pop{position:fixed;inset:0;z-index:2147483000;pointer-events:none;background:#F7EBD1;display:flex;align-items:center;justify-content:center;
}
    .pop b{position:relative;display:block;width:92px;height:110px;margin-top:-8vh;border-radius:50% 50% 48% 48% / 56% 56% 44% 44%;
      background:radial-gradient(circle at 34% 28%,#F0FAF2 0,#A8D5B5 48%,#5E9970 100%);transform-origin:50% 100%;
      animation:inflate .72s cubic-bezier(.3,1.4,.5,1) both, burst .18s .72s ease-in forwards}
    .pop b::after{content:"";position:absolute;left:50%;bottom:-7px;width:12px;height:9px;transform:translateX(-50%);background:#5E9970;clip-path:polygon(50% 0,100% 100%,0 100%)}
    .pop u{position:absolute;left:50%;top:calc(46% + 62px);width:1.5px;height:90px;background:#C9A04F;animation:popgone 0s .76s forwards}
    .pop s{position:absolute;left:50%;top:46%;width:10px;height:10px;border-radius:2px;opacity:0;animation:shard 1s .76s cubic-bezier(.2,.7,.3,1) forwards}
    @keyframes inflate{0%{transform:scale(.12,.1)}55%{transform:scale(1.05,.95)}75%{transform:scale(.97,1.04)}100%{transform:scale(1)}}
    @keyframes burst{to{transform:scale(1.35);opacity:0}}
    @keyframes shard{0%{opacity:1;transform:translate(-50%,-50%) rotate(0)}100%{opacity:0;transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) rotate(var(--t))}}
    @keyframes popgone{to{visibility:hidden}}
  `;
  const COLS = ['#2F5540', '#A8D5B5', '#C9A04F', '#FFFFFF', '#5E9970', '#F3E3C3'];
  class MaiePop extends HTMLElement {
    connectedCallback() {
      if (this._on) return;
      this._on = true;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      let shards = '';
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + 0.3, r = 110 + (i % 3) * 45;
        shards += '<s style="--x:' + Math.round(r * Math.cos(a)) + 'px;--y:' + Math.round(r * Math.sin(a)) + 'px;--t:' + ((i * 67) % 360) + 'deg;background:' + COLS[i % 6] + '"></s>';
      }
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = '<style>' + CSS + '</style><div class="pop" aria-hidden="true"><b></b><u></u>' + shards + '</div>';
      // After the pop, the page opens out through a growing circle with soft edges, eased so it starts
      // quickly and settles gently, while the cover fades. Driven frame by frame so every browser is smooth.
      const pop = root.querySelector('.pop');
      const START = 780, DUR = 1100;
      const t0 = performance.now();
      const ease = (x) => 1 - Math.pow(1 - x, 3);
      const frame = (now) => {
        const k = Math.min(Math.max((now - t0 - START) / DUR, 0), 1);
        if (k > 0) {
          const big = Math.hypot(window.innerWidth, window.innerHeight);
          const r = ease(k) * big, soft = 40 + 80 * k;
          const m = 'radial-gradient(circle at 50% 46%, transparent ' + r + 'px, #000 ' + (r + soft) + 'px)';
          pop.style.webkitMaskImage = m; pop.style.maskImage = m;
          pop.style.opacity = String(1 - Math.max(0, (k - 0.55) / 0.45));
        }
        if (k < 1) requestAnimationFrame(frame); else root.innerHTML = '';
      };
      requestAnimationFrame(frame);
    }
  }
  if (!customElements.get('maie-pop')) customElements.define('maie-pop', MaiePop);
})();
