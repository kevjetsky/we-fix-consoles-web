// The site's shared look, used by every page, the booking pages included, so
// they cannot drift apart. No shadows anywhere: the owner does not want them.
// A card's edge is its border. Extra classes go through cn() (lib/utils), so
// one that conflicts (w-auto, h-12, inline-flex) replaces the default.

// The main action: the blue-cyan gradient (Book Online, Continue, Confirm).
export const primaryButton =
  'w-full h-14 rounded-xl font-bold text-base text-white bg-gradient-to-r from-primary via-cyan-400 to-primary animate-gradient-x hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:hover:brightness-100 disabled:active:scale-100';

// The other action beside it: white with a gray border (View Services, Text us).
export const secondaryButton =
  'w-full h-14 rounded-xl font-bold text-base bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-text-main dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 active:scale-[0.98] transition-all flex items-center justify-center gap-2';

// A white card (reviews, FAQ, service cards, extras, packages).
export const card = 'rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800';

// A gray panel (trust markers, summaries, the blog box).
export const panel = 'rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60';

// A service's icon, the same square on the price list and the booking page.
export const iconTile = 'flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary';

// A row to tap (a repair on the price list, a choice on the booking page),
// and the same row once picked.
export const tile = 'rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-primary/50 active:scale-[0.98] transition-all';
export const tileSelected = 'rounded-xl border border-primary bg-primary/5 ring-2 ring-primary/30 dark:bg-primary/15 active:scale-[0.98] transition-all';
