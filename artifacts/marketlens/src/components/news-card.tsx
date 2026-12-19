import { ArrowUpRight, Clock3, ExternalLink } from 'lucide-react';
import type { NewsArticle } from '@workspace/api-client-react';
import { ImpactBadge } from '@/components/impact-badge';
import { useI18n } from '@/lib/i18n';

export function NewsCard({ article, featured = false }: { article: NewsArticle; featured?: boolean }) {
  const { t, assetName, formatDateTime } = useI18n();
  return (
    <article className={`card-lift reveal overflow-hidden rounded-xl border bg-card ${featured && article.imageUrl ? 'md:grid md:grid-cols-[.85fr_1.15fr]' : ''}`} data-testid={`card-news-${article.id}`}>
      {featured && article.imageUrl ? (
        <div className="min-h-48 bg-secondary md:min-h-full">
          <img src={article.imageUrl} alt="" className="h-full w-full object-cover grayscale-[.18]" />
        </div>
      ) : null}
      <div className="p-5 md:p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-[.14em] text-muted-foreground">
          <span className="text-primary">{article.source}</span>
          <span className="inline-flex items-center gap-1"><Clock3 size={12} /> {formatDateTime(article.publishedAt, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</span>
        </div>
        {/* Headlines stay in the source's language, so let the browser pick their direction. */}
        <h2 dir="auto" lang="en" className={`mt-3 font-editorial font-semibold leading-[1.08] ${featured ? 'text-3xl md:text-4xl' : 'text-2xl'}`} data-testid={`text-headline-${article.id}`}>
          {article.headline}
        </h2>
        <div className="mt-4 space-y-3">
          {article.impacts?.map((impact) => (
            <div key={`${article.id}-${impact.asset}`} className="rounded-lg border border-border/70 bg-background/35 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <ImpactBadge asset={impact.asset} direction={impact.direction} score={impact.score} />
                <span className="font-data text-xs font-bold uppercase tracking-[.12em] text-muted-foreground">
                  {t('news.confidence', { n: impact.confidence })}
                </span>
              </div>
              <p dir="auto" className="mt-2 text-sm leading-6 text-muted-foreground">{impact.rationale}</p>
              <p className="mt-2 border-t border-border/60 pt-2 text-xs leading-6 text-muted-foreground">
                <span className="font-bold text-foreground">{t('news.changeView')}</span> <span dir="auto">{impact.whatWouldChangeView}</span>
              </p>
            </div>
          ))}
        </div>
        <p dir="auto" className="mt-5 text-sm leading-7 text-muted-foreground">{article.explanation}</p>
        <div className="mt-3 rounded-lg border border-border bg-secondary/60 px-4 py-3 text-sm leading-6 text-foreground">
          <span className="font-bold text-foreground">{t('news.changeView')}</span>{' '}
          <span dir="auto" className="text-muted-foreground">{article.whatWouldChangeView}</span>
        </div>
        <div className="mt-5 flex items-center justify-between gap-4 border-t pt-4">
          <span className="text-xs font-semibold text-muted-foreground">{t('news.affected')} {article.affectedAssets?.map(assetName).join(' · ') || t('news.macro')}</span>
          <a href={article.url} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-primary transition-transform hover:translate-x-0.5 rtl:hover:-translate-x-0.5" data-testid={`link-source-${article.id}`}>
            {t('news.readSource')} <ArrowUpRight size={14} className="rtl:-scale-x-100" />
            <ExternalLink size={11} className="opacity-50 rtl:-scale-x-100" />
          </a>
        </div>
      </div>
    </article>
  );
}
