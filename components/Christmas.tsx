import { Snowflake } from 'lucide-react';
import { cn } from '@/lib/utils';

// The Christmas look: a string of lights under the top bar, a few slow flakes
// behind the home page's headline, and a short greeting there. Nothing on the
// booking page. next.config.ts says until when; the nightly publish after that
// day takes it off. To remove it for good, delete this file and its uses.
export const CHRISTMAS = process.env.CHRISTMAS === 'on';

const BULBS = ['#f87171', '#4ade80', '#fbbf24', '#60a5fa'];
// One dip of the wire is 96px wide with three bulbs, so the colors come round every four dips.
const DIP = 96;
const WIDTH = DIP * BULBS.length;

export function ChristmasLights() {
  if (!CHRISTMAS) return null;
  const dips = BULBS.map((_, index) => index * DIP);
  return (
    <div aria-hidden="true" className="pointer-events-none relative z-10 h-0 w-full">
      <svg className="absolute inset-x-0 top-0 h-7 w-full">
        <defs>
          <pattern id="christmas-lights" width={WIDTH} height="40" patternUnits="userSpaceOnUse">
            <path
              d={dips.map((x) => `M${x} 0Q${x + DIP / 2} 18 ${x + DIP} 0`).join('')}
              fill="none"
              strokeWidth="1.5"
              className="stroke-slate-300 dark:stroke-slate-600"
            />
            {dips.flatMap((x, dip) =>
              [[16, 5], [48, 9], [80, 5]].map(([dx, y], bulb) => (
                <g key={`${x}-${dx}`} transform={`translate(${x + dx} ${y})`}>
                  <rect x="-2" y="-1" width="4" height="4" rx="1" className="fill-slate-400 dark:fill-slate-500" />
                  <ellipse cy="7.5" rx="3.5" ry="5" fill={BULBS[(dip * 3 + bulb) % BULBS.length]} />
                </g>
              ))
            )}
          </pattern>
        </defs>
        <rect width="100%" height="28" fill="url(#christmas-lights)" />
      </svg>
    </div>
  );
}

// Where each flake falls (% across), its size, how long a fall takes and how
// far along it starts (seconds). Written out, so every visit draws the same.
// The ones marked wide are left out on a phone.
const FLAKES = [
  { left: 4, size: 18, fall: 26, start: 3 },
  { left: 13, size: 12, fall: 34, start: 21, wide: true },
  { left: 24, size: 14, fall: 30, start: 13 },
  { left: 35, size: 20, fall: 24, start: 19, wide: true },
  { left: 44, size: 12, fall: 36, start: 6 },
  { left: 53, size: 16, fall: 28, start: 24, wide: true },
  { left: 62, size: 13, fall: 32, start: 16 },
  { left: 72, size: 18, fall: 27, start: 8, wide: true },
  { left: 82, size: 12, fall: 35, start: 28 },
  { left: 90, size: 20, fall: 25, start: 11 },
];

export function Snow() {
  if (!CHRISTMAS) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden text-sky-300/70 dark:text-sky-200/45 [mask-image:linear-gradient(to_bottom,black_70%,transparent)]">
      {FLAKES.map(({ left, size, fall, start, wide }) => (
        <span
          key={left}
          className={cn('snow-fall absolute inset-y-0', wide && 'max-md:hidden')}
          style={{ left: `${left}%`, '--fall': `${fall}s`, '--start': `-${start}s`, '--rest': `${Math.round((start / fall) * 100)}%` } as React.CSSProperties}
        >
          <Snowflake width={size} height={size} strokeWidth={1.75} />
        </span>
      ))}
    </div>
  );
}

// A label, not a button: tinted, no border.
export function ChristmasGreeting({ text }: { text: string }) {
  if (!CHRISTMAS) return null;
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-red-50 dark:bg-red-400/10 text-red-700 dark:text-red-300 px-3.5 py-1.5 text-sm font-semibold">
      <Snowflake className="w-4 h-4" />
      {text}
    </div>
  );
}
