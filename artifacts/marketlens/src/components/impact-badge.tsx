import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

type ImpactDirection = 'strong-up' | 'up' | 'neutral' | 'down' | 'strong-down' | string;
type KnownDirection = 'strong-up' | 'up' | 'neutral' | 'down' | 'strong-down';

const directionMeta: Record<KnownDirection, { className: string; Icon: typeof ArrowRight }> = {
  'strong-up': { className: 'bg-teal-100 text-teal-800 border-teal-200', Icon: ArrowUpRight },
  up: { className: 'bg-teal-50 text-teal-700 border-teal-200', Icon: ArrowUpRight },
  neutral: { className: 'bg-stone-100 text-stone-600 border-stone-200', Icon: ArrowRight },
  down: { className: 'bg-orange-50 text-orange-800 border-orange-200', Icon: ArrowDownRight },
  'strong-down': { className: 'bg-orange-100 text-orange-900 border-orange-200', Icon: ArrowDownRight },
};

function isKnown(direction: string): direction is KnownDirection {
  return direction in directionMeta;
}

export function ImpactBadge({ asset, direction, score }: { asset: string; direction: ImpactDirection; score?: number }) {
  const { t, assetName } = useI18n();
  const known: KnownDirection = isKnown(direction) ? direction : 'neutral';
  const meta = directionMeta[known];
  const Icon = meta.Icon;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-bold uppercase tracking-[.12em] ${meta.className}`}
      data-testid={`badge-impact-${asset}-${direction}`}
    >
      <span>{assetName(asset)}</span>
      <Icon size={12} strokeWidth={2.4} aria-hidden="true" className="rtl:-scale-x-100" />
      <span>{t(`dir.${known}`)}</span>
      {typeof score === 'number' ? <span className="font-data" dir="ltr">{score > 0 ? '+' : ''}{score}</span> : null}
    </span>
  );
}
