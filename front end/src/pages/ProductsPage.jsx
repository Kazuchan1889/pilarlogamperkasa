import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Package,
  Wrench,
  ArrowUpRight,
  SlidersHorizontal,
  CheckCircle2,
  FileText,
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

export default function ProductsPage() {
  const { t, pick } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialTab =
    searchParams.get('tab') === 'services' ? 'services' : 'goods';
  const initialCat = searchParams.get('cat') || 'all';

  const [activeTab, setActiveTab] = useState(initialTab);
  const [activeCat, setActiveCat] = useState(initialCat);
  const [selectedItem, setSelectedItem] = useState(null);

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

  const filteredProducts =
    activeCat === 'all'
      ? finishedProducts
      : finishedProducts.filter((p) => p.category === activeCat);

  const filteredServices =
    activeCat === 'all'
      ? engineeringServices
      : engineeringServices.filter((s) => s.category === activeCat);

  const showTxlTechSection =
    activeTab === 'goods' && (activeCat === 'all' || activeCat === 'furnace');
  const showTcTechSection =
    activeTab === 'goods' && activeCat === 'sensors';

  return (
    <div>
      {/* PAGE HEADER */}
      <section className="bg-[#091D3D] text-white border-b-4 border-[#E8A317] relative overflow-hidden">
        <div className="absolute inset-0 bg-industrial-grid pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-16">
          <div className="max-w-3xl space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#F2B441]">
              {t('products.eyebrow')}
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              {t('products.title')}
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              {t('products.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* PRIMARY 2-BRANCH SWITCHER: FINISHED PRODUCTS VS ENGINEERING SERVICES */}
      <section className="bg-white border-b border-slate-200 sticky top-[74px] md:top-[110px] z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 max-w-2xl">
            <button
              type="button"
              onClick={() => handleTabChange('goods')}
              className={`flex items-center justify-center sm:justify-start gap-2 sm:gap-2.5 py-3.5 sm:py-4 px-2.5 sm:px-6 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer text-center sm:text-left ${
                activeTab === 'goods'
                  ? 'border-[#E8A317] text-[#0F2F63] bg-[#FEF6E4]/40'
                  : 'border-transparent text-slate-500 hover:text-[#0F2F63] hover:bg-slate-50'
              }`}
            >
              <Package
                className={`w-4 h-4 shrink-0 ${
                  activeTab === 'goods' ? 'text-[#E8A317]' : 'text-slate-400'
                }`}
              />
              <span>{t('products.tabGoods')}</span>
              <span className="hidden sm:inline font-mono text-[11px] px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded-[2px]">
                {finishedProducts.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleTabChange('services')}
              className={`flex items-center justify-center sm:justify-start gap-2 sm:gap-2.5 py-3.5 sm:py-4 px-2.5 sm:px-6 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer text-center sm:text-left ${
                activeTab === 'services'
                  ? 'border-[#004EA2] text-[#0F2F63] bg-[#EBF1F7]/50'
                  : 'border-transparent text-slate-500 hover:text-[#0F2F63] hover:bg-slate-50'
              }`}
            >
              <Wrench
                className={`w-4 h-4 shrink-0 ${
                  activeTab === 'services' ? 'text-[#004EA2]' : 'text-slate-400'
                }`}
              />
              <span>{t('products.tabServices')}</span>
              <span className="hidden sm:inline font-mono text-[11px] px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded-[2px]">
                {engineeringServices.length}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* SUB-CATEGORY FILTER BAR */}
      <section className="bg-[#F6F8FA] border-b border-slate-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-slate-400 mr-1 hidden sm:block" />
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCatChange(cat.id)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm border transition-colors cursor-pointer ${
                activeCat === cat.id
                  ? 'bg-[#0F2F63] text-white border-[#0F2F63]'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#0F2F63]'
              }`}
            >
              {pick(cat.label)}
            </button>
          ))}
        </div>
      </section>

      {/* MAIN CATALOG CONTENT */}
      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          {/* BRANCH A: FINISHED PRODUCTS (BARANG JADI) */}
          {activeTab === 'goods' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="border border-slate-200 rounded-sm bg-white hover:border-[#0F2F63] transition-colors flex flex-col overflow-hidden group"
                  >
                    <div
                      onClick={() => setSelectedItem(product)}
                      className="aspect-[16/10] bg-[#F6F8FA] border-b border-slate-200 p-5 flex items-center justify-center overflow-hidden cursor-pointer relative"
                    >
                      <img
                        src={product.image}
                        alt={pick(product.name)}
                        className={`w-full h-full ${
                          product.category === 'spareparts'
                            ? 'object-cover rounded-[2px]'
                            : 'object-contain'
                        } group-hover:scale-[1.03] transition-transform duration-300`}
                      />
                      <span className="absolute top-3 left-3 font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-white/95 border border-slate-200 text-[#0F2F63] rounded-[2px]">
                        {product.brand}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-slate-500 font-medium">
                            {product.code}
                          </span>
                          <span className="font-mono text-[11px] font-semibold text-[#925E07] bg-[#FEF6E4] px-2 py-0.5 rounded-[2px]">
                            {product.highlightMetric}
                          </span>
                        </div>
                        <h3 className="font-display text-xl font-bold text-[#0F2F63] leading-snug">
                          {pick(product.name)}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {pick(product.shortDesc)}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setSelectedItem(product)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold border border-slate-300 text-[#0F2F63] hover:border-[#0F2F63] hover:bg-slate-50 rounded-sm transition-colors cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>{t('products.viewSpec')}</span>
                        </button>
                        <Link
                          to={`/contact?type=goods&item=${encodeURIComponent(
                            pick(product.name)
                          )}`}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[#0F2F63] text-white hover:bg-[#004EA2] rounded-sm transition-colors"
                        >
                          <span>{t('products.inquireNow')}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#F2B441]" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* DEEP ENGINEERING HIGHLIGHT: TXL FURNACE COMPARISON & INSULATION */}
              {showTxlTechSection && (
                <div className="border border-slate-200 rounded-sm overflow-hidden bg-[#F6F8FA]">
                  <div className="bg-[#0F2F63] text-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="font-mono text-xs uppercase tracking-widest text-[#F2B441]">
                        PLP THERMIQ · ENGINEERING BRIEF
                      </div>
                      <h2 className="font-display text-2xl font-bold mt-1">
                        Aluminum Holding Furnace — TXL Series
                      </h2>
                    </div>
                    <div className="bg-white px-3 py-1.5 rounded-sm self-start sm:self-auto">
                      <img
                        src="/images/brand/logo-thermiq.png"
                        alt="PLP THERMIQ"
                        className="h-8 w-auto object-contain"
                      />
                    </div>
                  </div>

                  <div className="p-6 lg:p-8 space-y-10">
                    {/* Model Matrix */}
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#0F2F63] mb-3">
                        {t('products.modelsTableTitle')}
                      </h3>
                      <div className="overflow-x-auto bg-white border border-slate-200 rounded-sm">
                        <table className="w-full min-w-[520px] text-sm text-left">
                          <thead className="bg-[#143B73] text-white text-xs uppercase tracking-wider">
                            <tr>
                              <th className="py-3 px-4">Model</th>
                              <th className="py-3 px-4">Capacity (kg)</th>
                              <th className="py-3 px-4">Unit Power (kW)</th>
                              <th className="py-3 px-4">Heater Power (kW)</th>
                              <th className="py-3 px-4">No. of Heaters</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200 font-mono text-xs sm:text-sm">
                            {txlFurnaceModels.map((row, idx) => (
                              <tr
                                key={row.model}
                                className={
                                  idx % 2 === 0 ? 'bg-[#FEF6E4]/60' : 'bg-white'
                                }
                              >
                                <td className="py-3 px-4 font-bold text-[#0F2F63]">
                                  {row.model}
                                </td>
                                <td className="py-3 px-4">{row.capacity}</td>
                                <td className="py-3 px-4">{row.unitPower}</td>
                                <td className="py-3 px-4">{row.heaterPower}</td>
                                <td className="py-3 px-4">{row.heaters}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Radiant vs Immersion Diagram & Table */}
                    <div className="space-y-4">
                      <h3 className="font-display text-lg font-bold text-[#0F2F63]">
                        {t('products.comparisonTitle')}
                      </h3>
                      <div className="bg-white border border-slate-200 p-4 rounded-sm flex justify-center">
                        <img
                          src="/images/products/txl-comparison.png"
                          alt="Radiant Top Heater vs Horizontal Immersion Heater"
                          className="max-h-56 w-auto object-contain"
                        />
                      </div>
                      <div className="overflow-x-auto bg-white border border-slate-200 rounded-sm">
                        <table className="w-full text-xs sm:text-sm text-left">
                          <thead className="bg-[#143B73] text-white text-xs uppercase tracking-wider">
                            <tr>
                              <th className="py-3 px-4">Factor</th>
                              <th className="py-3 px-4">Radiant Top</th>
                              <th className="py-3 px-4 bg-[#0F2F63]">
                                Horizontal Immersion
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200">
                            {furnaceComparison.map((row, idx) => (
                              <tr
                                key={idx}
                                className={
                                  idx % 2 === 0 ? 'bg-white' : 'bg-[#F6F8FA]'
                                }
                              >
                                <td className="py-3 px-4 font-semibold text-slate-800">
                                  {pick(row.factor)}
                                </td>
                                <td className="py-3 px-4 text-slate-600">
                                  {pick(row.radiant)}
                                </td>
                                <td className="py-3 px-4 font-medium text-[#0F2F63] bg-[#FEF6E4]/50">
                                  {pick(row.immersion)}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Insulation Schematic */}
                    <div className="space-y-4">
                      <h3 className="font-display text-lg font-bold text-[#0F2F63]">
                        {t('products.energyTitle')}
                      </h3>
                      <div className="bg-white border border-slate-200 p-4 sm:p-6 rounded-sm flex justify-center">
                        <img
                          src="/images/products/txl-insulation.png"
                          alt="Insulation and Non-Wetting Board Construction"
                          className="max-h-72 w-auto object-contain"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* THERMOCOUPLE ALLOY REFERENCE SECTION */}
              {showTcTechSection && (
                <div className="border border-slate-200 rounded-sm overflow-hidden bg-[#F6F8FA] p-6 lg:p-8 space-y-6">
                  <h2 className="font-display text-2xl font-bold text-[#0F2F63]">
                    {t('products.thermocoupleTableTitle')}
                  </h2>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-6 bg-white border border-slate-200 p-4 rounded-sm">
                      <img
                        src="/images/products/tc-chart.png"
                        alt="Thermocouple Characteristics by Alloy Classification"
                        className="w-full h-auto object-contain"
                      />
                    </div>
                    <div className="lg:col-span-6 overflow-x-auto bg-white border border-slate-200 rounded-sm">
                      <table className="w-full text-xs sm:text-sm text-left">
                        <thead className="bg-[#0F2F63] text-white text-xs uppercase tracking-wider">
                          <tr>
                            <th className="py-2.5 px-3">Type</th>
                            <th className="py-2.5 px-3">Material</th>
                            <th className="py-2.5 px-3">Range</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {thermocoupleAlloys.map((row, idx) => (
                            <tr
                              key={row.type}
                              className={
                                idx % 2 === 0 ? 'bg-white' : 'bg-[#FEF6E4]/40'
                              }
                            >
                              <td className="py-2 px-3 font-mono font-bold text-[#0F2F63]">
                                {row.type}
                              </td>
                              <td className="py-2 px-3 text-slate-700">
                                {row.material}
                              </td>
                              <td className="py-2 px-3 font-mono text-slate-800 whitespace-nowrap">
                                {row.range}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* BRANCH B: ENGINEERING SERVICES (JASA TEKNIK) */}
          {activeTab === 'services' && (
            <div className="space-y-8">
              {filteredServices.map((service) => (
                <article
                  key={service.id}
                  className="border border-slate-200 rounded-sm overflow-hidden bg-white grid grid-cols-1 lg:grid-cols-12"
                >
                  <div className="lg:col-span-5 bg-slate-100 relative overflow-hidden aspect-[16/10] lg:aspect-auto lg:min-h-[300px]">
                    <img
                      src={service.image}
                      alt={pick(service.name)}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-4 left-4 font-mono text-xs font-bold bg-[#091D3D]/90 text-[#F2B441] px-2.5 py-1 rounded-[2px]">
                      {service.code} · {service.highlightMetric}
                    </span>
                  </div>

                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#004EA2]">
                        {service.brand}
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2F63] leading-tight">
                        {pick(service.name)}
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {pick(service.fullDesc)}
                      </p>

                      {/* Scope list */}
                      <div className="pt-2">
                        <div className="font-mono text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2.5">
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

                      {/* Supported Brands */}
                      <div className="pt-2">
                        <div className="font-mono text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2">
                          {t('products.brandsSupported')}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {service.brands.map((brand) => (
                            <span
                              key={brand}
                              className="font-mono text-xs px-2.5 py-1 bg-[#F6F8FA] border border-slate-200 text-slate-700 rounded-[2px]"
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
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold border border-slate-300 text-[#0F2F63] hover:border-[#0F2F63] rounded-sm transition-colors cursor-pointer"
                      >
                        <FileText className="w-4 h-4" />
                        <span>{t('products.galleryTitle')}</span>
                      </button>
                      <Link
                        to={`/contact?type=services&item=${encodeURIComponent(
                          pick(service.name)
                        )}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold bg-[#0F2F63] text-white hover:bg-[#004EA2] rounded-sm transition-colors"
                      >
                        <span>{t('products.requestServiceFor')}</span>
                        <ArrowUpRight className="w-4 h-4 text-[#F2B441]" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* DETAIL MODAL */}
      <ProductDetailModal
        item={selectedItem}
        mode={activeTab}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}
