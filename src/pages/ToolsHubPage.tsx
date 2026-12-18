import { Link } from 'react-router-dom';
import { PageHeader } from '@/src/components/Layout';
import { useApp } from '@/src/context/AppContext';
import { prefetchRoute } from '@/src/lib/routePrefetch';

const TOOL_CARDS = [
  {
    to: '/tools/prayer',
    icon: 'ri-time-line',
    title: 'Smart Prayer Times',
    titleUr: 'نماز ٹائمنگ اور الارم',
    desc: 'Dual alarms for Azan and Jamaat with 5 calculation methods.',
    descUr: 'وقتِ داخلہ اور وقتِ جماعت کے الگ الارم، ہر شہر کے مطابق اوقات۔',
  },
  {
    to: '/tools/qibla',
    icon: 'ri-compass-3-line',
    title: 'Live GPS Qibla',
    titleUr: 'قبلہ نما',
    desc: 'Real-time Kaaba bearing with a 3D compass dial.',
    descUr: 'تھری ڈی قطب نما، درست قبلہ زاویہ اور سیدھ ہونے پر سبز روشنی۔',
  },
  {
    to: '/tools/zakat',
    icon: 'ri-hand-coin-line',
    title: 'Zakat Calculator',
    titleUr: 'خودکار زکوۃ کیلکولیٹر',
    desc: 'Gold, silver, cash, business stock and liabilities in one form.',
    descUr: 'سونا، چاندی، نقدی، کاروباری اسٹاک اور قرض — مکمل حساب۔',
  },
  {
    to: '/tools/inheritance',
    icon: 'ri-scales-3-line',
    title: 'Inheritance Calculator',
    titleUr: 'وراثت کیلکولیٹر',
    desc: 'Quranic shares for spouse, children, parents and siblings.',
    descUr: 'شریکِ حیات، اولاد، والدین اور بہن بھائیوں کے شرعی حصے۔',
  },
  {
    to: '/tools/tasbeeh',
    icon: 'ri-fingerprint-line',
    title: 'Smart Digital Tasbeeh',
    titleUr: 'سمارٹ ڈیجیٹل تسبیح',
    desc: 'Tap, volume-key counting and haptic feedback with saved rounds.',
    descUr: 'ٹیپ، والیوم بٹن سے گنتی، وائبریشن اور محفوظ شدہ دور۔',
  },
];

export function ToolsHubPage() {
  const { t, lang } = useApp();

  return (
    <div>
      <PageHeader
        eyebrow={t('navTools')}
        title={t('toolsTitle')}
        subtitle={t('toolsSub')}
        icon="ri-compass-3-line"
      />

      <div className="grid gap-3 sm:grid-cols-2">
        {TOOL_CARDS.map((card) => (
          <Link
            key={card.to}
            to={card.to}
            onPointerEnter={() => prefetchRoute(card.to)}
            onTouchStart={() => prefetchRoute(card.to)}
            onFocus={() => prefetchRoute(card.to)}
            className="group relative flex items-start gap-3.5 overflow-hidden rounded-panel border border-border/90 bg-card/95 p-5 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:bg-surface hover:shadow-lift"
          >
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/[0.04] via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />

            <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-surface text-primary shadow-sm transition-colors duration-200 group-hover:border-primary/40 group-hover:bg-primary group-hover:text-primary-foreground">
              <i className={`${card.icon} text-xl`} />
            </span>

            <span className="relative min-w-0 flex-1">
              {lang === 'ur' ? (
                <span className="font-urdu block text-sm font-bold text-foreground" dir="rtl">
                  {card.titleUr}
                </span>
              ) : (
                <span className="block font-display text-sm font-bold text-foreground">
                  {card.title}
                </span>
              )}
              <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                {lang === 'ur' ? card.descUr : card.desc}
              </span>
              <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
                {lang === 'ur' ? 'کھولیں' : 'Open'}{' '}
                <i className="ri-arrow-right-line transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
