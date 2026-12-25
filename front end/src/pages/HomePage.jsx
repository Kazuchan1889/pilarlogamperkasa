import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Wrench,
  Flame,
  Check,
  Building2,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { featuredClients } from '../data/companyData';
import { finishedProducts, engineeringServices } from '../data/catalogData';

export default function HomePage() {
  const { t, pick } = useLanguage();

  const featuredItems = [
    { ...finishedProducts[0], mode: 'goods' }, // TXL Furnace
    { ...finishedProducts[4], mode: 'goods' }, // SiC Heaters
    { ...finishedProducts[11], mode: 'goods' }, // Additional Platen
    { ...engineeringServices[0], mode: 'services' }, // Die-Casting Overhaul
  ];

  const metrics = [
    { value: t('metrics.yearsVal'), label: t('metrics.years') },
    { value: t('metrics.clientsVal'), label: t('metrics.clients') },
    { value: t('metrics.capacityVal'), label: t('metrics.capacity') },
    { value: t('metrics.tempVal'), label: t('metrics.temp') },
  ];

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative bg-[#091D3D] text-white overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-industrial-grid pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 border-l-4 border-[#E8A317] pl-3 py-0.5">
                <span className="font-mono text-xs tracking-[0.14em] text-[#F2B441] uppercase">
                  {t('hero.badge')}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.08] tracking-tight text-white">
                {t('hero.titleLine1')}{' '}
                <span className="text-[#F2B441]">{t('hero.titleLine2')}</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {t('hero.subtitle')}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#E8A317] text-[#091D3D] hover:bg-[#F2B441] transition-colors rounded-sm"
                >
                  <span>{t('hero.ctaPrimary')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold border border-white/30 text-white hover:bg-white/10 transition-colors rounded-sm"
                >
                  <span>{t('hero.ctaSecondary')}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#F2B441]" />
                </Link>
              </div>
            </div>

            {/* Right Dual Authentic Visual Frame */}
            <div className="lg:col-span-5 space-y-4">
              <div className="border border-white/15 bg-[#0F2F63] rounded-sm overflow-hidden">
                <div className="aspect-[16/10] overflow-hidden bg-slate-900">
                  <img
                    src="/images/hero/diecasting-hero.jpg"
                    alt="Overhaul Mesin Die-Casting PT. Pilar Logam Perkasa"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-4 py-3 flex items-center justify-between border-t border-white/10 text-xs">
                  <span className="font-medium text-slate-200">
                    Die-Casting Overhaul &amp; Automation
                  </span>
                  <span className="font-mono text-[#F2B441]">125T – 800T</span>
                </div>
              </div>

              <Link
                to="/products?tab=goods&cat=furnace"
                className="group grid grid-cols-1 sm:grid-cols-12 items-center bg-white text-slate-900 rounded-sm overflow-hidden border border-white/20 hover:border-[#F2B441] transition-colors"
              >
                <div className="sm:col-span-5 bg-[#EBF1F7] h-full p-3 sm:p-2.5 flex items-center justify-center">
                  <img
                    src="/images/products/txl-furnace.png"
                    alt="PLP THERMIQ Aluminum Holding Furnace TXL Series"
                    className="w-full h-28 sm:h-24 object-contain"
                  />
                </div>
                <div className="sm:col-span-7 p-4">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#004EA2] font-semibold">
                    {t('hero.panelCaption')}
                  </div>
                  <div className="font-display font-bold text-base text-[#0F2F63] mt-0.5 flex items-center justify-between">
                    <span>{t('hero.panelTitle')}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#E8A317] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-snug">
                    {t('hero.panelSub')}
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* METRICS STRIP */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border-x border-slate-200">
            {metrics.map((m, idx) => (
              <div key={idx} className="bg-white py-6 sm:py-7 px-4 sm:px-6">
                <div className="font-mono text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F2F63] tracking-tight">
                  {m.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-600 mt-1.5 font-medium">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TWO CORE DIVISIONS */}
      <section className="bg-[#F6F8FA] py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#004EA2]">
              {t('home.divisionsEyebrow')}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2F63] mt-2 tracking-tight">
              {t('home.divisionsTitle')}
            </h2>
            <p className="text-slate-600 mt-3 leading-relaxed">
              {t('home.divisionsSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Division 1: PLP Engineering */}
            <div className="bg-white border border-slate-200 border-t-4 border-t-[#004EA2] rounded-sm overflow-hidden flex flex-col">
              <div className="aspect-[16/9] bg-slate-100 overflow-hidden relative">
                <img
                  src="/images/services/overhaul-lpdc.jpg"
                  alt="PLP Engineering Die-Casting Overhaul"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-[#0F2F63] text-white font-mono text-xs font-semibold px-3 py-1 rounded-[2px] inline-flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5 text-[#F2B441]" />
                  <span>{t('home.div1Tag')}</span>
                </div>
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="font-display text-2xl font-bold text-[#0F2F63]">
                    {t('home.div1Title')}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {t('home.div1Desc')}
                  </p>
                  <ul className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-slate-700">
                    {[
                      'HPDC & LPDC Overhaul (125–800T)',
                      'PLC / DCS & Control Panel Retrofit',
                      'Additional Platen & Tie Bar Parts',
                      'Robot Teaching & Servo Service',
                    ].map((pt) => (
                      <li key={pt} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#004EA2] shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <Link
                    to="/products?tab=services"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#004EA2] hover:text-[#0F2F63] transition-colors"
                  >
                    <span>{t('home.div1Cta')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Division 2: PLP THERMIQ */}
            <div className="bg-white border border-slate-200 border-t-4 border-t-[#E8A317] rounded-sm overflow-hidden flex flex-col">
              <div className="aspect-[16/9] bg-[#EBF1F7] overflow-hidden relative flex items-center justify-center p-6">
                <img
                  src="/images/products/txl-furnace.png"
                  alt="PLP THERMIQ Aluminum Holding Furnace"
                  className="max-h-full max-w-full object-contain"
                />
                <div className="absolute top-4 left-4 bg-[#E8A317] text-[#091D3D] font-mono text-xs font-bold px-3 py-1 rounded-[2px] inline-flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5" />
                  <span>{t('home.div2Tag')}</span>
                </div>
                <div className="absolute top-4 right-4 bg-white/95 border border-slate-200 px-2.5 py-1.5 rounded-[2px]">
                  <img
                    src="/images/brand/logo-thermiq.png"
                    alt="PLP THERMIQ"
                    className="h-7 w-auto object-contain"
                  />
                </div>
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="font-display text-2xl font-bold text-[#0F2F63]">
                    {t('home.div2Title')}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {t('home.div2Desc')}
                  </p>
                  <ul className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-slate-700">
                    {[
                      'TXL Aluminum Holding Furnace',
                      '7 Industrial Heater Lines (to 1600°C)',
                      'MI Sheath & High-Temp Thermocouples',
                      'RTD Sensors (PT100 – PT1000)',
                    ].map((pt) => (
                      <li key={pt} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#E8A317] shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <Link
                    to="/products?tab=goods"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2F63] hover:text-[#004EA2] transition-colors"
                  >
                    <span>{t('home.div2Cta')}</span>
                    <ArrowRight className="w-4 h-4 text-[#E8A317]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS & SERVICES */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#004EA2]">
                {t('home.featuredEyebrow')}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2F63] mt-2 tracking-tight">
                {t('home.featuredTitle')}
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2F63] hover:text-[#004EA2] border border-slate-300 px-4 py-2.5 rounded-sm self-start sm:self-auto transition-colors"
            >
              <span>{t('home.viewAllCatalog')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredItems.map((item) => {
              const targetUrl =
                item.mode === 'services'
                  ? `/products?tab=services&cat=${item.category}`
                  : `/products?tab=goods&cat=${item.category}`;
              return (
                <Link
                  key={item.id}
                  to={targetUrl}
                  className="group border border-slate-200 rounded-sm bg-white hover:border-[#0F2F63] transition-colors flex flex-col overflow-hidden"
                >
                  <div className="aspect-[4/3] bg-[#F6F8FA] border-b border-slate-200 p-4 flex items-center justify-center overflow-hidden">
                    <img
                      src={item.image}
                      alt={pick(item.name)}
                      className={`w-full h-full ${
                        item.mode === 'services' || item.category === 'spareparts'
                          ? 'object-cover rounded-[2px]'
                          : 'object-contain'
                      } group-hover:scale-[1.03] transition-transform duration-300`}
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold text-slate-500">
                          {item.code}
                        </span>
                        <span
                          className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-[2px] ${
                            item.mode === 'services'
                              ? 'bg-[#EBF1F7] text-[#0F2F63]'
                              : 'bg-[#FEF6E4] text-[#925E07]'
                          }`}
                        >
                          {item.mode === 'services'
                            ? t('products.tabServices')
                            : t('products.tabGoods')}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#0F2F63] group-hover:text-[#004EA2] leading-snug">
                        {pick(item.name)}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {pick(item.shortDesc)}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold text-[#0F2F63]">
                        {item.highlightMetric}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#004EA2]">
                        <span>{t('home.viewDetails')}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* TRUSTED CLIENTS GRID */}
      <section className="bg-[#F6F8FA] py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#004EA2]">
                {t('home.clientsEyebrow')}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2F63] mt-2">
                {t('home.clientsTitle')}
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                {t('home.clientsSubtitle')}
              </p>
            </div>
            <Link
              to="/about#clients"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#004EA2] hover:text-[#0F2F63] shrink-0"
            >
              <span>{t('home.clientsCta')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200">
            {featuredClients.map((client) => (
              <div
                key={client}
                className="bg-white px-5 py-4 flex items-center gap-3 text-sm font-medium text-slate-800"
              >
                <Building2 className="w-4 h-4 text-[#004EA2]/70 shrink-0" />
                <span className="truncate">{client}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA BAND */}
      <section className="bg-[#0F2F63] text-white py-14 relative overflow-hidden">
        <div className="absolute inset-0 bg-industrial-grid pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#F2B441]">
              {t('home.ctaBandEyebrow')}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
              {t('home.ctaBandTitle')}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              {t('home.ctaBandDesc')}
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#E8A317] text-[#091D3D] hover:bg-[#F2B441] transition-colors rounded-sm shrink-0 self-start lg:self-auto"
          >
            <span>{t('home.ctaBandBtn')}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
