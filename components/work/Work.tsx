'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { work, totalProjects, type Track } from '@/content/work';
import { useSite } from '@/components/SiteProvider';
import { Chevron } from '@/components/layout/Icons';
import { ProjectCard } from './ProjectCard';

const pad = (n: number) => String(n).padStart(2, '0');

/** One track: title with a project count, then a row you scroll yourself (drag, swipe, arrows, keys). */
function WorkTrack({ t, next }: { t: Track; next?: Track }) {
  const { snd, prefs } = useSite();
  const rail = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [bar, setBar] = useState({ w: 30, x: 0 });
  const label = `${t.serif} ${t.heavy}`;

  const update = useCallback(() => {
    const r = rail.current;
    if (!r) return;
    const max = r.scrollWidth - r.clientWidth;
    const p = max > 0 ? r.scrollLeft / max : 1;
    const vis = max > 0 ? r.clientWidth / r.scrollWidth : 1;
    setBar({ w: vis * 100, x: p * (1 / vis - 1) * 100 });
    setAtStart(r.scrollLeft < 4);
    setAtEnd(r.scrollLeft > max - 4);
  }, []);

  const step = () => ((rail.current?.querySelector<HTMLElement>('.pcard')?.offsetWidth ?? 380) + 22);
  const scrollBy = (dir: number, many = false) => {
    rail.current?.scrollBy({ left: dir * step() * (many && innerWidth > 1200 ? 2 : 1), behavior: prefs.motion ? 'smooth' : 'auto' });
  };

  // Drag to scroll with a mouse.
  useEffect(() => {
    const r = rail.current;
    if (!r) return;
    let down = false, sx = 0, sl = 0, moved = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || (e.target as Element).closest('a,button')) return;
      down = true; moved = 0; sx = e.clientX; sl = r.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - sx;
      moved = Math.max(moved, Math.abs(dx));
      if (moved > 4) r.classList.add('dragging');
      r.scrollLeft = sl - dx;
    };
    const onUp = () => { if (!down) return; down = false; setTimeout(() => r.classList.remove('dragging'), 0); };
    r.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    update();
    window.addEventListener('resize', update);
    return () => {
      r.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', update);
    };
  }, [update]);

  return (
    <section className={`track${t.alt ? ' alt' : ''}`} id={t.id} data-chap={label} aria-labelledby={`${t.id}-t`}>
      <div className="wrap track-head">
        <div>
          <h3 className="track-title" id={`${t.id}-t`}>
            <span className="serif">{t.serif}</span> {t.heavy}<sup>{pad(t.items.length)}</sup>
          </h3>
          <p className="mut track-desc">{t.desc}</p>
        </div>
        <div className="rail-ctrl">
          <button className="rail-btn" aria-label={`Scroll ${label} left`} disabled={atStart} onClick={() => { scrollBy(-1, true); snd('tick'); }}><Chevron dir="left" /></button>
          <button className="rail-btn" aria-label={`Scroll ${label} right`} disabled={atEnd} onClick={() => { scrollBy(1, true); snd('tick'); }}><Chevron dir="right" /></button>
        </div>
      </div>
      <div
        className="rail"
        ref={rail}
        tabIndex={0}
        role="region"
        aria-label={`${label}, ${t.items.length} projects. Use arrow keys to scroll.`}
        onScroll={update}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); scrollBy(e.key === 'ArrowRight' ? 1 : -1); }
        }}
      >
        {t.items.map((p) => <ProjectCard key={p.key} p={p} bait={t.id === 'managed'} />)}
        <div className="pcard more">
          {next ? (<><span className="serif">next:</span><b>{next.serif} {next.heavy} ↓</b></>) : (<><span className="serif">that&apos;s</span><b>the work. {pad(totalProjects)} products.</b></>)}
        </div>
      </div>
      <div className="wrap-prog">
        <div className="rail-prog"><i style={{ width: `${bar.w}%`, transform: `translateX(${bar.x}%)` }} /></div>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <>
      <section className="work-intro" id="work">
        <div className="wrap work-head">
          <h2 className="sec-title">Selected <span className="serif">work.</span></h2>
          <p className="mut sec-note">{totalProjects} products in four tracks. Each row scrolls sideways: drag it, swipe it, or use the arrows.</p>
        </div>
        <nav className="wrap work-nav" id="workNav" aria-label="Work tracks">
          {work.map((t) => <a key={t.id} href={`#${t.id}`}>{t.serif} {t.heavy} <b>{pad(t.items.length)}</b></a>)}
          <a href="#managed" className="tot">All products <b>{pad(totalProjects)}</b></a>
        </nav>
      </section>
      {work.map((t, i) => <WorkTrack key={t.id} t={t} next={work[i + 1]} />)}
    </>
  );
}
