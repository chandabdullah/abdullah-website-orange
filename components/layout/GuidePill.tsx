'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useSite } from '@/components/SiteProvider';
import { tour } from '@/content/pages';
import { site } from '@/content/site';
import { Eyes, PlayIcon } from './Icons';

const STEP_MS = 6500;
const RING = 2 * Math.PI * 14;

/**
 * The black pill at the top. Shows the current section and scroll progress.
 * Hover (or focus) opens a small menu; "Take the tour" turns it into the guided tour.
 */
export function GuidePill() {
  const { touring, setTouring, snd, setRule, peek, prefs, numbersOpen } = useSite();
  const [open, setOpen] = useState(false);
  const [chapter, setChapter] = useState('Intro');
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const ringRef = useRef<SVGCircleElement>(null);
  const closeT = useRef<ReturnType<typeof setTimeout>>(undefined);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const stepStart = useRef(0);
  const stepLeft = useRef(STEP_MS);
  const hl = useRef<Element | null>(null);
  const playBtn = useRef<HTMLButtonElement>(null);

  // Section label + progress ring follow the scroll.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const pr = max > 0 ? scrollY / max : 0;
      if (ringRef.current) ringRef.current.style.strokeDashoffset = String(RING * (1 - pr));
      let cur = 'Intro';
      document.querySelectorAll<HTMLElement>('[data-chap]').forEach((s) => { if (s.getBoundingClientRect().top <= innerHeight * 0.4) cur = s.dataset.chap || cur; });
      setChapter(cur);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  const go = useCallback((el: Element, block: ScrollLogicalPosition) => {
    el.scrollIntoView({ behavior: prefs.motion ? 'smooth' : 'auto', block });
  }, [prefs.motion]);

  const clearHl = () => { hl.current?.classList.remove('tour-hl'); hl.current = null; };

  // Show a stop: switch tab if needed, scroll to it, highlight it.
  const show = useCallback((i: number) => {
    const s = tour[i];
    if (s.rule !== undefined) setRule(s.rule);
    clearHl();
    requestAnimationFrame(() => {
      const el = document.querySelector(s.sel);
      if (!el) return;
      if (s.sel === '#top') { go(el, 'start'); return; }
      el.classList.add('tour-hl');
      hl.current = el;
      go(el, (el as HTMLElement).offsetHeight > innerHeight * 0.6 ? 'start' : 'center');
    });
    snd('whoosh');
  }, [go, setRule, snd]);

  const schedule = useCallback((ms: number) => {
    clearTimeout(timer.current);
    stepLeft.current = ms;
    stepStart.current = Date.now();
    timer.current = setTimeout(() => setStep((s) => (s < tour.length - 1 ? s + 1 : -1)), ms);
  }, []);

  // Start / stop the tour when `touring` changes (the hero button can start it too).
  useEffect(() => {
    if (touring) {
      setOpen(false);
      setPaused(false);
      setStep(0);
      setTimeout(() => playBtn.current?.focus(), 60);
    } else {
      clearTimeout(timer.current);
      clearHl();
    }
  }, [touring]);

  // Each step: show it and time the next one. A step of -1 means the tour ended.
  useEffect(() => {
    if (!touring) return;
    if (step < 0) { setTouring(false); return; }
    const el = document.querySelector(tour[step].sel) as HTMLElement | null;
    if (tour[step].rule === undefined && (!el || el.offsetParent === null) && tour[step].sel !== '#top') {
      setStep(step < tour.length - 1 ? step + 1 : -1);
      return;
    }
    show(step);
    if (!paused) schedule(STEP_MS);
    return () => clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, touring]);

  const pausedRef = useRef(false);
  pausedRef.current = paused;
  const togglePause = () => {
    if (!pausedRef.current) { clearTimeout(timer.current); stepLeft.current -= Date.now() - stepStart.current; }
    else schedule(Math.max(400, stepLeft.current));
    setPaused(!pausedRef.current);
    snd('tick');
  };

  // Pause the tour while the pop-up is open.
  useEffect(() => {
    if (numbersOpen && touring && !pausedRef.current) togglePause();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [numbersOpen]);

  // Escape ends the tour or closes the menu (dialogs handle Escape first).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      if (touring) setTouring(false); else setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [touring, setTouring]);

  const openMenu = (on: boolean) => {
    if (touring) return;
    clearTimeout(closeT.current);
    if (on) setOpen(true); else closeT.current = setTimeout(() => setOpen(false), 220);
  };

  const s = tour[Math.max(0, step)];
  const label = touring ? `Stop ${step + 1} of ${tour.length}` : chapter;
  const sub = touring ? s.t : peek || (open ? `Abdullah's guide · ${chapter}` : "Ember · Abdullah's guide");

  return (
    <div className="pill-wrap">
      <div
        className={`pill${open ? ' open' : ''}${touring ? ' touring' : ''}${paused ? ' paused' : ''}${peek ? ' peek' : ''}`}
        tabIndex={0}
        role="group"
        aria-label="Ember, your guide to this page"
        onMouseEnter={() => openMenu(true)}
        onMouseLeave={() => openMenu(false)}
        onFocus={() => openMenu(true)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) openMenu(false); }}
      >
        <div className="pill-head" onClick={() => { if (!touring) setOpen((o) => !o); }}>
          <Eyes />
          <span className="pill-txt">
            <span className="pill-label">{label}</span>
            <span className="pill-sub">{sub}</span>
          </span>
          <svg className="pill-ring" viewBox="0 0 36 36" aria-hidden="true">
            <circle cx="18" cy="18" r="14" className="bg" />
            <circle ref={ringRef} cx="18" cy="18" r="14" className="fg" style={{ strokeDasharray: RING }} />
          </svg>
          <button className="pill-x" aria-label="End the tour" onClick={(e) => { e.stopPropagation(); setTouring(false); }}>×</button>
        </div>

        <div className="pill-body" id="pillMenu" hidden={touring}>
          <p className="pill-p">Hover anything that looks alive, or let me walk you through it.</p>
          <div className="pill-btns">
            <button className="pbtn ember" onClick={() => { setTouring(true); snd('ping'); }}><PlayIcon size={13} />Take the tour</button>
            <a className="pbtn sec" href="#work">See the work</a>
            <a className="pbtn sec" href={`mailto:${site.email}`}>Email</a>
          </div>
        </div>

        <div className="pill-body" id="pillTour" hidden={!touring}>
          <div className="segs" style={{ ['--dur' as string]: `${STEP_MS / 1000}s` }}>
            {tour.map((_, j) => (
              <i key={`${j}-${j === step ? step : ''}`} className={j < step ? 'done' : j === step ? 'cur' : ''} />
            ))}
          </div>
          <p className="pill-p tour-text" aria-live="polite">{s.x}</p>
          <div className="tour-ctrl">
            <button className="tc" aria-label="Previous stop" onClick={() => setStep((v) => Math.max(0, v - 1))}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="m14.5 6-6 6 6 6" /></svg>
            </button>
            <button ref={playBtn} className="tc main" aria-label={paused ? 'Resume the tour' : 'Pause the tour'} onClick={togglePause}>
              <svg className="i-pause" viewBox="0 0 24 24" width="18" height="18"><rect x="7" y="5" width="3.6" height="14" rx="1" fill="currentColor" /><rect x="13.4" y="5" width="3.6" height="14" rx="1" fill="currentColor" /></svg>
              <svg className="i-play" viewBox="0 0 24 24" width="18" height="18"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
            </button>
            <button className="tc" aria-label="Next stop" onClick={() => setStep((v) => (v < tour.length - 1 ? v + 1 : -1))}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="m9.5 6 6 6-6 6" /></svg>
            </button>
            <a className="pbtn ember ask" href={`mailto:${site.email}?subject=${encodeURIComponent('Question about: ' + s.t)}`}>Ask about this</a>
          </div>
        </div>
      </div>
    </div>
  );
}
