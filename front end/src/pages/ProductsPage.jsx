import { useEffect, useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Package,
  Wrench,
  ArrowUpRight,
  Search,
  CheckCircle2,
  FileText,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  finishedProducts,
  engineeringServices,
  productCategories,
  serviceCategories,
  txlFurnaceModels,
  furnaceComparison,
  thermocoupleAlloys,
} from '../data/catalogData';
import ProductDetailModal from '../components/ProductDetailModal';
import { Reveal, EASE_EDITORIAL } from '../components/MotionPrimitives';

function ServicePhotoCarousel({ images = [], alt, badge }) {
  const [idx, setIdx] = useState(0);
  const safeImages = images.length > 0 ? images : [''];

  return (
    <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] bg-slate-900 overflow-hidden group">
      <AnimatePresence mode="wait">
        <motion.img
          key={safeImages[idx]}
          src={safeImages[idx]}
          alt={alt}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
          className="w-full h-full object-cover"
        />
      </AnimatePresence>

      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 to-transparent pointer-events-none" />

      <span className="absolute top-4 left-4 font-sans tabular-nums text-xs font-semibold bg-[#071936]/85 backdrop-blur-xs text-[#F2B441] px-3 py-1 rounded-full border border-white/10">
        {badge}
      </span>

      {safeImages.length > 1 && (
        <>
          <button
            type="button"
            onClick={() =>
              setIdx((p) => (p - 1 + safeImages.length) % safeImages.length)
            }
            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 hover:bg-[#0B254E] text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setIdx((p) => (p + 1) % safeImages.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 hover:bg-[#0B254E] text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
            aria-label="Next photo"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <div className="absolute bottom-3.5 inset-x-0 flex items-center justify-center gap-1.5">
            {safeImages.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIdx(i)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  i === idx ? 'w-6 bg-[#F2B441]' : 'w-1.5 bg-white/60 hover:bg-white'
                }`}
                aria-label={`Photo ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function ProductsPage() {
  const { lang, t, pick } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialTab =
    searchParams.get('tab') === 'services' ? 'services' : 'goods';
  const initialCat = searchParams.get('cat') || 'all';

  const [activeTab, setActiveTab] = useState(initialTab);
  const [activeCat, setActiveCat] = useState(initialCat);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  // Interactive TXL Explorer state
  const [txlSubTab, setTxlSubTab] = useState('models');
  const [selectedTxlIdx, setSelectedTxlIdx] = useState(1); // TXL-1100VIH default
  const activeTxl = txlFurnaceModels[selectedTxlIdx];

  useEffect(() => {
    const paramTab =
      searchParams.get('tab') === 'services' ? 'services' : 'goods';
    const paramCat = searchParams.get('cat') || 'all';
    setActiveTab(paramTab);
    setActiveCat(paramCat);
  }, [searchParams]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setActiveCat('all');
    setSearchQuery('');
    setSearchParams({ tab });
  };

  const handleCatChange = (cat) => {
    setActiveCat(cat);
    if (cat === 'all') {
      setSearchParams({ tab: activeTab });
    } else {
      setSearchParams({ tab: activeTab, cat });
    }
  };

  const categories =
    activeTab === 'goods' ? productCategories : serviceCategories;

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return finishedProducts.filter((p) => {
      if (activeCat !== 'all' && p.category !== activeCat) return false;
      if (!q) return true;
      const haystack = [
        p.code,
        p.brand,
        p.highlightMetric,
        p.name.id,
        p.name.en,
        p.shortDesc.id,
        p.shortDesc.en,
        ...(p.specs || []).map((s) => s.value),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCat, searchQuery]);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return engineeringServices.filter((s) => {
      if (activeCat !== 'all' && s.category !== activeCat) return false;
      if (!q) return true;
      const haystack = [
        s.code,
        s.brand,
        s.highlightMetric,
        s.name.id,
        s.name.en,
        s.shortDesc.id,
        s.shortDesc.en,
        ...(s.brands || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCat, searchQuery]);

  const showTxlExplorer =
    activeTab === 'goods' && !searchQuery.trim() && activeCat === 'furnace';
  const showTcTechSection =
    activeTab === 'goods' && !searchQuery.trim() && activeCat === 'sensors';

  return (
    <div>
      {/* EDITORIAL PAGE HEADER */}
      <section className="relative bg-[#071936] text-white overflow-hidden">
        <div className="absolute inset-0 bg-subtle-grid pointer-events-none" />
        <div className="absolute -right-24 top-0 w-96 h-96 bg-[#E59A1A]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-20">
          <Reveal className="max-w-3xl space-y-2.5 sm:space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F2B441]">
              <span className="w-6 sm:w-8 h-[2px] bg-[#E59A1A]" />
              <span>{t('products.eyebrow')}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {t('products.title')}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl">
              {t('products.subtitle')}
            </p>
          </Reveal>
        </div>
      </section>

      {/* COMPACT STICKY BRANCH SWITCHER & QUICK SEARCH BAR */}
      <section className="bg-white/95 backdrop-blur-md border-b border-slate-200 sticky top-[64px] sm:top-[74px] z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 sm:py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-3">
          {/* Animated Pill Switcher: Barang Jadi vs Jasa Teknik */}
          <div className="inline-flex p-1 bg-[#F7F9FC] border border-slate-200 rounded-xl w-full md:w-auto">
            {[
              {
                id: 'goods',
                label: t('products.tabGoods'),
                count: finishedProducts.length,
                icon: Package,
              },
              {
                id: 'services',
                label: t('products.tabServices'),
                count: engineeringServices.length,
                icon: Wrench,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={`relative flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-slate-600 hover:text-[#0B254E]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="catalogBranchTab"
                      transition={{ type: 'spring', bounce: 0.18, duration: 0.4 }}
                      className={`absolute inset-0 rounded-lg ${
                        tab.id === 'goods' ? 'bg-[#0B254E]' : 'bg-[#004EA2]'
                      }`}
                    />
                  )}
                  <Icon
                    className={`relative z-10 w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${
                      active && tab.id === 'goods' ? 'text-[#F2B441]' : ''
                    }`}
                  />
                  <span className="relative z-10 truncate">{tab.label}</span>
                  <span
                    className={`relative z-10 hidden sm:inline font-sans tabular-nums text-[11px] px-1.5 py-0.5 rounded-md ${
                      active
                        ? 'bg-white/15 text-white'
                        : 'bg-slate-200/80 text-slate-600'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Real-time Quick Search */}
          <div className="relative w-full md:w-72 lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'id'
                  ? 'Cari TXL, SiC, PT100, Toshiba...'
                  : 'Search TXL, SiC, PT100, Toshiba...'
              }
              className="w-full pl-9 pr-8 py-2 sm:py-2.5 text-xs sm:text-sm bg-[#F7F9FC] border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#004EA2] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Sub-category Horizontal Scroll Pills */}
        <div className="border-t border-slate-100 bg-[#F7F9FC]/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 sm:py-2.5 flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar">
            {categories.map((cat) => {
              const active = activeCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCatChange(cat.id)}
                  className={`px-3 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold rounded-full whitespace-nowrap transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#0B254E] text-white border-[#0B254E]'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-[#0B254E] hover:text-[#0B254E]'
                  }`}
                >
                  {pick(cat.label)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* CATALOG CONTENT */}
      <section className="bg-white py-6 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 space-y-10 sm:space-y-16">
          {/* BRANCH A: FINISHED PRODUCTS */}
          {activeTab === 'goods' && (
            <>
              {/* INTERACTIVE TXL FURNACE EXPLORER (Only in Furnace Category) */}
              {showTxlExplorer && (
                <Reveal>
                  <div className="rounded-2xl border border-slate-200/90 bg-[#F7F9FC] overflow-hidden shadow-sm">
                    <div className="bg-[#0B254E] text-white px-4 sm:px-8 py-4 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                        <div className="bg-white px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-lg shrink-0">
                          <img
                            src="/images/brand/logo-thermiq.png"
                            alt="PLP THERMIQ"
                            className="h-6 sm:h-7 w-auto object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] sm:text-xs font-medium text-[#F2B441]">
                            Interactive Technical Explorer
                          </div>
                          <h2 className="font-display text-base sm:text-2xl font-bold leading-snug">
                            Aluminum Holding Furnace — TXL Series
                          </h2>
                        </div>
                      </div>

                      {/* Sub-tabs: Clean 3-column fit on mobile (zero cutoff!), inline pill on desktop */}
                      <div className="grid grid-cols-3 lg:inline-flex gap-1 p-1 bg-white/10 rounded-xl w-full lg:w-auto">
                        {[
                          {
                            id: 'models',
                            label: { id: 'Model & Daya', en: 'Models' },
                          },
                          {
                            id: 'compare',
                            label: { id: 'Perbandingan', en: 'Compare' },
                          },
                          {
                            id: 'insulation',
                            label: { id: 'Insulasi', en: 'Insulation' },
                          },
                        ].map((st) => (
                          <button
                            key={st.id}
                            type="button"
                            onClick={() => setTxlSubTab(st.id)}
                            className={`px-2 sm:px-4 py-2 sm:py-1.5 text-[11px] sm:text-xs font-semibold text-center rounded-lg transition-colors cursor-pointer ${
                              txlSubTab === st.id
                                ? 'bg-[#E59A1A] text-[#071936]'
                                : 'text-white/85 hover:text-white'
                            }`}
                          >
                            {pick(st.label)}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 sm:p-8">
                      <AnimatePresence mode="wait">
                        {txlSubTab === 'models' && (
                          <motion.div
                            key="txl-models"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25 }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center"
                          >
                            <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-4 sm:p-5 flex items-center justify-center">
                              <img
                                src="/images/products/txl-furnace.png"
                                alt="TXL Aluminum Holding Furnace"
                                className="max-h-44 sm:max-h-56 w-auto object-contain"
                              />
                            </div>

                            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                              <div>
                                <div className="text-xs font-semibold text-slate-500 mb-2">
                                  {lang === 'id'
                                    ? 'Pilih kapasitas model untuk melihat spesifikasi:'
                                    : 'Select a model capacity to inspect specifications:'}
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                  {txlFurnaceModels.map((m, idx) => (
                                    <button
                                      key={m.model}
                                      type="button"
                                      onClick={() => setSelectedTxlIdx(idx)}
                                      className={`py-2.5 px-2.5 rounded-xl font-sans tabular-nums text-xs font-bold border transition-all cursor-pointer ${
                                        idx === selectedTxlIdx
                                          ? 'bg-[#0B254E] text-[#F2B441] border-[#0B254E] shadow-sm'
                                          : 'bg-white text-slate-700 border-slate-200 hover:border-[#0B254E]'
                                      }`}
                                    >
                                      {m.model}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                                {[
                                  {
                                    label: lang === 'id' ? 'Kapasitas' : 'Capacity',
                                    value: `${activeTxl.capacity} kg`,
                                  },
                                  {
                                    label: lang === 'id' ? 'Daya Unit' : 'Unit Power',
                                    value: `${activeTxl.unitPower} kW`,
                                  },
                                  {
                                    label: lang === 'id' ? 'Daya Heater' : 'Heater Power',
                                    value: `${activeTxl.heaterPower} kW`,
                                  },
                                  {
                                    label: lang === 'id' ? 'Jumlah Heater' : 'No. Heaters',
                                    value: `${activeTxl.heaters} Unit`,
                                  },
                                ].map((stat) => (
                                  <div
                                    key={stat.label}
                                    className="bg-white border border-slate-200/90 rounded-xl p-3 sm:p-4"
                                  >
                                    <div className="text-[11px] font-medium text-slate-500">
                                      {stat.label}
                                    </div>
                                    <div className="font-sans tabular-nums text-base sm:text-xl font-bold text-[#0B254E] mt-0.5 sm:mt-1">
                                      {stat.value}
                                    </div>
                                  </div>
                                ))}
                              </div>

                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                                <span className="text-xs text-slate-600">
                                  Horizontal Immersion Heater · PLC / PID Control · ~60°C Outer Body
                                </span>
                                <Link
                                  to={`/contact?type=goods&item=${encodeURIComponent(
                                    `Aluminum Holding Furnace ${activeTxl.model}`
                                  )}`}
                                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold bg-[#0B254E] text-white hover:bg-[#004EA2] rounded-xl sm:rounded-lg transition-colors"
                                >
                                  <span>
                                    {lang === 'id'
                                      ? `Minta Penawaran ${activeTxl.model}`
                                      : `Request Quote for ${activeTxl.model}`}
                                  </span>
                                  <ArrowUpRight className="w-4 h-4 text-[#F2B441]" />
                                </Link>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {txlSubTab === 'compare' && (
                          <motion.div
                            key="txl-compare"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25 }}
                            className="space-y-4 sm:space-y-5"
                          >
                            <div className="bg-white border border-slate-200 rounded-xl p-3 sm:p-4 flex justify-center">
                              <img
                                src="/images/products/txl-comparison.png"
                                alt="Radiant Top vs Horizontal Immersion"
                                className="max-h-40 sm:max-h-48 w-auto object-contain"
                              />
                            </div>
                            {/* Mobile & Narrow Tablet (< md): Zero-cutoff Stacked Comparison Cards */}
                            <div className="md:hidden space-y-2.5">
                              {furnaceComparison.map((row, idx) => (
                                <div
                                  key={idx}
                                  className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2"
                                >
                                  <div className="text-xs font-bold text-[#0B254E]">
                                    {pick(row.factor)}
                                  </div>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2.5 text-xs">
                                    <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                                      <span className="block text-[10px] font-semibold uppercase text-slate-400">
                                        Radiant Top
                                      </span>
                                      <span className="text-slate-600 mt-0.5 block leading-snug">
                                        {pick(row.radiant)}
                                      </span>
                                    </div>
                                    <div className="p-2.5 rounded-lg bg-[#FEF6E4]/65 border border-[#F2B441]/30">
                                      <span className="block text-[10px] font-semibold uppercase text-[#925E07]">
                                        Horizontal Immersion (PLP THERMIQ)
                                      </span>
                                      <span className="text-[#0B254E] font-medium mt-0.5 block leading-snug">
                                        {pick(row.immersion)}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>

                            {/* Tablet Landscape & Desktop (md+): Full Comparison Table */}
                            <div className="hidden md:block bg-white border border-slate-200 rounded-xl overflow-hidden">
                              <table className="w-full text-sm text-left">
                                <thead className="bg-[#0B254E] text-white text-xs">
                                  <tr>
                                    <th className="py-2.5 px-3.5">Factor</th>
                                    <th className="py-2.5 px-3.5">Radiant Top</th>
                                    <th className="py-2.5 px-3.5 bg-[#143B73]">
                                      Horizontal Immersion (PLP THERMIQ)
                                    </th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200">
                                  {furnaceComparison.map((row, idx) => (
                                    <tr key={idx}>
                                      <td className="py-2.5 px-3.5 font-semibold text-slate-800">
                                        {pick(row.factor)}
                                      </td>
                                      <td className="py-2.5 px-3.5 text-slate-600">
                                        {pick(row.radiant)}
                                      </td>
                                      <td className="py-2.5 px-3.5 font-medium text-[#0B254E] bg-[#FEF6E4]/45">
                                        {pick(row.immersion)}
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </motion.div>
                        )}

                        {txlSubTab === 'insulation' && (
                          <motion.div
                            key="txl-insulation"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25 }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center"
                          >
                            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex justify-center">
                              <img
                                src="/images/products/txl-insulation.png"
                                alt="Insulation & Non-Wetting Board Construction"
                                className="max-h-56 sm:max-h-64 w-auto object-contain"
                              />
                            </div>
                            <div className="lg:col-span-5 space-y-2.5 sm:space-y-3">
                              {[
                                {
                                  t: '01 · Direct Heating',
                                  d:
                                    lang === 'id'
                                      ? 'Panas ditransfer langsung di dalam lelehan aluminium sehingga heat loss tidak langsung lebih kecil.'
                                      : 'Heat transfers directly within the molten aluminum bath, reducing indirect energy losses.',
                                },
                                {
                                  t: '02 · Microporous + Non-Wetting Board',
                                  d:
                                    lang === 'id'
                                      ? 'Perpaduan Microporous Insulation dan Non-Wetting Board menahan panas agar tidak mudah keluar ke casing.'
                                      : 'Low-conductivity backup insulation paired with molten-metal-facing non-wetting lining limits heat escape.',
                                },
                                {
                                  t: '03 · Suhu Bodi Luar ~60°C',
                                  d:
                                    lang === 'id'
                                      ? 'Permukaan luar furnace jauh lebih dingin sehingga area kerja di sekitar operator tetap aman dan nyaman.'
                                      : 'Lower external casing temperature improves workplace comfort and reduces ambient heat release.',
                                },
                              ].map((card) => (
                                <div
                                  key={card.t}
                                  className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-4"
                                >
                                  <div className="font-display font-bold text-xs sm:text-sm text-[#0B254E]">
                                    {card.t}
                                  </div>
                                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                                    {card.d}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </Reveal>
              )}

              {/* FINISHED PRODUCT CARDS — Online-Shop Style: 2-Col Mobile, 3-Col iPad/Tablet, 3-Col Desktop */}
              {filteredProducts.length === 0 ? (
                <div className="text-center py-14 bg-[#F7F9FC] rounded-2xl border border-slate-200 px-4">
                  <p className="text-sm text-slate-600 font-medium">
                    {lang === 'id'
                      ? `Tidak ada produk yang cocok dengan "${searchQuery}".`
                      : `No products matched "${searchQuery}".`}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      handleCatChange('all');
                    }}
                    className="mt-3 text-sm font-semibold text-[#004EA2] hover:underline cursor-pointer"
                  >
                    {lang === 'id' ? 'Reset pencarian' : 'Reset search'}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
                  {filteredProducts.map((product) => (
                    <motion.article
                      key={product.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                      className="group bg-white border border-slate-200/90 hover:border-[#004EA2] rounded-xl lg:rounded-2xl overflow-hidden shadow-[0_1px_5px_rgba(11,37,78,0.04)] hover:shadow-[0_12px_28px_rgba(11,37,78,0.09)] transition-all duration-300 flex flex-col"
                    >
                      {/* Clickable Product Image */}
                      <div
                        onClick={() => setSelectedItem(product)}
                        className="aspect-square sm:aspect-[4/3] lg:aspect-[16/10] bg-[#F7F9FC] p-2.5 sm:p-3.5 lg:p-5 flex items-center justify-center overflow-hidden cursor-pointer relative"
                      >
                        <img
                          src={product.image}
                          alt={pick(product.name)}
                          className={`w-full h-full ${
                            product.category === 'spareparts'
                              ? 'object-cover rounded-lg'
                              : 'object-contain'
                          } group-hover:scale-105 transition-transform duration-500`}
                        />
                        <span className="absolute top-2 left-2 lg:top-3.5 lg:left-3.5 text-[9px] lg:text-[11px] font-semibold px-2 py-0.5 lg:px-2.5 lg:py-1 bg-white/95 border border-slate-200/80 text-[#0B254E] rounded-full">
                          {product.brand}
                        </span>
                      </div>

                      {/* Card Body: Online-Shop Compact on Mobile & iPad, Full Editorial on Desktop (lg+) */}
                      <div className="p-3 sm:p-3.5 lg:p-6 flex-1 flex flex-col justify-between gap-2.5 lg:gap-5">
                        <div className="space-y-1 lg:space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-1">
                            <span className="hidden lg:inline font-mono text-xs text-slate-400">
                              {product.code}
                            </span>
                            <span className="font-sans tabular-nums text-[10px] lg:text-[11px] font-semibold text-[#925E07] bg-[#FEF6E4] px-2 py-0.5 rounded-full truncate max-w-full">
                              {product.highlightMetric}
                            </span>
                          </div>
                          <h3
                            onClick={() => setSelectedItem(product)}
                            className="font-display text-[13px] sm:text-sm lg:text-lg font-bold text-[#0B254E] group-hover:text-[#004EA2] transition-colors leading-snug line-clamp-2 cursor-pointer"
                          >
                            {pick(product.name)}
                          </h3>
                          <p className="hidden lg:block text-sm text-slate-600 leading-relaxed line-clamp-3">
                            {pick(product.shortDesc)}
                          </p>
                        </div>

                        {/* Mobile & iPad (< lg): Single Clean Action; Desktop (lg+): Dual Buttons */}
                        <div className="pt-2 lg:pt-4 border-t border-slate-100 flex items-center gap-2 lg:gap-2.5">
                          <button
                            type="button"
                            onClick={() => setSelectedItem(product)}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 lg:px-3.5 py-2 lg:py-2.5 text-[11px] lg:text-xs font-semibold bg-[#F7F9FC] lg:bg-white border border-slate-200 text-[#0B254E] hover:border-[#0B254E] hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5 shrink-0 hidden lg:inline" />
                            <span>
                              <span className="lg:hidden">
                                {lang === 'id' ? 'Lihat Detail' : 'View Spec'}
                              </span>
                              <span className="hidden lg:inline">{t('products.viewSpec')}</span>
                            </span>
                          </button>
                          <Link
                            to={`/contact?type=goods&item=${encodeURIComponent(
                              pick(product.name)
                            )}`}
                            className="hidden lg:inline-flex flex-1 items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold bg-[#0B254E] text-white hover:bg-[#004EA2] rounded-lg transition-colors"
                          >
                            <span>{t('products.inquireNow')}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#F2B441]" />
                          </Link>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              )}

              {/* THERMOCOUPLE ALLOY REFERENCE */}
              {showTcTechSection && (
                <Reveal className="rounded-2xl border border-slate-200 bg-[#F7F9FC] p-4 sm:p-8 space-y-5 sm:space-y-6">
                  <h2 className="font-display text-lg sm:text-2xl font-bold text-[#0B254E]">
                    {t('products.thermocoupleTableTitle')}
                  </h2>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
                    <div className="lg:col-span-6 bg-white border border-slate-200 p-3 sm:p-4 rounded-xl">
                      <img
                        src="/images/products/tc-chart.png"
                        alt="Thermocouple Characteristics by Alloy Classification"
                        className="w-full h-auto object-contain"
                      />
                    </div>
                    {/* Mobile (< sm): Zero-cutoff Thermocouple Cards */}
                    <div className="lg:col-span-6 sm:hidden space-y-2">
                      {thermocoupleAlloys.map((row) => (
                        <div
                          key={row.type}
                          className="bg-white border border-slate-200 rounded-xl p-3 flex flex-col gap-1"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#0B254E] text-[#F2B441] text-xs font-bold">
                                {row.type}
                              </span>
                              <span className="text-[11px] font-semibold text-slate-500">
                                {row.group} Metal
                              </span>
                            </div>
                            <span className="font-sans tabular-nums text-xs font-bold text-[#0B254E]">
                              {row.range}
                            </span>
                          </div>
                          <div className="text-xs text-slate-600 leading-snug pt-0.5">
                            {row.material}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tablet & Desktop (sm+): Full Table */}
                    <div className="hidden sm:block lg:col-span-6 overflow-x-auto bg-white border border-slate-200 rounded-xl">
                      <table className="w-full text-xs sm:text-sm text-left">
                        <thead className="bg-[#0B254E] text-white text-xs">
                          <tr>
                            <th className="py-2.5 px-3.5">Type</th>
                            <th className="py-2.5 px-3.5">Material</th>
                            <th className="py-2.5 px-3.5">Range</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {thermocoupleAlloys.map((row, idx) => (
                            <tr
                              key={row.type}
                              className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FEF6E4]/35'}
                            >
                              <td className="py-2 px-3.5 font-sans font-bold text-[#0B254E]">
                                {row.type}
                              </td>
                              <td className="py-2 px-3.5 text-slate-700">
                                {row.material}
                              </td>
                              <td className="py-2 px-3.5 font-sans tabular-nums text-slate-800 whitespace-nowrap">
                                {row.range}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </Reveal>
              )}
            </>
          )}

          {/* BRANCH B: ENGINEERING SERVICES */}
          {activeTab === 'services' && (
            <>
              {filteredServices.length === 0 ? (
                <div className="text-center py-14 bg-[#F7F9FC] rounded-2xl border border-slate-200 px-4">
                  <p className="text-sm text-slate-600 font-medium">
                    {lang === 'id'
                      ? `Tidak ada layanan yang cocok dengan "${searchQuery}".`
                      : `No services matched "${searchQuery}".`}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      handleCatChange('all');
                    }}
                    className="mt-3 text-sm font-semibold text-[#004EA2] hover:underline cursor-pointer"
                  >
                    {lang === 'id' ? 'Reset pencarian' : 'Reset search'}
                  </button>
                </div>
              ) : (
                <>
                  {/* MOBILE (2-col) & IPAD/TABLET (2-col / 3-col) Online-Shop Style Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 gap-3 sm:gap-4 lg:hidden">
                    {filteredServices.map((service) => (
                      <motion.article
                        key={`m-${service.id}`}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                        onClick={() => setSelectedItem(service)}
                        className="bg-white border border-slate-200/90 hover:border-[#004EA2] rounded-xl sm:rounded-2xl overflow-hidden shadow-[0_1px_5px_rgba(11,37,78,0.04)] flex flex-col cursor-pointer active:scale-[0.98] transition-all"
                      >
                        <div className="aspect-[4/3] sm:aspect-[16/10] bg-slate-900 relative overflow-hidden">
                          <img
                            src={service.image}
                            alt={pick(service.name)}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                          <span className="absolute top-2 left-2 sm:top-3 sm:left-3 text-[9px] sm:text-[11px] font-semibold bg-[#071936]/90 text-[#F2B441] px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full">
                            {service.highlightMetric}
                          </span>
                        </div>

                        <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between gap-2.5 sm:gap-4">
                          <div className="space-y-1 sm:space-y-2">
                            <span className="inline-block text-[9px] sm:text-[11px] font-semibold text-[#004EA2] bg-[#EDF2F7] px-2 py-0.5 rounded-full">
                              {service.brand}
                            </span>
                            <h2 className="font-display text-[13px] sm:text-base font-bold text-[#0B254E] leading-snug line-clamp-2">
                              {pick(service.name)}
                            </h2>
                            <p className="hidden sm:block text-xs text-slate-600 line-clamp-2 leading-relaxed">
                              {pick(service.shortDesc)}
                            </p>
                          </div>

                          <div className="pt-2 sm:pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                            <span className="text-[11px] sm:text-xs font-semibold text-[#004EA2]">
                              {lang === 'id' ? 'Detail & Galeri' : 'Details & Photos'}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#004EA2] shrink-0" />
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </div>

                  {/* DESKTOP (lg+): Full Editorial 12-Col Service Cards (Unchanged!) */}
                  <div className="hidden lg:block space-y-8">
                    {filteredServices.map((service) => (
                      <Reveal key={service.id}>
                        <article className="border border-slate-200/90 rounded-2xl overflow-hidden bg-white shadow-xs hover:shadow-md transition-shadow grid grid-cols-1 lg:grid-cols-12">
                          <ServicePhotoCarousel
                            images={service.gallery || [service.image]}
                            alt={pick(service.name)}
                            badge={`${service.code} · ${service.highlightMetric}`}
                          />

                          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                            <div className="space-y-4">
                              <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-[#EDF2F7] text-[#004EA2]">
                                {service.brand}
                              </span>
                              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B254E] leading-tight">
                                {pick(service.name)}
                              </h2>
                              <p className="text-sm text-slate-600 leading-relaxed">
                                {pick(service.fullDesc)}
                              </p>

                              <div className="pt-2">
                                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                                  {t('products.scopeIncluded')}
                                </div>
                                <ul className="space-y-2">
                                  {pick(service.scope).map((point, idx) => (
                                    <li
                                      key={idx}
                                      className="flex items-start gap-2.5 text-sm text-slate-700"
                                    >
                                      <CheckCircle2 className="w-4 h-4 text-[#004EA2] shrink-0 mt-0.5" />
                                      <span>{point}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="pt-2">
                                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                                  {t('products.brandsSupported')}
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  {service.brands.map((brand) => (
                                    <span
                                      key={brand}
                                      className="font-sans text-xs px-2.5 py-1 bg-[#F7F9FC] border border-slate-200 text-slate-700 rounded-md"
                                    >
                                      {brand}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>

                            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                              <button
                                type="button"
                                onClick={() => setSelectedItem(service)}
                                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold border border-slate-200 text-[#0B254E] hover:border-[#0B254E] rounded-lg transition-colors cursor-pointer"
                              >
                                <FileText className="w-4 h-4" />
                                <span>{t('products.galleryTitle')}</span>
                              </button>
                              <Link
                                to={`/contact?type=services&item=${encodeURIComponent(
                                  pick(service.name)
                                )}`}
                                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold bg-[#0B254E] text-white hover:bg-[#004EA2] rounded-lg transition-colors"
                              >
                                <span>{t('products.requestServiceFor')}</span>
                                <ArrowUpRight className="w-4 h-4 text-[#F2B441]" />
                              </Link>
                            </div>
                          </div>
                        </article>
                      </Reveal>
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </section>

      {/* DETAIL MODAL (Bottom Sheet on Mobile, Centered Dialog on Tablet/Desktop) */}
      <ProductDetailModal
        item={selectedItem}
        mode={activeTab}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}
