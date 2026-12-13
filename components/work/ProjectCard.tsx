'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Project } from '@/content/work';
import { useSite } from '@/components/SiteProvider';
import { LockIcon } from '@/components/layout/Icons';

/** The black slime button. The slime itself is drawn by PointerEffects on any [data-goo] element. */
export function VenomButton({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const { openNumbers } = useSite();
  return (
    <button className={`btn btn-venom goo ${className}`} data-goo="" onClick={openNumbers}>
      {children}
    </button>
  );
}

function CopyCommand({ cmd }: { cmd: string }) {
  const { copy } = useSite();
  const [done, setDone] = useState(false);
  return (
    <button className={`copyb${done ? ' done' : ''}`} onClick={() => { void copy(cmd); setDone(true); setTimeout(() => setDone(false), 1600); }}>
      {done ? 'Copied' : 'Copy install command'}
    </button>
  );
}

function Stage({ p }: { p: Project }) {
  if (p.cmd && p.out) {
    return (
      <div className="pc-stage st-dark">
        <div className="term">
          <span className="lights"><i /><i /><i /></span>
          <span className="cmd"><b>$</b> {p.cmd}</span>
          <span>{p.out[0]}</span>
          <span>{p.out[1]}</span>
          <CopyCommand cmd={p.cmd} />
        </div>
      </div>
    );
  }
  const shot = (n: number, cls: string) => (
    <Image className={`ph ${cls}`} src={`/img/work/${p.key}-${n}.jpg`} alt={`${p.name} screen ${n}`} width={360} height={779} sizes="130px" draggable={false} />
  );
  return (
    <div className="pc-stage">
      <div className="pc-top">
        {p.logo ? (
          <span className={`pc-logo${p.logo.square ? ' sq' : ''}`}>
            <Image src={`/img/logos/${p.key}.png`} alt={`${p.name} logo`} width={p.logo.w} height={p.logo.h} />
          </span>
        ) : (
          <span className="pc-logo">{p.name}</span>
        )}
        <span className="pc-year">{p.year}</span>
      </div>
      {shot(2, 'ph-l')}
      {shot(3, 'ph-r')}
      {shot(1, 'ph-c')}
    </div>
  );
}

export function ProjectCard({ p, bait }: { p: Project; bait: boolean }) {
  return (
    <article className="pcard">
      <Stage p={p} />
      <div className="pc-body">
        <p className="pc-cat">{p.cat}</p>
        <h4 className="pc-name">{p.name}{p.big && <span className="big"> · {p.big}</span>}</h4>
        <p className="pc-story">{p.story}</p>
        <p className="pc-role">{p.role}</p>
        <div className="pc-btns">
          <a className="btn btn-primary" href={p.url} target="_blank" rel="noopener">{p.cta || 'Case study'} ↗</a>
          {bait && <VenomButton>Client numbers <LockIcon /></VenomButton>}
        </div>
      </div>
    </article>
  );
}
