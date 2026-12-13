'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { SoundEngine, type SoundName } from '@/lib/sound';
import { site } from '@/content/site';

export type Prefs = { sound: boolean; motion: boolean; mascot: boolean; ptr: boolean; hc: boolean };
export type PrefKey = keyof Prefs;

type SiteCtx = {
  prefs: Prefs;
  togglePref: (k: PrefKey, label: string) => void;
  snd: (name: SoundName) => void;
  toast: (msg: string) => void;
  copy: (text: string) => Promise<void>;
  numbersOpen: boolean;
  openNumbers: () => void;
  closeNumbers: () => void;
  endOpen: boolean;
  openEnd: () => void;
  closeEnd: () => void;
  grid: boolean;
  toggleGrid: () => void;
  rule: number;
  setRule: (i: number) => void;
  touring: boolean;
  setTouring: (on: boolean) => void;
  peek: string;
  setPeek: (s: string) => void;
  startedAt: number;
};

const Ctx = createContext<SiteCtx | null>(null);

export function useSite() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useSite must be used inside <SiteProvider>');
  return c;
}

const DEFAULTS: Prefs = { sound: true, motion: true, mascot: true, ptr: false, hc: false };
const KEY = 'abd-comfort';

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULTS);
  const [toastMsg, setToastMsg] = useState('');
  const [toastOn, setToastOn] = useState(false);
  const [numbersOpen, setNumbersOpen] = useState(false);
  const [endOpen, setEndOpen] = useState(false);
  const [grid, setGrid] = useState(false);
  const [rule, setRule] = useState(0);
  const [touring, setTouring] = useState(false);
  const [peek, setPeek] = useState('');
  const [startedAt] = useState(() => Date.now());
  const engine = useRef<SoundEngine | null>(null);
  const prefsRef = useRef(prefs);
  prefsRef.current = prefs;
  const toastT = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Load saved comfort settings (or respect reduced motion on a first visit).
  useEffect(() => {
    engine.current = new SoundEngine(site.popupSound);
    let saved: Partial<Prefs> | null = null;
    try { saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { /* private mode */ }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPrefs({ ...DEFAULTS, motion: !reduce, ...(saved || {}) });
    engine.current.loadPopup();
    const warm = () => engine.current?.loadPopup();
    window.addEventListener('pointerdown', warm, { once: true });
    return () => window.removeEventListener('pointerdown', warm);
  }, []);

  // Comfort settings and states are body classes, so the CSS can react to them.
  useEffect(() => {
    const b = document.body.classList;
    b.toggle('nomo', !prefs.motion);
    b.toggle('nomascot', !prefs.mascot);
    b.toggle('bigptr', prefs.ptr);
    b.toggle('hc', prefs.hc);
  }, [prefs]);
  useEffect(() => { document.body.classList.toggle('grid', grid); }, [grid]);
  useEffect(() => { document.body.classList.toggle('touring', touring); }, [touring]);

  const snd = useCallback((name: SoundName) => {
    if (prefsRef.current.sound) engine.current?.play(name);
  }, []);

  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastOn(true);
    clearTimeout(toastT.current);
    toastT.current = setTimeout(() => setToastOn(false), 1800);
  }, []);

  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const t = document.createElement('textarea');
      t.value = text;
      document.body.appendChild(t);
      t.select();
      try { document.execCommand('copy'); } catch { /* ignore */ }
      t.remove();
    }
    snd('coin');
    toast('Copied: ' + text);
  }, [snd, toast]);

  const togglePref = useCallback((k: PrefKey, label: string) => {
    setPrefs((p) => {
      const next = { ...p, [k]: !p[k] };
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode */ }
      if (next.sound) engine.current?.play(k === 'sound' ? 'ping' : 'pop');
      toast(`${label} ${next[k] ? 'on' : 'off'}`);
      return next;
    });
  }, [toast]);

  const openNumbers = useCallback(() => {
    setNumbersOpen(true);
    if (prefsRef.current.sound) engine.current?.playPopup();
  }, []);
  const closeNumbers = useCallback(() => {
    setNumbersOpen(false);
    engine.current?.stopPopup();
  }, []);

  const openEnd = useCallback(() => { setEndOpen(true); snd('ping'); }, [snd]);
  const closeEnd = useCallback(() => setEndOpen(false), []);
  const toggleGrid = useCallback(() => { setGrid((g) => !g); snd('pop'); }, [snd]);

  const value = useMemo<SiteCtx>(() => ({
    prefs, togglePref, snd, toast, copy,
    numbersOpen, openNumbers, closeNumbers,
    endOpen, openEnd, closeEnd,
    grid, toggleGrid, rule, setRule, touring, setTouring, peek, setPeek, startedAt,
  }), [prefs, togglePref, snd, toast, copy, numbersOpen, openNumbers, closeNumbers, endOpen, openEnd, closeEnd, grid, toggleGrid, rule, touring, peek, startedAt]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <div className={`toast${toastOn ? ' show' : ''}`} role="status" aria-live="polite">{toastMsg}</div>
    </Ctx.Provider>
  );
}
