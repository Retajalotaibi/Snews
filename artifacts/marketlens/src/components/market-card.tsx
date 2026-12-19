import { ArrowDownRight, ArrowUpRight, Minus, Radio } from 'lucide-react';
import type { MarketAsset } from '@workspace/api-client-react';
import { useI18n } from '@/lib/i18n';

// Today's date in New York, where these ETFs trade.
function newYorkToday() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
}

export function MarketCard({ asset, index = 0 }: { asset: MarketAsset; index?: number }) {
  const { t, assetName, formatDateTime } = useI18n();
  // Outside a trading session the quote is the last close, so say so instead of "live".
  const live = asset.tradingDay === newYorkToday();
  const closeDate = formatDateTime(`${asset.tradingDay}T12:00:00Z`, { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });
  const positive = asset.status === 'up';
  const negative = asset.status === 'down';
  const TrendIcon = positive ? ArrowUpRight : negative ? ArrowDownRight : Minus;
  const tone = positive ? 'text-teal-700' : negative ? 'text-orange-700' : 'text-muted-foreground';
  return (
    <article
      className={`card-lift reveal reveal-delay-${Math.min(index + 1, 4)} relative overflow-hidden rounded-xl border bg-card p-5`}
      data-testid={`card-market-${asset.id}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.14em] text-muted-foreground">{asset.symbol}</p>
          <h3 className="mt-1 font-editorial text-[1.45rem] font-semibold leading-none">{assetName(asset.name)}</h3>
        </div>
        <span className="font-data text-[10px] uppercase tracking-[.12em] text-muted-foreground">
          {live ? <><Radio size={11} className="me-1 inline text-primary" /> {t('card.live')}</> : t('card.close', { date: closeDate })}
        </span>
      </div>
      <div className="mt-7 flex items-end justify-between gap-3">
        <p className="font-data text-2xl font-medium tracking-tight" dir="ltr" data-testid={`text-value-${asset.id}`}>
          {asset.formattedValue}
        </p>
        <div className={`flex items-center gap-1 text-sm font-bold ${tone}`} data-testid={`status-change-${asset.id}`}>
          <TrendIcon size={16} strokeWidth={2.4} className="rtl:-scale-x-100" />
          <span dir="ltr">{asset.changePercent > 0 ? '+' : ''}{asset.changePercent.toFixed(2)}%</span>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between border-t pt-3 text-xs text-muted-foreground">
        <span>{asset.source}</span>
        {live ? <span>{formatDateTime(asset.lastUpdated, { hour: '2-digit', minute: '2-digit' })}</span> : null}
      </div>
    </article>
  );
}
