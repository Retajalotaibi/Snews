import { Check, CircleAlert, Scale, X } from 'lucide-react';
import { keepPreviousData } from '@tanstack/react-query';
import { useGetMarketComparison, getGetMarketComparisonQueryKey } from '@workspace/api-client-react';
import { QueryEmpty, QueryError, QueryLoading } from '@/components/query-states';
import { useI18n } from '@/lib/i18n';

export default function Comparison() {
  const { t, lang, formatDateTime } = useI18n();
  const params = { lang };
  const comparisonQuery = useGetMarketComparison(params, { query: { queryKey: getGetMarketComparisonQueryKey(params), refetchInterval: 120_000, placeholderData: keepPreviousData } });
  const comparison = comparisonQuery.data;
  return (
    <div className="space-y-9">
      <section className="reveal flex flex-col justify-between gap-6 border-b pb-8 md:flex-row md:items-end">
        <div><div className="mb-4 flex items-center gap-2 font-data text-[10px] font-medium uppercase tracking-[.18em] text-primary"><Scale size={13} /> {t('cmp.kicker')}</div><h1 className="font-editorial text-5xl font-semibold leading-[.92] md:text-7xl">{t('cmp.title1')}<br /><span className="text-primary">{t('cmp.title2')}</span></h1><p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">{t('cmp.intro')}</p></div>
        {comparison ? <div className="font-data text-[10px] uppercase tracking-[.14em] text-muted-foreground md:text-end">{t('cmp.updated')}<br /><span className="text-foreground">{formatDateTime(comparison.updatedAt, { dateStyle: 'medium', timeStyle: 'short' })}</span></div> : null}
      </section>
      {comparisonQuery.isPending ? <QueryLoading label={t('cmp.loading')} /> : comparisonQuery.isError ? <QueryError onRetry={() => comparisonQuery.refetch()} label={t('cmp.error')} /> : !comparison ? <QueryEmpty label={t('cmp.empty')} /> : (
        <>
          <section className="grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
            <div className="rounded-xl border bg-card p-6 md:p-8">
              <div className="flex items-center justify-between gap-4"><p className="font-data text-[10px] uppercase tracking-[.16em] text-muted-foreground">{t('cmp.relative')}</p><span className="rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-[.14em] text-primary-foreground">{t('cmp.riskBadge', { level: t(`risk.${comparison.riskLevel}`) })}</span></div>
              <div className="mt-9 grid gap-8 sm:grid-cols-2">
                <ScoreRow label={t('cmp.gold')} favoredLabel={t('cmp.favored')} score={comparison.goldScore} favored={comparison.favored === 'gold'} tone="bg-accent" />
                <ScoreRow label={t('cmp.stocks')} favoredLabel={t('cmp.favored')} score={comparison.stocksScore} favored={comparison.favored === 'stocks'} tone="bg-primary" />
              </div>
              <div className="mt-9 border-t pt-5"><p className="font-editorial text-2xl leading-tight">{comparison.favored === 'balanced' ? t('cmp.balanced') : comparison.favored === 'gold' ? t('cmp.goldCleaner') : t('cmp.stocksCleaner')}</p><p className="mt-3 text-sm leading-6 text-muted-foreground">{comparison.explanation}</p></div>
            </div>
            <div className="rounded-xl bg-secondary p-6 md:p-8"><div className="flex items-center gap-2 font-data text-[10px] uppercase tracking-[.16em] text-muted-foreground"><CircleAlert size={14} className="text-accent" /> {t('cmp.beforeKicker')}</div><p className="mt-5 font-editorial text-2xl leading-tight">{t('cmp.beforeTitle')}</p><p className="mt-4 text-sm leading-6 text-muted-foreground">{t('cmp.beforeBody')}</p></div>
          </section>
          <section className="grid gap-4 md:grid-cols-2">
            <FactorList title={t('cmp.supports')} emptyLabel={t('cmp.noFactors')} items={comparison.supportiveFactors} positive />
            <FactorList title={t('cmp.couldChange')} emptyLabel={t('cmp.noFactors')} items={comparison.negativeFactors} positive={false} />
          </section>
        </>
      )}
    </div>
  );
}

function ScoreRow({ label, favoredLabel, score, favored, tone }: { label: string; favoredLabel: string; score: number; favored: boolean; tone: string }) {
  return <div><div className="flex items-baseline justify-between gap-3"><span className="font-editorial text-2xl">{label}</span>{favored ? <span className="font-data text-[9px] font-bold uppercase tracking-[.14em] text-primary">{favoredLabel}</span> : null}</div><div className="mt-3 flex items-center gap-3"><div className="h-3 flex-1 overflow-hidden rounded-full bg-muted"><div className={`h-full rounded-full ${tone} transition-all duration-700`} style={{ width: `${score}%` }} /></div><span className="font-data text-lg">{score}</span></div></div>;
}

function FactorList({ title, emptyLabel, items, positive }: { title: string; emptyLabel: string; items: string[]; positive: boolean }) {
  const Icon = positive ? Check : X;
  return <div className="rounded-xl border bg-card p-6 md:p-8"><h2 className="font-editorial text-2xl font-semibold">{title}</h2>{items?.length ? <ul className="mt-5 space-y-4">{items.map((item, index) => <li key={`${item}-${index}`} className="flex gap-3 text-sm leading-6 text-muted-foreground"><span className={`mt-1.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${positive ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'}`}><Icon size={12} strokeWidth={3} /></span>{item}</li>)}</ul> : <p className="mt-5 text-sm text-muted-foreground">{emptyLabel}</p>}</div>;
}
