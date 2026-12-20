// The site's shared look, used by every page, the booking pages included, so
// they cannot drift apart. No shadows anywhere: the owner does not want them.
// A card's edge is its border. Things you can press have a thicker bottom
// border, like a controller button, and sink into it when pressed. Extra
// classes go through cn() (lib/utils), so one that conflicts (w-auto, h-12,
// inline-flex) replaces the default.

// The press: sink 2px and lose half the bottom border. Disabled ones stay up.
const press =
  'border-b-4 active:translate-y-0.5 active:border-b-2 disabled:active:translate-y-0 disabled:active:border-b-4 transition-[transform,border-width,border-color,background-color,filter] duration-100';

// The main action: the blue-cyan gradient (Book Online, Continue, Confirm).
export const primaryButton =
  `w-full h-14 px-6 rounded-2xl font-bold text-base text-white bg-gradient-to-r from-primary via-cyan-400 to-primary animate-gradient-x border-primary-dark hover:brightness-110 ${press} flex items-center justify-center gap-2 disabled:opacity-50 disabled:hover:brightness-100`;

// The other action beside it: white with a gray border (View Services, Text us).
export const secondaryButton =
  `w-full h-14 px-6 rounded-2xl font-bold text-base bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-text-main dark:text-white hover:border-primary/40 hover:bg-slate-50 dark:hover:bg-slate-700/70 ${press} flex items-center justify-center gap-2`;

// A white card (reviews, FAQ, the hero's promises, booking summaries).
export const card = 'rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800';

// A gray panel (summaries, the blog box).
export const panel = 'rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60';

// A service's icon, the same square on the price list and the booking page.
export const iconTile = 'flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary';

// A card to tap (a repair on the price list, a choice on the booking page),
// and the same card once picked.
export const tile = `rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-primary/40 dark:hover:border-primary/60 ${press}`;
export const tileSelected = `rounded-2xl border-2 border-primary bg-primary/5 dark:bg-primary/15 ${press}`;

// What a customer saves: a dashed green "coupon", never a solid block, so it
// is never mistaken for a button. Add a Tag icon and the size where it's used.
export const savings =
  'inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-green-300 dark:border-green-700 bg-green-50 dark:bg-green-950 px-3 py-1.5 font-extrabold text-green-700 dark:text-green-400';

// A small mono label: a repair's turnaround, a blog category. Lighter blue in
// dark mode, where the brand blue is too dark to read at this size.
export const tag =
  'inline-flex items-center gap-1 rounded-full bg-primary/10 dark:bg-blue-400/10 text-primary dark:text-blue-300 px-2.5 py-1 font-mono text-[10.5px] leading-none font-semibold uppercase tracking-wide whitespace-nowrap';

// A small round button in a header (the language switch).
export const pillButton =
  'inline-flex h-9 items-center gap-1.5 px-3.5 rounded-full border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-text-main dark:text-white hover:border-primary/40 transition-colors';

// A round icon button in a header (back).
export const iconButton =
  'flex size-10 shrink-0 items-center justify-center rounded-full text-text-main dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors';

// A section's heading on the home and services pages.
export const sectionTitle = 'text-2xl md:text-4xl font-bold tracking-tight text-text-main dark:text-white';

// The width and side padding every page shares.
export const container = 'w-full max-w-6xl mx-auto px-5 md:px-8';
