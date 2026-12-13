'use client';

import { useEffect, useRef } from 'react';
import { useSite } from '@/components/SiteProvider';
import { VenomEngine } from '@/lib/venom';

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/**
 * Everything that follows the mouse, in one place:
 * pupils ([data-pupil]), the large pointer ring, and the venom slime on [data-goo] buttons.
 * Works on plain DOM for speed; no React re-render per mouse move.
 */
export function PointerEffects() {
  const { prefs, numbersOpen } = useSite();
  const canvas = useRef<HTMLCanvasElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const ringLabel = useRef<HTMLSpanElement>(null);
  const gooG = useRef<SVGGElement>(null);
  const state = useRef({ prefs, numbersOpen });
  state.current = { prefs, numbersOpen };

  useEffect(() => {
    document.body.classList.toggle('modal-venom', numbersOpen);
  }, [numbersOpen]);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const venom = canvas.current ? new VenomEngine(canvas.current, fine) : null;
    let mx = -999, my = -999, raf = 0, svgLoop = 0;
    let svgTarget: HTMLElement | null = null;

    const nearestGoo = (R: number) => {
      let best: HTMLElement | null = null, bd = R;
      const scope: ParentNode = state.current.numbersOpen ? document.getElementById('numbers') || document : document;
      scope.querySelectorAll<HTMLElement>('[data-goo]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (!r.width || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return;
        const d = Math.hypot(Math.max(r.left - mx, 0, mx - r.right), Math.max(r.top - my, 0, my - r.bottom));
        if (d < bd) { bd = d; best = el; }
      });
      return best as HTMLElement | null;
    };

    const clearSvg = () => {
      if (gooG.current) gooG.current.innerHTML = '';
      svgTarget?.classList.remove('inked');
      svgTarget = null;
      cancelAnimationFrame(svgLoop);
      svgLoop = 0;
    };

    // SVG fallback for browsers without WebGL2.
    const drawSvg = () => {
      svgLoop = 0;
      if (!svgTarget || !gooG.current) return;
      const r = svgTarget.getBoundingClientRect();
      const d = Math.hypot(Math.max(r.left - mx, 0, mx - r.right), Math.max(r.top - my, 0, my - r.bottom));
      if (d > 180) { clearSvg(); return; }
      const p = 1 - d / 180, t = performance.now() / 1000, f = (n: number) => n.toFixed(1);
      const above = my < r.top, below = my > r.bottom, ex = clamp(mx, r.left + 16, r.right - 16);
      let ink = '';
      for (let i = 0; i < 9; i++) {
        const s = i - 4;
        let bx: number, by: number;
        if (above || below) { bx = clamp(ex + s * 19, r.left + 10, r.right - 10); by = above ? r.top + 3 : r.bottom - 3; }
        else { bx = mx < r.left ? r.left + 3 : r.right - 3; by = clamp(my + s * 5, r.top + 6, r.bottom - 6); }
        const reach = 0.4 + 0.55 * p;
        const tx = bx + (mx - bx) * reach + Math.sin(t * 2.2 + i * 1.3) * 12 * (1.1 - p);
        const ty = by + (my - by) * reach + Math.cos(t * 1.9 + i) * 12 * (1.1 - p);
        const w = (3 + 6 * p) * (i % 2 ? 0.7 : 1), vx = tx - bx, vy = ty - by, L = Math.hypot(vx, vy) || 1, nx = -vy / L, ny = vx / L;
        const wob = Math.sin(t * 3.1 + i * 1.7) * (8 + L * 0.14);
        ink += `<path d="M${f(bx)},${f(by)} C${f(bx + vx * 0.33 + nx * wob)},${f(by + vy * 0.33 + ny * wob)} ${f(bx + vx * 0.68 - nx * wob * 0.7)},${f(by + vy * 0.68 - ny * wob * 0.7)} ${f(tx)},${f(ty)}" stroke="#060607" stroke-width="${f(w)}" stroke-linecap="round" fill="none"/><circle cx="${f(tx)}" cy="${f(ty)}" r="${f(w * 0.75)}" fill="#060607"/>`;
      }
      gooG.current.innerHTML = ink;
      svgLoop = requestAnimationFrame(drawSvg);
    };

    const goo = () => {
      const el = nearestGoo(220);
      const { motion } = state.current.prefs;
      if (venom?.ok && motion) { venom.mx = mx; venom.my = my; venom.target(el); return; }
      if (venom?.ok) venom.stop();
      if (!el) { if (svgTarget) clearSvg(); return; }
      if (svgTarget && svgTarget !== el) svgTarget.classList.remove('inked');
      svgTarget = el;
      el.classList.add('inked');
      if (!motion) { if (gooG.current) gooG.current.innerHTML = ''; return; }
      if (!svgLoop) svgLoop = requestAnimationFrame(drawSvg);
    };

    const frame = () => {
      raf = 0;
      const { mascot, ptr } = state.current.prefs;
      if (mascot) {
        document.querySelectorAll<HTMLElement | SVGElement>('[data-pupil]').forEach((p) => {
          const ref = (p.dataset.ref === 'prev' ? p.previousElementSibling : p.parentElement) as Element | null;
          if (!ref) return;
          const r = ref.getBoundingClientRect();
          if (!r.width) return;
          const dx = mx - (r.left + r.width / 2), dy = my - (r.top + r.height / 2), d = Math.hypot(dx, dy) || 1;
          const max = Number(p.dataset.max) || 4, k = Math.min(1, d / 160);
          p.style.transform = `translate(${(dx / d) * max * k}px,${(dy / d) * max * k}px)`;
        });
      }
      if (ptr && ring.current && ringLabel.current) {
        ring.current.style.transform = `translate(${mx}px,${my}px)`;
        const el = document.elementFromPoint(mx, my);
        const t = el?.closest('a,button,input');
        ringLabel.current.textContent = t ? (t.getAttribute('aria-label') || t.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 28) : '';
      }
      goo();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onScroll = () => { if (mx > -999 && !raf) raf = requestAnimationFrame(frame); };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    const blink = setInterval(() => {
      const { motion, mascot } = state.current.prefs;
      if (!motion || !mascot) return;
      document.querySelectorAll('.eyes').forEach((e) => { e.classList.add('blink'); setTimeout(() => e.classList.remove('blink'), 130); });
    }, 4200);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      clearInterval(blink);
      cancelAnimationFrame(raf);
      clearSvg();
      venom?.destroy();
    };
  }, []);

  // Reset pupils when Ember is switched off; stop the slime when motion is off.
  useEffect(() => {
    if (!prefs.mascot) document.querySelectorAll<HTMLElement>('[data-pupil]').forEach((p) => (p.style.transform = ''));
  }, [prefs.mascot]);

  return (
    <>
      <canvas ref={canvas} className="venom-canvas" aria-hidden="true" />
      <svg className="goo-svg" aria-hidden="true"><g ref={gooG} /></svg>
      <div ref={ring} className="ring" aria-hidden="true"><span ref={ringLabel} className="ring-label" /></div>
    </>
  );
}
