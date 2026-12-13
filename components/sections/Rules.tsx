'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useSite } from '@/components/SiteProvider';
import { PrefSwitch } from '@/components/layout/ComfortPanel';
import { rules } from '@/content/pages';

/* ======================= 01 · messy board -> one board ======================= */
const CHIPS: [string, number, string][] = [
  ['Login bug', 0, '#E5484D'], ['Client call notes', 2, '#2E9E5B'], ['Store listing', 0, '#FF7A1A'],
  ['Payment test', 1, '#3E63DD'], ['App icon', 2, '#2E9E5B'], ['API keys', 1, '#3E63DD'],
  ['Push copy', 0, '#FF7A1A'], ['QA pass', 1, '#3E63DD'], ['Invoice #12', 2, '#2E9E5B'],
];
function seeded(seed: number) { let r = seed; return () => ((r = (r * 9301 + 49297) % 233280) / 233280); }
const r11 = seeded(11);
const MESS = CHIPS.map(() => [r11(), r11(), (r11() - 0.5) * 26]);

function Board({ active }: { active: boolean }) {
  const { snd } = useSite();
  const [sorted, setSorted] = useState(false);
  const board = useRef<HTMLDivElement>(null);
  const place = useCallback(() => {
    const b = board.current;
    if (!b) return;
    const w = b.clientWidth, h = b.clientHeight, cw = w * 0.31, cnt = [0, 0, 0];
    b.querySelectorAll<HTMLElement>('.chip').forEach((el, i) => {
      if (sorted) { const c = CHIPS[i][1], r = cnt[c]++; el.style.transform = `translate(${c * w * 0.334}px,${36 + r * 58}px)`; }
      else { const m = MESS[i]; el.style.transform = `translate(${m[0] * (w - cw)}px,${m[1] * (h - 50)}px) rotate(${m[2]}deg)`; }
    });
  }, [sorted]);
  useLayoutEffect(() => { if (active) place(); }, [active, place]);
  useEffect(() => { window.addEventListener('resize', place); return () => window.removeEventListener('resize', place); }, [place]);
  return (
    <div className="panel" id="panel0" role="tabpanel" aria-labelledby="tab0" hidden={!active}>
      <div className={`board ${sorted ? 'b-sorted' : 'b-messy'}`} ref={board}>
        <span className="col-h" style={{ left: 0 }}>To do</span>
        <span className="col-h" style={{ left: '33.4%' }}>Doing</span>
        <span className="col-h" style={{ left: '66.8%' }}>Done</span>
        {CHIPS.map(([t, c, col]) => <span key={t} className={`chip${c === 2 ? ' done' : ''}`}><i style={{ background: col }} />{t}</span>)}
      </div>
      <div className="demo-foot">
        <p className="demo-cap">{sorted ? 'One board. Readable at a glance.' : 'Five tools and a group chat.'}</p>
        <button className="btn btn-secondary sm" onClick={() => { setSorted((s) => !s); snd(sorted ? 'pop' : 'ping'); }}>{sorted ? 'Mess it up' : 'Organise it'}</button>
      </div>
    </div>
  );
}

/* ======================= 02 · scope slider: 3 features = 1 week, 20 = about 8 ======================= */
function Scope({ active }: { active: boolean }) {
  const [v, setV] = useState(6);
  const weeks = Math.max(1, Math.round(1 + ((v - 3) * 7) / 17));
  const color = v <= 7 ? '#2E9E5B' : v <= 13 ? '#FF9A4D' : '#E5484D';
  const msg = v <= 7 ? 'Ship it, learn fast.' : v <= 13 ? 'Getting heavy. Cut to the core.' : 'Two months before anyone tries it.';
  return (
    <div className="panel" id="panel1" role="tabpanel" aria-labelledby="tab1" hidden={!active}>
      <p className="demo-q">Features in version one</p>
      <div className="feat" aria-hidden="true">{Array.from({ length: v }, (_, i) => <i key={i} />)}</div>
      <label className="range-wrap">
        <span className="sr">Number of features in version one</span>
        <input type="range" min={3} max={20} value={v} onChange={(e) => setV(Number(e.target.value))} />
      </label>
      <div className="scope-bar"><i style={{ width: `${((v - 3) / 17) * 82 + 18}%`, background: color }} /></div>
      <div className="scope-out"><strong>{v} features</strong><span>Launch in about {weeks} week{weeks === 1 ? '' : 's'}</span></div>
      <p className="demo-cap">{msg}</p>
    </div>
  );
}

/* ======================= 03 · try to break the checkout ======================= */
type Mood = 'happy' | 'calm' | 'wow' | 'wink';
function Face({ mood }: { mood: Mood }) {
  const mouth = { happy: 'M24 40c4 5 12 5 16 0', calm: 'M24 41h16', wow: 'M28 40a4 4 0 1 0 8 0a4 4 0 1 0-8 0', wink: 'M24 40c4 4 12 4 16 0' }[mood];
  return (
    <svg className="ph-face" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#FFC07A" /><circle cx="32" cy="32" r="30" fill="none" stroke="#D4550A" strokeWidth="3" />
      {mood === 'wink' ? <path d="M18 27h8" stroke="#141518" strokeWidth="4" strokeLinecap="round" /> : <circle cx="22" cy="27" r="3.5" fill="#141518" />}
      <circle cx="42" cy="27" r="3.5" fill="#141518" />
      <path d={mouth} fill="none" stroke="#141518" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

type Toy = { k: string; label: string; icon: React.ReactNode; wide?: boolean; screen: React.ReactNode };
const TOYS: Toy[] = [
  {
    k: 'wifi', label: 'Pull the Wi-Fi',
    icon: <><path d="M2 8.5a15 15 0 0 1 20 0M5.5 12a10 10 0 0 1 13 0M9 15.5a5 5 0 0 1 6 0" /><circle cx="12" cy="19" r="1.2" fill="currentColor" /><path d="M3 3l18 18" /></>,
    screen: <><span className="ph-tag">Handled</span><Face mood="calm" /><h5>No signal? No drama.</h5><p>Your order is saved on this phone. It sends itself the moment you&apos;re back online.</p><span className="ph-btn">Got it</span></>,
  },
  {
    k: 'card', label: 'Card says no',
    icon: <><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18M15 15l4 4m0-4-4 4" /></>,
    screen: <><span className="ph-tag">Handled</span><Face mood="wink" /><h5>That card said no.</h5><p>Nothing was charged. Try another card, or pay cash when it arrives.</p><span className="ph-btn">Use another card</span><span className="ph-btn alt">Pay on delivery</span></>,
  },
  {
    k: 'taps', label: 'Tap Pay five times',
    icon: <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V12m0-1a1.5 1.5 0 0 1 3 0v4a6 6 0 0 1-6 6h-1a5 5 0 0 1-4.2-2.3L4 15.5a1.5 1.5 0 0 1 2.4-1.8L9 16" />,
    screen: <><span className="ph-tag">Handled</span><Face mood="wow" /><h5>Easy, tiger.</h5><p>We caught the extra taps. You&apos;ll be charged once: KWD 3.000.</p><span className="ph-btn">Track my order</span></>,
  },
  {
    k: 'empty', label: 'Empty the cart',
    icon: <><path d="M3 4h2.5l2.2 11h10.6L20.5 7H7" /><circle cx="9.5" cy="19" r="1.4" /><circle cx="17" cy="19" r="1.4" /></>,
    screen: <><span className="ph-tag">Handled</span><Face mood="happy" /><h5>Cart&apos;s empty. Belly isn&apos;t.</h5><p>Want Friday&apos;s lunch again? It&apos;s one tap.</p><span className="ph-btn ember">Reorder Friday lunch</span></>,
  },
  {
    k: 'close', label: 'Close the app halfway', wide: true,
    icon: <><rect x="6" y="2.5" width="12" height="19" rx="2.5" /><path d="M10 9.5l4 4m0-4-4 4" /></>,
    screen: <><span className="ph-tag">Handled</span><Face mood="happy" /><h5>Welcome back.</h5><p>Your order is right where you left it: 2 × chicken shawarma, address saved.</p><span className="ph-btn">Carry on</span></>,
  },
];

const Checkout = () => (
  <>
    <p className="ph-kicker">Checkout</p>
    <h5>Lunch for two</h5>
    <div className="ph-line"><span>2 × Chicken shawarma</span><b>2.400</b></div>
    <div className="ph-line"><span>Delivery</span><b>0.600</b></div>
    <div className="ph-line"><span>Total</span><b>KWD 3.000</b></div>
    <p>Delivering to: Home, Salmiya</p>
    <span className="ph-btn ember">Pay KWD 3.000</span>
  </>
);

const CONFETTI_COLS = ['#FF7A1A', '#2E9E5B', '#3E63DD', '#FFC07A', '#141518'];

function BreakIt({ active }: { active: boolean }) {
  const { snd, prefs } = useSite();
  const [handled, setHandled] = useState<string[]>([]);
  const [current, setCurrent] = useState<string | null>(null);
  const [shake, setShake] = useState(0);
  const [confetti, setConfetti] = useState<{ x: number; y: number; r: number; d: number; c: string }[]>([]);

  const hit = (t: Toy) => {
    setShake((s) => s + 1);
    snd('boing');
    setTimeout(() => {
      setCurrent(t.k);
      const already = handled.includes(t.k);
      const next = already ? handled : [...handled, t.k];
      setHandled(next);
      if (!already && next.length === TOYS.length) {
        snd('tada');
        if (prefs.motion) {
          setConfetti(Array.from({ length: 42 }, (_, i) => ({ x: (Math.random() * 2 - 1) * 320, y: -60 - Math.random() * 260, r: Math.random() * 720, d: Math.random() * 0.15, c: CONFETTI_COLS[i % 5] })));
          setTimeout(() => setConfetti([]), 1700);
        }
      } else snd('coin');
    }, prefs.motion ? 380 : 0);
  };

  const reset = () => { setHandled([]); setCurrent(null); snd('pop'); };
  const screen = TOYS.find((t) => t.k === current)?.screen;

  return (
    <div className="panel" id="panel2" role="tabpanel" aria-labelledby="tab2" hidden={!active}>
      <div className="brk">
        <div className={`phone${shake ? ' shake' : ''}`} key={shake} aria-live="polite">
          <div className="ph-bar"><span>9:41</span><span className={`ph-sig${current === 'wifi' ? ' off' : ''}`} /></div>
          <div className="ph-screen" key={current || 'base'}>{screen || <Checkout />}</div>
        </div>
        <div className="toys">
          <p className="toys-h">Try to break this checkout</p>
          <p className="toys-sub">Throw some real life at it. Each one has a screen waiting.</p>
          <div className="toy-grid" role="group" aria-label="Ways to break the checkout">
            {TOYS.map((t) => (
              <button key={t.k} className={`toy${t.wide ? ' wide' : ''}${handled.includes(t.k) ? ' done' : ''}`} onClick={() => hit(t)}>
                <span className="ti"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{t.icon}</svg></span>
                {t.label}
              </button>
            ))}
          </div>
          <div className="score">
            <span className="pips" aria-hidden="true">{TOYS.map((t, i) => <i key={t.k} className={i < handled.length ? 'on' : ''} />)}</span>
            <span>{handled.length === TOYS.length ? 'Unbreakable. That is the job.' : `${handled.length} of ${TOYS.length} handled`}</span>
            {handled.length > 0 && <button className="linkish" onClick={reset}>Reset the chaos</button>}
          </div>
        </div>
        <div className="confetti" aria-hidden="true">
          {confetti.map((c, i) => (
            <i key={i} style={{ background: c.c, ['--x' as string]: `${c.x}px`, ['--y' as string]: `${c.y}px`, ['--r' as string]: `${c.r}deg`, animationDelay: `${c.d}s` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ======================= the section ======================= */
export function Rules() {
  const { rule, setRule, snd } = useSite();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const pick = (i: number, focus = false) => { setRule(i); snd('whoosh'); if (focus) tabs.current[i]?.focus(); };
  const r = rules[rule];
  return (
    <section id="rules" className="rules" data-chap="How I work">
      <div className="wrap">
        <div className="sec-head">
          <div><p className="kicker">How I work</p><h2 className="sec-title">Three <span className="serif">rules.</span></h2></div>
          <p className="mut sec-note">Pick one. Each has something to touch. Every product on this page went through all three.</p>
        </div>
        <div className="motion-line"><span className="mut">Too much going on? Switch the motion off.</span><PrefSwitch k="motion" label="Motion" small /></div>

        <div className="tabs" role="tablist" aria-label="Rules">
          {rules.map((x, i) => (
            <button
              key={i}
              ref={(el) => { tabs.current[i] = el; }}
              className="tab"
              role="tab"
              id={`tab${i}`}
              aria-selected={rule === i}
              aria-controls={`panel${i}`}
              tabIndex={rule === i ? 0 : -1}
              onClick={() => pick(i)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); pick((i + (e.key === 'ArrowRight' ? 1 : 2)) % 3, true); }
              }}
            >
              <span className="serif">0{i + 1}</span>{x.short[0]}<br />{x.short[1]}
            </button>
          ))}
        </div>

        <div className="stage">
          <div className="demo">
            <Board active={rule === 0} />
            <Scope active={rule === 1} />
            <BreakIt active={rule === 2} />
          </div>
          <div className="rule-text" aria-live="polite">
            <p className="serif rule-num">0{rule + 1}</p>
            <h3>{r.title}</h3>
            <p className="mut">{r.body}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
