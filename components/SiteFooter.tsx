import { Facebook, Instagram } from 'lucide-react';
import { container } from '@/lib/ui';
import { cn } from '@/lib/utils';

const social = 'flex size-10 items-center justify-center rounded-full border-2 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-primary/40 hover:text-primary transition-colors';

// The same footer on every page but booking. Words come from the page, so the
// home page can pass Spanish.
export function SiteFooter({ textUs, rights }: { textUs: string; rights: string }) {
  return (
    <footer className="w-full mt-auto bg-background-light dark:bg-background-dark border-t border-slate-200 dark:border-slate-800">
      <div className={cn(container, 'py-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between')}>
        <div>
          <div className="font-display text-[17px] font-extrabold tracking-tight text-text-main dark:text-white">WE FIX CONSOLES</div>
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm font-medium text-slate-600 dark:text-slate-400">
            <a href="sms:+13466674364" className="hover:text-primary transition-colors">{textUs}</a>
            <span className="hidden sm:inline text-slate-300 dark:text-slate-700">•</span>
            <a href="mailto:support@we-fix-consoles.com" className="hover:text-primary transition-colors">support@we-fix-consoles.com</a>
          </div>
        </div>
        <div className="flex flex-col gap-4 md:items-end">
          <div className="flex items-center gap-2">
            <a href="https://facebook.com/we.fix.consoles" target="_blank" rel="noopener noreferrer" className={social} aria-label="Facebook">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="https://instagram.com/we.fix.consoles" target="_blank" rel="noopener noreferrer" className={social} aria-label="Instagram">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://tiktok.com/@we.fix.consoles" target="_blank" rel="noopener noreferrer" className={social} aria-label="TikTok">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            </a>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} We-Fix-Consoles. {rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
