'use client';

import { useSite } from '@/components/SiteProvider';
import { site } from '@/content/site';
import { ComfortPanel } from './ComfortPanel';
import { GuidePill } from './GuidePill';
import { GridIcon, MailIcon } from './Icons';

export function Header() {
  const { grid, toggleGrid } = useSite();
  return (
    <header className="top" id="header">
      <div className="top-l">
        <a className="logo" href="#top" aria-label={`${site.name}, back to top`}>{site.name}<span className="logo-dot">.</span></a>
        <button className="icon-btn" aria-pressed={grid} aria-label="Show the layout grid" title="Show the layout grid" onClick={toggleGrid}>
          <GridIcon />
        </button>
      </div>

      <GuidePill />

      <nav className="top-r" aria-label="Main">
        <a className="nav-link" href="#managed">Work</a>
        <a className="nav-link" href="#path">About</a>
        <a className="nav-link hide-sm" href="#writing">Writing</a>
        <a className="icon-link" href={`mailto:${site.email}`} aria-label={`Email ${site.name}`}><MailIcon /></a>
        <span className="sep" aria-hidden="true" />
        <ComfortPanel />
      </nav>
    </header>
  );
}

/** Pink 12-column overlay, shown with the grid button or by clicking "simple" in the hero. */
export function GridOverlay() {
  return (
    <div className="gridov" aria-hidden="true">
      <div className="gridcols">{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div>
      <span className="gridbadge">12 columns · 24 gutter · 1280 max · orange means action</span>
    </div>
  );
}
