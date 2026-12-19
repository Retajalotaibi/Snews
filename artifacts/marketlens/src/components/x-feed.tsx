import { ArrowUpRight, AtSign, Clock3, RefreshCw } from 'lucide-react';
import { keepPreviousData } from '@tanstack/react-query';
import { useGetXPosts, getGetXPostsQueryKey, type XPost } from '@workspace/api-client-react';
import { ImpactBadge } from '@/components/impact-badge';
import { useI18n } from '@/lib/i18n';

/** Posts from official accounts on X. Renders nothing when the server has no X credentials. */
export function XFeed() {
  const { t, lang, formatDateTime } = useI18n();
  const params = { lang };
  const query = useGetXPosts(params, { query: { queryKey: getGetXPostsQueryKey(params), refetchInterval: 5 * 60_000, placeholderData: keepPreviousData } });
  const feed = query.data;

  if (feed && !feed.enabled) return null;

  return (
    <section className="space-y-5 border-t pt-9" data-testid="section-x-feed">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2 font-data text-[10px] font-medium uppercase tracking-[.18em] text-primary"><AtSign size={13} /> {t('x.kicker')}</div>
          <h2 className="font-editorial text-3xl font-semibold md:text-4xl">{t('x.title')}</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">{t('x.intro')}</p>
        </div>
        {feed?.updatedAt ? <p className="font-data text-[10px] uppercase tracking-[.14em] text-muted-foreground">{t('x.updated', { time: formatDateTime(feed.updatedAt, { dateStyle: 'medium', timeStyle: 'short' }) })}</p> : null}
      </div>

      {query.isPending ? (
        <div className="grid gap-4 md:grid-cols-2" data-testid="state-x-loading">
          {[1, 2].map((item) => <div key={item} className="skeleton h-36 rounded-xl" />)}
          <p className="font-data text-[10px] uppercase tracking-[.16em] text-muted-foreground">{t('x.loading')}...</p>
        </div>
      ) : query.isError ? (
        <div className="flex items-center justify-between gap-4 rounded-lg border border-accent/25 bg-accent/5 px-4 py-3 text-sm text-muted-foreground" data-testid="state-x-error">
          {t('x.error')}
          <button onClick={() => query.refetch()} className="inline-flex shrink-0 items-center gap-1 font-bold text-primary"><RefreshCw size={13} /> {t('state.retry')}</button>
        </div>
      ) : !feed?.posts.length ? (
        <p className="rounded-lg border border-dashed px-4 py-6 text-center text-sm text-muted-foreground" data-testid="state-x-empty">{t('x.empty')}</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {feed.posts.map((post) => <XPostCard key={post.id} post={post} />)}
        </div>
      )}
    </section>
  );
}

function XPostCard({ post }: { post: XPost }) {
  const { t, assetName, formatDateTime } = useI18n();
  return (
    <article className="card-lift flex flex-col rounded-xl border bg-card p-5" data-testid={`card-x-${post.id}`}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
        <span className="font-bold text-foreground" dir="auto">{post.authorName}</span>
        <span dir="ltr">@{post.authorUsername}</span>
        <span className="inline-flex items-center gap-1"><Clock3 size={12} /> {formatDateTime(post.createdAt, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</span>
      </div>
      <p dir="auto" className="mt-3 whitespace-pre-line text-[15px] leading-7">{post.text}</p>

      {post.impacts.length ? (
        <div className="mt-4 space-y-2 rounded-lg border border-border/70 bg-background/35 p-3">
          <div className="flex flex-wrap gap-1.5">
            {post.impacts.map((impact) => <ImpactBadge key={impact.asset} asset={impact.asset} direction={impact.direction} score={impact.score} />)}
          </div>
          {post.explanation ? <p dir="auto" className="text-sm leading-6 text-muted-foreground">{post.explanation}</p> : null}
          {post.whatWouldChangeView ? (
            <p className="border-t border-border/60 pt-2 text-xs leading-6 text-muted-foreground">
              <span className="font-bold text-foreground">{t('news.changeView')}</span> <span dir="auto">{post.whatWouldChangeView}</span>
            </p>
          ) : null}
        </div>
      ) : (
        <p className="mt-4 text-xs leading-5 text-muted-foreground">{t('x.noRule')}</p>
      )}

      <div className="mt-auto flex items-center justify-between gap-4 pt-4">
        <span className="text-xs font-semibold text-muted-foreground">{post.affectedAssets.length ? `${t('news.affected')} ${post.affectedAssets.map(assetName).join(' · ')}` : null}</span>
        <a href={post.url} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-primary" data-testid={`link-x-${post.id}`}>
          {t('x.view')} <ArrowUpRight size={14} className="rtl:-scale-x-100" />
        </a>
      </div>
    </article>
  );
}
