import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Clock, Calendar } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { articles, getArticleBySlug } from '@/lib/articles';
import { siteCopy } from '@/lib/site-copy';
import { panel, primaryButton, tag } from '@/lib/ui';
import { cn } from '@/lib/utils';

// The blog is in English only.
const t = siteCopy('en');

// Generate static params for all articles setup in the array
export function generateStaticParams() {
    return articles.map((article) => ({
        slug: article.slug,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const article = getArticleBySlug(resolvedParams.slug);

    if (!article) {
        return {
            title: 'Article Not Found',
        };
    }

    return {
        title: article.title,
        description: article.excerpt,
        keywords: article.seoKeywords.split(',').map(k => k.trim()),
        openGraph: {
            title: article.title,
            description: article.excerpt,
            type: 'article',
            publishedTime: article.date,
        }
    };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const article = getArticleBySlug(resolvedParams.slug);

    if (!article) {
        notFound();
    }

    return (
        <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
            <SiteHeader backHref="/blog" />

            <main className="flex-1 w-full flex flex-col items-center px-5 pt-8 pb-12 md:pt-14 md:pb-20">
                <article className="w-full max-w-3xl">
                    <div className="mb-8 md:mb-12">
                        <div className="flex items-center gap-3 mb-6">
                            <span className={tag}>{article.category}</span>
                        </div>

                        <h1 className="text-3xl md:text-5xl font-extrabold text-text-main dark:text-white leading-[1.1] mb-6 tracking-tight">
                            {article.title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400 font-medium">
                            <div className="flex items-center gap-1.5">
                                <Calendar className="w-4 h-4" />
                                {article.date}
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Clock className="w-4 h-4" />
                                {article.readTime}
                            </div>
                        </div>
                    </div>

                    <div className={`relative overflow-hidden w-full h-48 md:h-80 rounded-2xl bg-gradient-to-br ${article.imageColor} mb-10 md:mb-14`}>
                        <div aria-hidden="true" className="absolute inset-0 bg-dots [--dots:rgb(255_255_255/0.22)]" />
                    </div>

                    <div className="prose prose-slate dark:prose-invert prose-lg max-w-none w-full">
                        {article.content.map((paragraph, index) => (
                            <p key={index} className="text-slate-600 dark:text-slate-300 text-[17px] md:text-lg leading-[1.75] mb-6">
                                {paragraph}
                            </p>
                        ))}
                    </div>

                    <div className={cn(panel, 'mt-12 md:mt-16 p-8 md:p-10 text-center')}>
                        <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-text-main dark:text-white mb-3">Need a Console Repair?</h3>
                        <p className="text-slate-500 dark:text-slate-400 mb-6">Our experts in Houston are ready to help point you in the right direction.</p>
                        <Link href="/services" className={cn(primaryButton, 'inline-flex w-auto px-8')}>
                            View Our Services
                        </Link>
                    </div>
                </article>
            </main>

            <SiteFooter textUs={t.footerText} rights={t.rights} />
        </div>
    );
}
