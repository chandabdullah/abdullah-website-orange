'use client';

import { useRef, useState } from 'react';
import { useSite } from '@/components/SiteProvider';
import { emberTips } from '@/content/site';

/* Ember: a pixel flame drawn from a 12×15 grid. e = ember, y = glow, f = feet, w = eye white. */
const ROWS = [
  '......e.....', '.....ee.....', '.....eee....', '....eeee..e.', '....eeeee.ee', '...eeeeeeeee',
  '..eeeyyeeeee', '.eeeyyyyeeee', '.eeyyyyyyeee', 'eeewwyywweee', 'eeewwyywweee', 'eeeyyyyyyeee',
  '.eeeyyyyeee.', '..eeeeeeee..', '...ff..ff...',
];
const COL: Record<string, string> = { e: '#FF7A1A', E: '#D4550A', y: '#FFC07A', f: '#2B2E35' };
const S = 6;
const at = (r: number, c: number) => (ROWS[r] && ROWS[r][c]) || '.';

const PIXELS = ROWS.flatMap((row, r) =>
  [...row].flatMap((ch, c) => {
    if (ch === '.' || ch === 'w') return [];
    let fill = COL[ch];
    if (ch === 'e' && [at(r - 1, c), at(r + 1, c), at(r, c - 1), at(r, c + 1)].includes('.')) fill = COL.E;
    return [{ x: c * S, y: r * S, fill, flick: r < 3 }];
  }),
);

export function Mascot() {
  const { snd } = useSite();
  const [tip, setTip] = useState('');
  const [hop, setHop] = useState(0);
  const i = useRef(0);
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);

  const click = () => {
    setHop((h) => h + 1);
    setTip(emberTips[i.current++ % emberTips.length]);
    snd('boing');
    clearTimeout(t.current);
    t.current = setTimeout(() => setTip(''), 3200);
  };

  return (
    <>
      <button key={hop} className={`mascot${hop ? ' hop' : ''}`} id="mascot" aria-label="Ember, the site mascot. Click for a tip" onClick={click}>
        <svg viewBox="0 0 72 90" aria-hidden="true">
          {PIXELS.map((p, k) => <rect key={k} className={p.flick ? 'flick' : undefined} x={p.x} y={p.y} width={S} height={S} fill={p.fill} />)}
          {[18, 42].map((x) => (
            <g key={x}>
              <rect x={x} y={54} width={12} height={12} fill="#fff" />
              <rect data-pupil="" data-ref="prev" data-max={3} x={x + 3} y={57} width={6} height={6} fill="#141518" />
            </g>
          ))}
        </svg>
      </button>
      <span className={`bubble${tip ? ' show' : ''}`} role="status" aria-live="polite">{tip}</span>
    </>
  );
}
