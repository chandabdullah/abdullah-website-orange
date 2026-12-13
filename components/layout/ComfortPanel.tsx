'use client';

import { useEffect, useRef, useState } from 'react';
import { useSite, type PrefKey } from '@/components/SiteProvider';
import { AccessIcon } from './Icons';

const PREFS: { k: PrefKey; label: string; desc: string }[] = [
  { k: 'sound', label: 'Sound', desc: 'Small sounds on clicks: a ping, a coin, a whoosh, and one dramatic sting.' },
  { k: 'motion', label: 'Motion', desc: 'Moving ink, confetti and animated demos. Switch it off if motion bothers you.' },
  { k: 'mascot', label: 'Ember', desc: 'The little flame and the eyes up top follow your cursor. Send them off if that feels like being watched.' },
  { k: 'ptr', label: 'Large pointer', desc: 'A bigger ring follows your cursor and names what you are about to click.' },
  { k: 'hc', label: 'Stronger contrast', desc: 'Darker secondary text and firmer outlines.' },
];

/** A switch bound to one comfort setting. Used in the panel and in the How I work section. */
export function PrefSwitch({ k, label, small = false }: { k: PrefKey; label: string; small?: boolean }) {
  const { prefs, togglePref } = useSite();
  return (
    <button className={`switch${small ? ' sm' : ''}`} role="switch" aria-checked={prefs[k]} aria-label={label} onClick={() => togglePref(k, label)}>
      <i />
    </button>
  );
}

export function ComfortPanel() {
  const { snd } = useSite();
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      e.preventDefault();
      setOpen(false);
      btn.current?.focus();
    };
    document.addEventListener('click', onDoc);
    document.addEventListener('keydown', onKey);
    wrap.current?.querySelector<HTMLButtonElement>('.switch')?.focus();
    return () => { document.removeEventListener('click', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <div className="comfort-wrap" ref={wrap}>
      <button
        ref={btn}
        className="comfort-btn"
        id="comfortBtn"
        aria-expanded={open}
        aria-controls="comfort"
        onClick={() => { setOpen((o) => !o); if (!open) snd('whoosh'); }}
      >
        <span className="acc-ico"><AccessIcon /></span>
        <span className="hide-sm">Comfort</span>
      </button>
      <div className="comfort" id="comfort" role="dialog" aria-label="Comfort settings" hidden={!open}>
        <div className="comfort-head">
          <span className="acc-ico big"><AccessIcon size={20} /></span>
          <strong>Comfort settings</strong>
          <button className="x-btn" aria-label="Close comfort settings" onClick={() => { setOpen(false); btn.current?.focus(); }}>×</button>
        </div>
        <p className="comfort-intro">This page is playful on purpose. Tune it to the way you like to browse. Your choices are remembered on this device.</p>
        {PREFS.map((p) => (
          <div className="pref" key={p.k}>
            <div><strong>{p.label}</strong><p>{p.desc}</p></div>
            <PrefSwitch k={p.k} label={p.label} />
          </div>
        ))}
      </div>
    </div>
  );
}
