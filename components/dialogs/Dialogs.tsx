'use client';

import { useEffect, useRef, useState } from 'react';
import { useSite } from '@/components/SiteProvider';
import { Eyes } from '@/components/layout/Icons';
import { site } from '@/content/site';

/** Shared modal shell: Escape closes, focus stays inside, focus returns afterwards. */
function Modal({ id, open, onClose, children }: { id: string; open: boolean; onClose: () => void; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const last = useRef<Element | null>(null);

  useEffect(() => {
    if (!open) return;
    last.current = document.activeElement;
    const t = setTimeout(() => box.current?.querySelector<HTMLElement>('.x-btn')?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); return; }
      if (e.key !== 'Tab' || !box.current) return;
      const f = [...box.current.querySelectorAll<HTMLElement>('a,button')].filter((x) => x.offsetParent);
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener('keydown', onKey, true);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey, true);
      (last.current as HTMLElement | null)?.focus?.();
    };
  }, [open, onClose]);

  return (
    <div className="modal" id={id} hidden={!open} ref={box}>
      <div className="scrim" onClick={onClose} />
      {open && children}
    </div>
  );
}

/* ---------- the comic pop-up behind "Client numbers" ---------- */
const LEGS: { cls: string; a: string; b: string }[] = [
  { cls: 'l1', a: 'M52 50 L36 36 L22 40', b: 'M22 40 L10 54' },
  { cls: 'l2', a: 'M51 54 L32 48 L18 56', b: 'M18 56 L8 72' },
  { cls: 'l3', a: 'M51 58 L33 62 L22 74', b: 'M22 74 L16 92' },
  { cls: 'l4', a: 'M53 62 L40 74 L34 90', b: 'M34 90 L32 108' },
  { cls: 'r1', a: 'M68 50 L84 36 L98 40', b: 'M98 40 L110 54' },
  { cls: 'r2', a: 'M69 54 L88 48 L102 56', b: 'M102 56 L112 72' },
  { cls: 'r3', a: 'M69 58 L87 62 L98 74', b: 'M98 74 L104 92' },
  { cls: 'r4', a: 'M67 62 L80 74 L86 90', b: 'M86 90 L88 108' },
];

function Spider() {
  return (
    <svg className="spider" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id="spAb" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#4A4148" /><stop offset=".45" stopColor="#1A1619" /><stop offset="1" stopColor="#050405" /></radialGradient>
        <radialGradient id="spCe" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#3D363B" /><stop offset="1" stopColor="#0A090A" /></radialGradient>
      </defs>
      <g fill="none" stroke="#0B0A0B" strokeLinecap="round" strokeLinejoin="round">
        {LEGS.map((l) => (
          <g key={l.cls} className={`lg ${l.cls}`}><path d={l.a} strokeWidth="3.2" /><path d={l.b} strokeWidth="2" /></g>
        ))}
      </g>
      <path d="M54 44c-2-5 1-9 3-10M66 44c2-5-1-9-3-10" stroke="#0B0A0B" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <ellipse cx="60" cy="52" rx="10" ry="9" fill="url(#spCe)" />
      <ellipse cx="60" cy="74" rx="15" ry="18" fill="url(#spAb)" />
      <path d="M60 60v26M53 66c4 3 10 3 14 0M52 74c5 3 11 3 16 0" stroke="#5A3A3F" strokeWidth="1.2" fill="none" opacity=".55" />
      <ellipse cx="54" cy="66" rx="4" ry="6" fill="#fff" opacity=".16" />
      <circle cx="56.5" cy="47" r="1.6" fill="#E8D6D9" /><circle cx="63.5" cy="47" r="1.6" fill="#E8D6D9" />
      <circle cx="58.6" cy="45" r="1" fill="#C9B4B8" /><circle cx="61.4" cy="45" r="1" fill="#C9B4B8" />
    </svg>
  );
}

export function NumbersDialog() {
  const { numbersOpen, closeNumbers, copy } = useSite();
  return (
    <Modal id="numbers" open={numbersOpen} onClose={closeNumbers}>
      <div className="comic" role="dialog" aria-modal="true" aria-labelledby="numTitle">
        <div className="comic-top">
          <svg className="web" viewBox="0 0 300 260" aria-hidden="true">
            <g fill="none" stroke="#fff" strokeOpacity=".42" strokeWidth="1.3">
              <path d="M0 0L300 70M0 0L250 150M0 0L170 240M0 0L80 260M0 0L20 260" />
              <path d="M60 15Q52 32 50 56Q36 52 28 62Q20 40 0 40" /><path d="M118 30Q100 62 96 106Q70 104 54 120Q40 96 0 90" />
              <path d="M178 46Q152 96 148 158Q110 154 84 180Q60 150 0 146" /><path d="M240 62Q206 130 200 212Q150 208 112 236Q84 206 0 204" />
            </g>
          </svg>
          <span className="sprinkle" aria-hidden="true"><i /><i /><i /><i /></span>
          <div className="thread" aria-hidden="true"><span className="th-line" /><Spider /></div>
          <h3 className="comic-t" id="numTitle">With great power comes<br />great responsibility.</h3>
          <button className="x-btn round" aria-label="Close" onClick={closeNumbers}>×</button>
        </div>
        <div className="comic-body">
          <h4>Client numbers stay with the client.</h4>
          <p className="bait-note"><strong>Okay, that button was a hook.</strong> The only one on this page, promise.</p>
          <p className="mut">Revenue, users and retention belong to the companies I built for. Ask, and I&apos;ll walk you through what I can on a call.</p>
          <a className="btn btn-venom ink goo" data-goo="" href={`mailto:${site.email}?subject=Walkthrough%20request`}>Request a walkthrough</a>
          <p className="mail-line"><span>{site.email}</span><button className="linkish red" onClick={() => void copy(site.email)}>Copy</button></p>
        </div>
      </div>
    </Modal>
  );
}

/* ---------- the end card ---------- */
export function EndDialog() {
  const { endOpen, openEnd, closeEnd, snd, startedAt, touring } = useSite();
  const [line, setLine] = useState('');
  const [answer, setAnswer] = useState<'' | 'yes' | 'no'>('');
  const shown = useRef(false);

  // Opens once per visit when someone reaches the bottom after a while.
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (shown.current || touring || scrollY < 1500 || scrollY < max - 120 || Date.now() - startedAt < 15000) return;
      shown.current = true;
      let seen = false;
      try { seen = sessionStorage.getItem('abd-end') === '1'; sessionStorage.setItem('abd-end', '1'); } catch { /* ignore */ }
      if (!seen) setTimeout(openEnd, 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [openEnd, startedAt, touring]);

  useEffect(() => {
    if (!endOpen) return;
    const s = Math.round((Date.now() - startedAt) / 1000), m = Math.floor(s / 60), r = s % 60;
    const time = m ? `${m} minute${m > 1 ? 's' : ''} and ${r} second${r === 1 ? '' : 's'}` : `${r} seconds`;
    setLine(`${time} on this page. Logged, like every hour of a sprint.`);
    setAnswer('');
  }, [endOpen, startedAt]);

  return (
    <Modal id="wrapup" open={endOpen} onClose={closeEnd}>
      <div className="endcard" role="dialog" aria-modal="true" aria-labelledby="endTitle">
        <div className="end-top"><Eyes small /><span>The end</span><button className="x-btn round dark" aria-label="Close" onClick={closeEnd}>×</button></div>
        <p className="kicker ember">That&apos;s a wrap</p>
        <p className="end-line serif" id="endTitle">{line}</p>
        {!answer ? (
          <div>
            <p className="end-q">Quick one before you go: did this page make sense?</p>
            <div className="end-btns">
              <button className="btn btn-primary" onClick={() => { setAnswer('yes'); snd('coin'); }}>Yes, clear</button>
              <button className="btn btn-secondary" onClick={() => { setAnswer('no'); snd('pop'); }}>Not quite</button>
              <button className="btn btn-secondary" onClick={() => { closeEnd(); document.getElementById('managed')?.scrollIntoView({ behavior: 'smooth' }); }}>Show me a project</button>
            </div>
          </div>
        ) : (
          <p className="end-thanks">
            {answer === 'yes' ? 'Good. Clear is the whole job.' : <>Fair. Tell me what was confusing: <a href={`mailto:${site.email}?subject=Website%20feedback`} style={{ color: '#fff' }}>send a note</a>.</>}
          </p>
        )}
      </div>
    </Modal>
  );
}
