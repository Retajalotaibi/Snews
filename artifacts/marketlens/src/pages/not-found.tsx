import { AlertCircle } from 'lucide-react';
import { Link } from 'wouter';
import { useI18n } from '@/lib/i18n';

export default function NotFound() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-md rounded-xl border bg-card p-8 text-center" data-testid="page-not-found">
      <AlertCircle className="mx-auto text-accent" size={28} />
      <h1 className="mt-3 font-editorial text-3xl font-semibold"><span dir="ltr">404</span> · {t('notFound.title')}</h1>
      <p className="mt-3 text-sm text-muted-foreground">{t('notFound.body')}</p>
      <Link href="/" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">
        {t('notFound.back')}
      </Link>
    </div>
  );
}
