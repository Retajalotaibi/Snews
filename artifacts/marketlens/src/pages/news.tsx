import { Clock3, Newspaper, Radio } from 'lucide-react';
import { keepPreviousData } from '@tanstack/react-query';
import { useGetNews, getGetNewsQueryKey } from '@workspace/api-client-react';
import { NewsCard } from '@/components/news-card';
import { XFeed } from '@/components/x-feed';
import { QueryEmpty, QueryError, QueryLoading } from '@/components/query-states';
import { useI18n } from '@/lib/i18n';

export default function News() {
  const { t, lang, formatDateTime } = useI18n();
  const params = { limit: 8, lang };
  const newsQuery = useGetNews(params, { query: { queryKey: getGetNewsQueryKey(params), refetchInterval: 120_000, placeholderData: keepPreviousData } });
  const response = newsQuery.data;
  const headlinesNote = t('news.headlinesNote');
  return (
    <div className="space-y-9">
      <section className="reveal flex flex-col justify-between gap-6 border-b pb-8 md:flex-row md:items-end">
         <div><div className="mb-4 flex items-center gap-2 font-data text-[10px] font-medium uppercase tracking-[.18em] text-primary"><Newspaper size={13} /> {t('news.kicker')}</div><h1 className="font-editorial text-5xl font-semibold leading-[.92] md:text-7xl">{t('news.title1')}<br /><span className="text-primary">{t('news.title2')}</span></h1><p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">{t('news.intro')}</p>{headlinesNote ? <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground" data-testid="text-headlines-note">{headlinesNote}</p> : null}</div>
        {response ? <div className="font-data text-[10px] uppercase tracking-[.14em] text-muted-foreground md:text-end"><div className="flex items-center gap-2 md:justify-end"><Radio size={12} className="text-primary" /> {t('news.refreshed')}</div><p className="mt-1 text-foreground">{formatDateTime(response.updatedAt, { dateStyle: 'medium', timeStyle: 'short' })}</p></div> : null}
      </section>
      {newsQuery.isPending ? <QueryLoading label={t('news.loading')} /> : newsQuery.isError ? <QueryError onRetry={() => newsQuery.refetch()} label={t('news.error')} /> : !response || !response.articles?.length ? <QueryEmpty label={t('news.empty')} /> : (
        <section>
           <div className="mb-5 flex items-center justify-between"><p className="font-data text-[10px] uppercase tracking-[.16em] text-muted-foreground">{t('news.count', { n: response.articles.length })}</p><p className="hidden items-center gap-1 text-xs text-muted-foreground sm:flex"><Clock3 size={13} /> {t('news.notPredictions')}</p></div>
          {response.articles.length < 8 ? <div className="mb-5 rounded-lg border border-accent/25 bg-accent/5 px-4 py-3 text-xs leading-5 text-muted-foreground" data-testid="status-partial-news">{t('news.partial')}</div> : null}
          <div className="grid gap-4 md:grid-cols-2">{response.articles.map((article, index) => <NewsCard key={article.id} article={article} featured={index === 0} />)}</div>
        </section>
      )}
      {/* Independent of NewsAPI: it still shows if the headline feed is down. */}
      <XFeed />
    </div>
  );
}
