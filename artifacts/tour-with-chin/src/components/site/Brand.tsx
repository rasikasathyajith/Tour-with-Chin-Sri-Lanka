import { motion } from 'framer-motion';

export function Logo({ light = true, className = '' }: { light?: boolean; className?: string }) {
  const ink = light ? '#F4EFE5' : '#10251F';
  return (
    <svg viewBox="0 0 220 48" className={className} role="img" aria-label="Tour with Chin">
      <path d="M2 38 L15 16 L22 26 L31 8 L46 38" fill="none" stroke={ink} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M4 44 C14 38 20 46 28 40 S40 34 46 30" fill="none" stroke="#E8733F" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="46" cy="30" r="2.6" fill="#E8733F" />
      <text x="58" y="25" fill={ink} style={{ font: '700 21px "Barlow Condensed", sans-serif', letterSpacing: '0.08em' }}>TOUR WITH CHIN</text>
      <text x="59" y="40" fill="#E8733F" style={{ font: '700 8.5px Manrope, sans-serif', letterSpacing: '0.42em' }}>SRI LANKA</text>
    </svg>
  );
}

/** Stylised outline of Sri Lanka in a 200 x 300 box. */
export const ISLAND_PATH =
  'M86 14 C76 16 68 24 74 34 C80 44 92 52 98 66 C110 88 130 108 145 136 C160 164 171 194 167 224 C163 254 141 277 112 283 C84 289 61 278 51 255 C41 231 39 203 43 175 C47 145 55 118 67 96 C75 80 82 64 78 50 C74 40 66 32 68 24 C71 16 80 12 86 14 Z';
export const ISLAND_ROUTE = 'M52 182 C66 160 84 150 100 128 C108 150 98 168 98 186 C112 196 124 208 130 224 C122 246 112 262 100 276 C88 280 74 276 64 268';

export function IslandMark({ className = '', draw = false, duration = 1.1 }: { className?: string; draw?: boolean; duration?: number }) {
  return (
    <svg viewBox="0 0 200 300" className={className} aria-hidden="true">
      <motion.path
        d={ISLAND_PATH}
        fill="none"
        stroke="#F4EFE5"
        strokeOpacity={0.5}
        strokeWidth={1.2}
        initial={draw ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: duration * 0.7, ease: 'easeInOut' }}
      />
      <motion.path
        d={ISLAND_ROUTE}
        fill="none"
        stroke="#E8733F"
        strokeWidth={2}
        strokeLinecap="round"
        initial={draw ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration, delay: draw ? 0.25 : 0, ease: [0.65, 0, 0.35, 1] }}
      />
      {[[52, 182], [100, 128], [98, 186], [130, 224], [64, 268]].map(([x, y], i) => (
        <motion.circle key={i} cx={x} cy={y} r={3} fill="#E8733F" initial={draw ? { scale: 0 } : false} animate={{ scale: 1 }} transition={{ delay: draw ? 0.3 + i * 0.18 : 0 }} />
      ))}
    </svg>
  );
}

/** Thin decorative route line that draws in when scrolled into view (GSAP picks up [data-draw]). */
export function RouteLine({ className = '', color = '#E8733F' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 600 80" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path data-draw d="M0 60 C80 20 140 70 220 40 S360 10 420 44 S540 70 600 20" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="600" cy="20" r="3" fill={color} />
    </svg>
  );
}

export function Chapter({ n, label, light = false }: { n: string; label: string; light?: boolean }) {
  return (
    <div data-reveal className={`chapter flex items-center gap-3 ${light ? 'text-sand/70' : 'text-jungle/60'}`}>
      <span className="text-ember">{n}</span>
      <span className={`h-px w-10 ${light ? 'bg-sand/40' : 'bg-jungle/30'}`} />
      <span>{label}</span>
    </div>
  );
}
