'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useSite } from '@/components/SiteProvider';
import { VenomButton } from '@/components/work/ProjectCard';
import { CopyIcon } from '@/components/layout/Icons';
import { path, posts, stats } from '@/content/pages';
import { site } from '@/content/site';

/* ---------- Impact: the bait and the public numbers ---------- */
function Counter({ to }: { to: number }) {
  const { prefs } = useSite();
  const [v, setV] = useState(to);
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = el.current;
    if (!node || !prefs.motion || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const stepFn = (t: number) => {
        const k = Math.min(1, (t - t0) / 1200);
        setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(stepFn);
      };
      requestAnimationFrame(stepFn);
    }, { threshold: 0.6 });
    io.observe(node);
    return () => io.disconnect();
  }, [to, prefs.motion]);
  return <span ref={el}>{v}</span>;
}

export function Impact() {
  return (
    <section id="impact" className="impact" data-chap="Impact">
      <div className="wrap">
        <div className="sec-head">
          <div><p className="kicker">Impact</p><h2 className="sec-title">At <span className="serif">scale.</span></h2></div>
          <p className="mut sec-note">The public numbers are below. The client numbers stay with the clients.</p>
        </div>
        <div className="vault">
          <p className="vault-k">Client impact · revenue, users, retention</p>
          <p className="vault-n"><span className="cur">$</span><span className="blur" aria-hidden="true">4,812,990</span><span className="sr">Hidden figure</span></p>
          <p className="vault-t">Measured, real, and not mine to publish. The figures belong to the people who paid for the work.</p>
          <VenomButton><span className="dots2" aria-hidden="true"><i /><i /></span>See the client numbers</VenomButton>
        </div>
        <div className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <p className="src">{s.src}</p>
              <p className="num"><Counter to={s.n} />{s.suffix}</p>
              <p className="mut">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- The path ---------- */
export function PathSection() {
  return (
    <section id="path" className="path" data-chap="The path">
      <div className="wrap">
        <div className="sec-head">
          <div><p className="kicker">Seven years</p><h2 className="sec-title">The <span className="serif">path.</span></h2></div>
          <p className="mut sec-note">Intern to Managing Director in six years. The titles changed every year; the questions stayed the same.</p>
        </div>
        <ol className="rows">
          {path.map((r) => (
            <li className="row" key={r.when}>
              <span className="role">{r.role}{r.where && <small>{r.where}</small>}</span>
              <span className="p-stat"><b>{r.stat}</b><span>{r.label}</span></span>
              <span className="what">{r.what}</span>
              <span className={`p-when${r.now ? ' now' : ''}`}>{r.when}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Writing ---------- */
export function Writing() {
  return (
    <section id="writing" className="writing" data-chap="Writing">
      <div className="wrap">
        <div className="sec-head">
          <div><p className="kicker">Notes</p><h2 className="sec-title">What I&apos;m <span className="serif">writing.</span></h2></div>
          <p className="mut sec-note">Short pieces on delivery, product and AI. Written after the project, not before it.</p>
        </div>
        <ul className="posts">
          {posts.map((p) => (
            <li key={p.t}>
              <a href={p.url}><span className="d">{p.d}</span><span className="t">{p.t}</span><span className="ar" aria-hidden="true">→</span></a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */
export function Contact() {
  const { copy } = useSite();
  return (
    <section id="contact" className="contact" data-chap="Say hello">
      <div className="wrap">
        <div className="hello">
          <svg className="hello-bg" viewBox="0 0 600 400" aria-hidden="true"><g fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="1.4"><circle cx="520" cy="60" r="120" /><circle cx="520" cy="60" r="200" /><circle cx="520" cy="60" r="280" /></g></svg>
          <div className="hello-top">
            <div>
              <p className="kicker light">Contact</p>
              <h2 className="hello-t">Let&apos;s <span className="serif">talk.</span></h2>
              <p className="hello-p">Planning a product, rescuing a delayed one, adding AI without the hype, or deciding what your team should build next.</p>
              <div className="hello-btns">
                <a className="btn btn-primary" href={`mailto:${site.email}`}>{site.email}</a>
                <button className="btn btn-secondary" onClick={() => void copy(site.email)}><CopyIcon />Copy email</button>
                <a className="btn btn-secondary" href={site.links.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
              </div>
            </div>
            <figure className="polaroid">
              <Image src="/img/abdullah.png" alt={site.name} width={180} height={185} sizes="180px" />
              <figcaption>that&apos;s me</figcaption>
            </figure>
          </div>
          <div className="hello-cols">
            <div><p className="k">Now</p><p>{site.role}, {site.company}</p></div>
            <div><p className="k">Before</p><p>Team Lead · Senior Full Stack · Flutter and Ionic Developer</p></div>
            <div><p className="k">Elsewhere</p><p>
              <a href={site.links.github} target="_blank" rel="noopener">GitHub</a> · <a href={site.links.stackoverflow} target="_blank" rel="noopener">Stack Overflow</a> · <a href={site.links.pubdev} target="_blank" rel="noopener">pub.dev</a> · <a href={site.links.npm} target="_blank" rel="noopener">npm</a>
            </p></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
export function Footer() {
  const { openEnd } = useSite();
  return (
    <footer className="foot">
      <div className="wrap foot-row">
        <span className="mut">© {new Date().getFullYear()} {site.name} · {site.company}</span>
        <span className="foot-links">
          <a href={site.links.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          <a href={site.links.github} target="_blank" rel="noopener">GitHub</a>
          <a href={site.links.upwork} target="_blank" rel="noopener">Upwork</a>
          <a href={site.links.x} target="_blank" rel="noopener">X</a>
          <button className="linkish" onClick={openEnd}>Preview the ending</button>
        </span>
      </div>
      <p className="wordmark" aria-hidden="true">{site.name}<span className="serif">.</span></p>
    </footer>
  );
}
