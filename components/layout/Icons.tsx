type P = { size?: number };

export const PlayIcon = ({ size = 14 }: P) => (
  <svg viewBox="0 0 16 16" width={size} height={size} aria-hidden="true"><path d="M4 2.5v11l9.5-5.5z" fill="currentColor" /></svg>
);
export const MailIcon = ({ size = 22 }: P) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="m4 7 8 6 8-6" /></svg>
);
export const GridIcon = ({ size = 20 }: P) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3.5" y="4" width="17" height="16" rx="3" /><path d="M9.2 4v16M14.8 4v16" /></svg>
);
export const AccessIcon = ({ size = 18 }: P) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="4.5" r="1.6" fill="currentColor" /><path d="M5 8.5c2.3.8 4.6 1.2 7 1.2s4.7-.4 7-1.2M12 9.7v4.6m0 0-3 6m3-6 3 6" /></svg>
);
export const CopyIcon = ({ size = 16 }: P) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" /></svg>
);
export const EyeIcon = ({ size = 15 }: P) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
);
export const LockIcon = ({ size = 15 }: P) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
);
export const Chevron = ({ dir, size = 20 }: P & { dir: 'left' | 'right' }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <path d={dir === 'left' ? 'm14.5 6-6 6 6 6' : 'm9.5 6 6 6-6 6'} />
  </svg>
);

/** Two eyes whose pupils follow the cursor (see PointerEffects). */
export const Eyes = ({ small = false }: { small?: boolean }) => (
  <span className={`eyes${small ? ' small' : ''}`} aria-hidden="true">
    <span className="eye"><i data-pupil="" data-max={small ? 4 : 5} /></span>
    <span className="eye"><i data-pupil="" data-max={small ? 4 : 5} /></span>
  </span>
);
