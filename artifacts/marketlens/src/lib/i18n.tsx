import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'ar';

const STORAGE_KEY = 'marketlens.lang';

const en = {
  // Shell
  'brand.tagline': 'Context over noise',
  'shell.live': 'Markets live',
  'shell.nav': 'Main navigation',
  'shell.footer': 'For educational purposes only. Not financial advice.',
  'nav.overview': 'Overview',
  'nav.news': 'News desk',
  'nav.comparison': 'Gold vs stocks',
  'lang.switch': 'العربية',
  'lang.switchLabel': 'Switch to Arabic',

  // Home
  'home.kicker': 'The morning read',
  'home.title1': 'What moved.',
  'home.title2': 'Why it matters.',
  'home.intro': 'A live read on the forces moving markets — translated into plain English, with uncertainty left visible.',
  'home.lastRefresh': 'Last market refresh',
  'home.loading': 'Connecting to live markets',
  'home.empty': 'Market overview is not available yet.',
  'home.boardKicker': 'The board',
  'home.boardTitle': 'Key markets',
  'home.instruments': '{n} instruments',
  'home.partial': 'This market snapshot is partial. Some instruments have not reported a current value.',
  'home.noPrices': 'Prices are unavailable for this snapshot.',
  'home.risk': 'Geopolitical risk',
  'home.noDrivers': 'No specific drivers were reported for this snapshot.',
  'home.howTo': 'How to read this',
  'home.howToTitle': 'Markets price stories before they become consensus.',
  'home.howToBody': 'The number is the starting point. The explanation around it is the edge — especially when the signal is mixed or incomplete.',
  'home.readNews': 'Read the news desk',

  // News
  'news.kicker': 'The news desk',
  'news.title1': 'Headlines,',
  'news.title2': 'decoded.',
  'news.intro': 'Only headlines with a defined market catalyst make the desk. Each view shows the asset, direction, score, confidence, and what could change it.',
  'news.headlinesNote': '',
  'news.refreshed': 'Feed refreshed',
  'news.loading': 'Scanning the newswire',
  'news.error': 'The news feed is temporarily unavailable.',
  'news.empty': 'No current headlines match this desk.',
  'news.count': '{n} market-moving stories in view',
  'news.notPredictions': 'Plain-English impact, not predictions',
  'news.partial': 'This feed returned a partial set of stories. The context below reflects only what is currently available.',
  'news.confidence': '{n}% confidence',
  'news.changeView': 'What would change this view?',
  'news.affected': 'Affected:',
  'news.macro': 'Macro context',
  'news.readSource': 'Read source',

  // X feed
  'x.kicker': 'Official accounts on X',
  'x.title': 'Straight from the source',
  'x.intro': 'Recent posts from central banks, OPEC and statistics agencies. Only posts with a clear market link are shown, with their possible impact.',
  'x.updated': 'Updated {time}',
  'x.loading': 'Loading posts from X',
  'x.error': 'Posts from X are temporarily unavailable.',
  'x.empty': 'No recent posts from these accounts have a clear market link.',
  'x.noRule': 'No market rule applies to this post, so no impact is shown.',
  'x.view': 'View on X',

  // Comparison
  'cmp.kicker': 'The comparison',
  'cmp.title1': 'Gold or',
  'cmp.title2': 'stocks?',
  'cmp.intro': 'Not a timeless answer. A read on which exposure has the cleaner case in this particular backdrop.',
  'cmp.updated': 'Updated',
  'cmp.loading': 'Building the relative case',
  'cmp.error': 'The comparison model is temporarily unavailable.',
  'cmp.empty': 'No comparison is available for this market snapshot.',
  'cmp.relative': 'Relative score',
  'cmp.riskBadge': '{level} risk',
  'cmp.gold': 'Gold',
  'cmp.stocks': 'US stocks',
  'cmp.favored': 'Favored',
  'cmp.balanced': 'The case is balanced.',
  'cmp.goldCleaner': 'Gold has the cleaner case right now.',
  'cmp.stocksCleaner': 'US stocks has the cleaner case right now.',
  'cmp.beforeKicker': 'Before you decide',
  'cmp.beforeTitle': 'A score is a lens, not a forecast.',
  'cmp.beforeBody': 'This view weighs today’s backdrop. It does not remove time horizon, valuation, liquidity, or your own risk from the decision.',
  'cmp.supports': 'What supports the favored case',
  'cmp.couldChange': 'What could change the read',
  'cmp.noFactors': 'No factors were reported for this snapshot.',

  // Risk levels
  'risk.low': 'low',
  'risk.moderate': 'moderate',
  'risk.elevated': 'elevated',
  'risk.high': 'high',

  // Impact directions
  'dir.strong-up': 'Strong Up',
  'dir.up': 'Up',
  'dir.neutral': 'Neutral',
  'dir.down': 'Down',
  'dir.strong-down': 'Strong Down',

  // Market card
  'card.live': 'live',
  'card.close': 'Close · {date}',

  // Query states
  'state.loading': 'Reading the desk',
  'state.errorTitle': 'A signal went quiet.',
  'state.errorDefault': 'The desk could not reach the data source.',
  'state.tryAgain': 'Try again when you’re ready.',
  'state.retry': 'Retry',
  'state.emptyTitle': 'Nothing on the board.',

  // 404
  'notFound.title': 'Page not found',
  'notFound.body': 'The page you are looking for does not exist.',
  'notFound.back': 'Back to the news desk',
};

type Key = keyof typeof en;

const ar: Record<Key, string> = {
  'brand.tagline': 'السياق قبل الضجيج',
  'shell.live': 'الأسواق مباشرة',
  'shell.nav': 'التنقل الرئيسي',
  'shell.footer': 'لأغراض تعليمية فقط، وليست نصيحة مالية.',
  'nav.overview': 'نظرة عامة',
  'nav.news': 'مكتب الأخبار',
  'nav.comparison': 'الذهب أم الأسهم',
  'lang.switch': 'English',
  'lang.switchLabel': 'التبديل إلى الإنجليزية',

  'home.kicker': 'قراءة الصباح',
  'home.title1': 'ما الذي تحرّك؟',
  'home.title2': 'ولماذا يهمّ؟',
  'home.intro': 'قراءة مباشرة للقوى التي تحرّك الأسواق، بلغة واضحة وبسيطة، مع إبقاء عدم اليقين ظاهرًا.',
  'home.lastRefresh': 'آخر تحديث للسوق',
  'home.loading': 'جارٍ الاتصال بالأسواق',
  'home.empty': 'النظرة العامة على السوق غير متاحة بعد.',
  'home.boardKicker': 'اللوحة',
  'home.boardTitle': 'الأسواق الرئيسية',
  'home.instruments': 'عدد الأدوات: {n}',
  'home.partial': 'هذه اللقطة من السوق جزئية؛ بعض الأدوات لم تُبلغ عن قيمة حالية.',
  'home.noPrices': 'الأسعار غير متاحة في هذه اللقطة.',
  'home.risk': 'المخاطر الجيوسياسية',
  'home.noDrivers': 'لم تُرصد محرّكات محددة في هذه اللقطة.',
  'home.howTo': 'كيف تقرأ هذا',
  'home.howToTitle': 'تُسعّر الأسواق القصص قبل أن تصبح رأيًا سائدًا.',
  'home.howToBody': 'الرقم نقطة البداية، أما الشرح المحيط به فهو ما يمنحك الأفضلية، خاصةً حين تكون الإشارة متباينة أو ناقصة.',
  'home.readNews': 'اقرأ مكتب الأخبار',

  'news.kicker': 'مكتب الأخبار',
  'news.title1': 'الأخبار',
  'news.title2': 'وأبعادها الاقتصادية',
  'news.intro': 'لا يدخل المكتبَ إلا العناوين التي تحمل محفّزًا واضحًا للسوق. تعرض كل قراءة الأصلَ والاتجاه والدرجة ومستوى الثقة وما قد يغيّرها.',
  'news.headlinesNote': 'تُعرض العناوين بلغتها الأصلية كما نشرها المصدر.',
  'news.refreshed': 'آخر تحديث للأخبار',
  'news.loading': 'جارٍ مسح الأخبار',
  'news.error': 'موجز الأخبار غير متاح مؤقتًا.',
  'news.empty': 'لا توجد عناوين حالية تطابق معايير المكتب.',
  'news.count': 'قصص مؤثرة في السوق: {n}',
  'news.notPredictions': 'أثر مشروح ببساطة، لا توقعات',
  'news.partial': 'أعاد الموجز مجموعة جزئية من القصص؛ يعكس السياق أدناه ما هو متاح حاليًا فقط.',
  'news.confidence': 'الثقة \u2066{n}%\u2069',
  'news.changeView': 'ما الذي قد يغيّر هذه القراءة؟',
  'news.affected': 'الأصول المتأثرة:',
  'news.macro': 'السياق الاقتصادي الكلي',
  'news.readSource': 'اقرأ المصدر',

  'x.kicker': 'الحسابات الرسمية على X',
  'x.title': 'من المصدر مباشرة',
  'x.intro': 'أحدث منشورات البنوك المركزية وأوبك وجهات الإحصاء. لا تظهر إلا المنشورات ذات الصلة الواضحة بالأسواق، مع أثرها المحتمل.',
  'x.updated': 'آخر تحديث {time}',
  'x.loading': 'جارٍ تحميل المنشورات من X',
  'x.error': 'منشورات X غير متاحة مؤقتًا.',
  'x.empty': 'لا توجد منشورات حديثة من هذه الحسابات ذات صلة واضحة بالأسواق.',
  'x.noRule': 'لا تنطبق أي قاعدة سوقية على هذا المنشور، لذا لا يُعرض له أثر.',
  'x.view': 'عرض على X',

  'cmp.kicker': 'المقارنة',
  'cmp.title1': 'الذهب',
  'cmp.title2': 'أم الأسهم؟',
  'cmp.intro': 'ليست إجابة صالحة لكل زمان، بل قراءة لأيّ الخيارين يملك الحجة الأوضح في هذه الظروف تحديدًا.',
  'cmp.updated': 'آخر تحديث',
  'cmp.loading': 'جارٍ بناء المقارنة',
  'cmp.error': 'نموذج المقارنة غير متاح مؤقتًا.',
  'cmp.empty': 'لا تتوفر مقارنة لهذه اللقطة من السوق.',
  'cmp.relative': 'الدرجة النسبية',
  'cmp.riskBadge': 'المخاطر {level}',
  'cmp.gold': 'الذهب',
  'cmp.stocks': 'الأسهم الأمريكية',
  'cmp.favored': 'الأرجح',
  'cmp.balanced': 'الكفّتان متوازنتان.',
  'cmp.goldCleaner': 'الذهب يملك الحجة الأوضح حاليًا.',
  'cmp.stocksCleaner': 'الأسهم الأمريكية تملك الحجة الأوضح حاليًا.',
  'cmp.beforeKicker': 'قبل أن تقرّر',
  'cmp.beforeTitle': 'الدرجة عدسة للفهم، لا توقّع.',
  'cmp.beforeBody': 'تزن هذه القراءة ظروف اليوم، لكنها لا تُغني عن مراعاة الأفق الزمني والتقييم والسيولة ومدى تحمّلك للمخاطر عند اتخاذ القرار.',
  'cmp.supports': 'ما يدعم الكفّة الراجحة',
  'cmp.couldChange': 'ما قد يغيّر هذه القراءة',
  'cmp.noFactors': 'لم تُرصد عوامل في هذه اللقطة.',

  'risk.low': 'منخفضة',
  'risk.moderate': 'معتدلة',
  'risk.elevated': 'مرتفعة',
  'risk.high': 'عالية',

  'dir.strong-up': 'صعود قوي',
  'dir.up': 'صعود',
  'dir.neutral': 'محايد',
  'dir.down': 'هبوط',
  'dir.strong-down': 'هبوط قوي',

  'card.live': 'مباشر',
  'card.close': 'إغلاق {date}',

  'state.loading': 'جارٍ قراءة البيانات',
  'state.errorTitle': 'انقطعت إحدى الإشارات.',
  'state.errorDefault': 'تعذّر الوصول إلى مصدر البيانات.',
  'state.tryAgain': 'حاول مرة أخرى متى شئت.',
  'state.retry': 'إعادة المحاولة',
  'state.emptyTitle': 'لا شيء على اللوحة.',

  'notFound.title': 'الصفحة غير موجودة',
  'notFound.body': 'الصفحة التي تبحث عنها غير موجودة.',
  'notFound.back': 'العودة إلى الأخبار',
};

const dictionaries: Record<Lang, Record<Key, string>> = { en, ar };

// Asset names come from the API as English identifiers; translate for display only.
const assetNamesAr: Record<string, string> = {
  Gold: 'الذهب',
  'S&P 500': 'إس آند بي 500',
  Oil: 'النفط',
  Inflation: 'التضخم',
  'Energy stocks': 'أسهم الطاقة',
  Nasdaq: 'ناسداك',
  Bonds: 'السندات',
  USD: 'الدولار الأمريكي',
};

/** Mirrors the inline script in index.html, which applies it before first paint. */
export function detectLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'ar' || stored === 'en') return stored;
  } catch {
    // Storage can be unavailable (private mode); fall through to the browser.
  }
  const primary = navigator.languages?.[0] ?? navigator.language ?? 'en';
  return /^ar\b/i.test(primary) ? 'ar' : 'en';
}

type I18n = {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  setLang: (lang: Lang) => void;
  t: (key: Key, vars?: Record<string, string | number>) => string;
  assetName: (name: string) => string;
  formatDateTime: (iso: string, options: Intl.DateTimeFormatOptions) => string;
};

const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLang);
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Not persisted; the choice still applies for this visit.
    }
  }, []);

  const value = useMemo<I18n>(() => {
    // Arabic text with Latin digits, matching the prices the API formats.
    const locale = lang === 'ar' ? 'ar-u-nu-latn' : undefined;
    return {
      lang,
      dir,
      setLang,
      t: (key, vars) => {
        let text = dictionaries[lang][key] ?? en[key];
        if (vars) {
          for (const [name, v] of Object.entries(vars)) text = text.replaceAll(`{${name}}`, String(v));
        }
        return text;
      },
      assetName: (name) => (lang === 'ar' ? assetNamesAr[name] ?? name : name),
      formatDateTime: (iso, options) => new Date(iso).toLocaleString(locale, options),
    };
  }, [lang, dir, setLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18n {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useI18n must be used inside I18nProvider');
  return context;
}
