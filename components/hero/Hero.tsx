'use client';

import { useEffect, useRef, useState } from 'react';
import { useSite } from '@/components/SiteProvider';
import { nameAlternatives, site } from '@/content/site';
import { CopyIcon, EyeIcon, PlayIcon } from '@/components/layout/Icons';
import { Mascot } from './Mascot';

/* ---------- colour chip: hover to see the hex in the pill, click to copy ---------- */
function Token() {
  const { copy, setPeek } = useSite();
  const [copied, setCopied] = useState(false);
  return (
    <div className="token-wrap">
      <button
        className={`token${copied ? ' copied' : ''}`}
        id="token"
        aria-label={`Copy the surface colour, ${site.surface}`}
        onMouseEnter={() => setPeek(`${site.surface} · surface`)}
        onMouseLeave={() => setPeek('')}
        onClick={() => { void copy(site.surface); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
      >
        <span className="tsw" aria-hidden="true" />
        <span className="t-hex">{site.surface}</span><span className="t-dot">·</span><span className="t-name">surface</span>
        <span className="t-tip" aria-hidden="true"><CopyIcon size={15} />{copied ? 'Copied' : 'Copy'}</span>
      </button>
      <span className="t-line" aria-hidden="true" />
    </div>
  );
}

/* ---------- name: hover to cycle through other titles ---------- */
function Name() {
  const { snd } = useSite();
  const [word, setWord] = useState('');
  const [n, setN] = useState(0);
  const idx = useRef(0);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const next = () => { setWord(nameAlternatives[idx.current++ % nameAlternatives.length]); setN((v) => v + 1); snd('tick'); };
  return (
    <span
      className={`nm${word ? ' alt' : ''}`}
      id="nm"
      onMouseEnter={() => { next(); clearInterval(timer.current); timer.current = setInterval(next, 1500); }}
      onMouseLeave={() => { clearInterval(timer.current); setWord(''); }}
    >
      <span className="nm-main">{site.name}</span>
      <span className="nm-alt" aria-hidden="true" key={n}>
        {[...word].map((ch, i) => <span key={i} style={{ ['--i' as string]: i }}>{ch === ' ' ? ' ' : ch}</span>)}
      </span>
    </span>
  );
}

/* ---------- dots: scattered chaos -> a clean check mark ---------- */
const DOTN = 22;
function seeded(seed: number) { let r = seed; return () => ((r = (r * 9301 + 49297) % 233280) / 233280); }
const rand = seeded(7);
const SCATTER = Array.from({ length: DOTN }, () => [rand() * 196, rand() * 156]);
const CHECK = (() => {
  const P = [[22, 90], [74, 140], [196, 20]];
  const seg = [0, 1].map((i) => Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]));
  const L = seg[0] + seg[1];
  return Array.from({ length: DOTN }, (_, k) => {
    let d = (k / (DOTN - 1)) * L, i = 0;
    if (d > seg[0]) { d -= seg[0]; i = 1; }
    const t = d / seg[i];
    return [P[i][0] + (P[i + 1][0] - P[i][0]) * t - 7, P[i][1] + (P[i + 1][1] - P[i][1]) * t - 7];
  });
})();

function Dots() {
  const { snd } = useSite();
  const [owned, setOwned] = useState(false);
  const pts = owned ? CHECK : SCATTER;
  return (
    <aside className="hero-side" aria-label="Why projects fail">
      <div className={`dots${owned ? ' owned' : ''}`} aria-hidden="true">
        {pts.map((p, i) => (
          <span key={i} style={{ transform: `translate(${p[0]}px,${p[1]}px)`, transitionDelay: `${i * 18}ms` }}>
            <i style={{ animationDelay: `${-i * 0.37}s` }} />
          </span>
        ))}
      </div>
      <p className="dots-cap">{owned ? 'Nobody owning the delivery. I own it, end to end.' : "Most projects don't fail on code."}</p>
      <button className="btn btn-secondary" onClick={() => { setOwned((o) => !o); snd(owned ? 'pop' : 'ping'); }}>
        {owned ? 'Scatter it again' : 'So what fails them?'}
      </button>
    </aside>
  );
}

/* ---------- timeline under the hero: one tick per section ---------- */
function Timeline() {
  const { snd, prefs } = useSite();
  const [chaps, setChaps] = useState<{ id: string; label: string }[]>([]);
  const [hint, setHint] = useState('');
  useEffect(() => {
    setChaps([...document.querySelectorAll<HTMLElement>('[data-chap]')].map((s) => ({ id: s.id, label: s.dataset.chap || '' })));
  }, []);
  return (
    <div className="wrap timeline">
      <div className="tl-line">
        {chaps.map((c, i) => (
          <button
            key={c.id}
            className="tl-tick"
            aria-label={`Jump to ${c.label}`}
            onMouseEnter={() => setHint(`${c.label}: click to jump in`)}
            onMouseLeave={() => setHint('')}
            onClick={() => { document.getElementById(c.id)?.scrollIntoView({ behavior: prefs.motion ? 'smooth' : 'auto' }); snd('whoosh'); }}
          >
            <span>{String(i + 1).padStart(2, '0')} · {c.label}</span>
          </button>
        ))}
      </div>
      <div className="tl-foot">
        <span className="live-wrap"><i className="live" />Ember online</span>
        <span className="mut tl-hint">{hint || 'Hover the line to read the tour, click to jump in'}</span>
        <span className="mut">Tour · 0:40</span>
      </div>
    </div>
  );
}

export function Hero() {
  const { toggleGrid, touring, setTouring, snd } = useSite();
  return (
    <section id="top" className="hero" data-chap="Intro">
      <svg className="hero-bg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g fill="none" stroke="#D9D2C8" strokeWidth="1.2" opacity=".7">
          <ellipse cx="760" cy="-40" rx="380" ry="240" /><ellipse cx="760" cy="-40" rx="520" ry="330" />
          <ellipse cx="720" cy="460" rx="900" ry="420" /><ellipse cx="720" cy="560" rx="1150" ry="560" />
        </g>
        <g stroke="#E3CFBF" strokeWidth="1.2" opacity=".8"><path d="M1040 260l120-60M300 620l140-90M980 760l60-130M120 120l110 30M1300 430l80 40" /></g>
      </svg>

      <div className="wrap hero-in">
        <div className="hero-main">
          <Token />
          <h1 className="h1">
            <span className="l1"><Name /><Mascot /></span>
            <span className="l2">turns <span className="messy">messy<svg viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true"><path d="M4 34C40 8 70 52 104 28S170 6 204 30s58 20 92-12" fill="none" stroke="#FF7A1A" strokeWidth="8" strokeLinecap="round" /></svg></span> problems</span>
            <span className="l3">into{' '}
              <span className="sel" id="sel" onClick={toggleGrid}>simple
                <span className="sel-chip" aria-hidden="true"><EyeIcon />Under the hood</span>
                <i className="hd a" /><i className="hd b" /><i className="hd c" /><i className="hd d" />
                <span className="sel-tag">Scope · v1</span>
              </span>{' '}
              <span className="hl">systems.</span>
            </span>
          </h1>

          <p className="lede">
            {site.role} at <a href={site.companyUrl} target="_blank" rel="noopener">{site.company}</a>. I plan it, staff it and ship it, then stay on it after launch. 50+ mobile apps and AI products since 2020.
          </p>

          <div className="hero-cta">
            <button className={`btn btn-primary tour${touring ? ' on' : ''}`} onClick={() => { setTouring(!touring); snd('ping'); }}>
              <span className="play"><PlayIcon /></span>
              <span className="tour-txt">{touring ? 'End the tour' : 'Take the tour'}</span>
              <span className="tdiv" aria-hidden="true" />
              <span className="tour-time">0:40</span>
            </button>
            <a className="link-arrow" href="#managed">or go straight to the work <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <Dots />
      </div>
      <Timeline />
    </section>
  );
}
