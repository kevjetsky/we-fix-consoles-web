import Link from 'next/link';
import { Clock, ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { articles } from '@/lib/articles';
import { siteCopy } from '@/lib/site-copy';
import { card, container, tag } from '@/lib/ui';
import { cn } from '@/lib/utils';

// The blog is in English only.
const t = siteCopy('en');

export const metadata = {
    title: 'Blog',
    description: 'Read the latest guides, repair tips, and news from We-Fix-Consoles.',
};

export default function BlogPage() {
    return (
        <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
            <SiteHeader backHref="/" />

            <main className={cn(container, 'flex-1 flex flex-col text-left pt-8 md:pt-14 pb-10')}>
                <div className="mb-8 md:mb-12 w-full max-w-2xl">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-text-main dark:text-white leading-[1.05] mb-4 tracking-tight">
                        Our Blog
                    </h1>
                    <p className="text-text-muted dark:text-slate-400 text-base md:text-lg leading-relaxed">
                        Insights, guides, and repair tips straight from our tech bench. Level up your console knowledge today.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
                    {articles.map(article => (
                        <article key={article.id} className={cn(card, 'group relative flex flex-col overflow-hidden hover:border-primary/40 transition-all active:scale-[0.98]')}>
                            <Link href={`/blog/${article.slug}`} className="absolute inset-0 z-10" aria-label={`Read article: ${article.title}`}></Link>
                            <div className={`h-44 w-full bg-gradient-to-br ${article.imageColor} relative border-b border-black/5 dark:border-white/5 opacity-90 group-hover:opacity-100 transition-opacity`}>
                                <div aria-hidden="true" className="absolute inset-0 bg-dots [--dots:rgb(255_255_255/0.22)]" />
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                                <div className="flex items-center gap-3 mb-4">
                                    <span className={tag}>{article.category}</span>
                                    <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 font-medium gap-1">
                                        <Clock className="w-3.5 h-3.5" />
                                        {article.readTime}
                                    </div>
                                </div>
                                <h2 className="text-xl font-bold tracking-tight text-text-main dark:text-white mb-2 leading-snug group-hover:text-primary transition-colors">{article.title}</h2>
                                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 flex-1 line-clamp-3">{article.excerpt}</p>

                                <div className="flex items-center text-sm font-semibold text-slate-900 dark:text-slate-200 mt-auto pt-4 border-t border-slate-200 dark:border-slate-700/50">
                                    <span className="flex-1 text-xs text-slate-500 font-medium">{article.date}</span>
                                    <span className="flex items-center gap-1 font-display font-bold transition-colors text-primary dark:text-blue-400 md:text-slate-400 group-hover:text-primary dark:group-hover:text-blue-400">
                                        Read More <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                                    </span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </main>
            <SiteFooter textUs={t.footerText} rights={t.rights} />
        </div>
    );
}
