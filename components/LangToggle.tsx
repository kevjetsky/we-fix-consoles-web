'use client';

import { Globe } from 'lucide-react';
import type { Lang } from '@/lib/site-lang';
import { pillButton } from '@/lib/ui';

// The same pill as the booking page's language switch.
export function LangToggle({ lang, onChange }: { lang: Lang; onChange: (next: Lang) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(lang === 'en' ? 'es' : 'en')}
      lang={lang === 'en' ? 'es' : 'en'}
      className={pillButton}
    >
      <Globe className="w-4 h-4 text-primary" />
      {lang === 'en' ? 'Español' : 'English'}
    </button>
  );
}
