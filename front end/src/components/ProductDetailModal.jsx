import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  txlFurnaceModels,
  furnaceComparison,
  thermocoupleAlloys,
} from '../data/catalogData';
import { EASE_EDITORIAL } from './MotionPrimitives';

export default function ProductDetailModal({ item, mode = 'goods', onClose }) {
  const { t, pick } = useLanguage();
  const [activeImage, setActiveImage] = useState(item?.image || '');

  useEffect(() => {
    setActiveImage(item?.image || '');
  }, [item]);

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const images = item
    ? mode === 'services'
      ? item.gallery || [item.image]
      : [item.image, item.secondaryImage].filter(Boolean)
    : [];

  const itemName = item ? pick(item.name) : '';
  const rfqUrl = `/contact?type=${mode === 'services' ? 'services' : 'goods'}&item=${encodeURIComponent(
    itemName
  )}`;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071936]/70 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={itemName}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-[#0B254E] text-white px-5 sm:px-6 py-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs px-2.5 py-0.5 bg-[#E59A1A] text-[#071936] font-bold rounded-md shrink-0">
                  {item.code}
                </span>
                <h2 className="font-display text-base sm:text-xl font-bold truncate">
                  {itemName}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer shrink-0"
                aria-label={t('products.close')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-7 space-y-6">
              {/* Top Row */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-6 space-y-3">
                  <div className="aspect-[4/3] bg-[#F7F9FC] border border-slate-200 rounded-xl overflow-hidden flex items-center justify-center p-3">
                    <img
                      src={activeImage}
                      alt={itemName}
                      className="max-h-full max-w-full object-contain rounded-md"
                    />
                  </div>
                  {images.length > 1 && (
                    <div className="flex gap-2">
                      {images.map((src, i) => (
                        <button
                          key={src + i}
                          type="button"
                          onClick={() => setActiveImage(src)}
                          className={`w-20 h-16 border rounded-lg overflow-hidden bg-[#F7F9FC] p-1 cursor-pointer transition-all ${
                            activeImage === src
                              ? 'border-[#0B254E] ring-2 ring-[#0B254E]/20'
                              : 'border-slate-200 hover:border-slate-400'
                          }`}
                        >
                          <img
                            src={src}
                            alt=""
                            className="w-full h-full object-contain"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="md:col-span-6 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold px-3 py-1 bg-[#EDF2F7] text-[#0B254E] rounded-full">
                        {item.brand}
                      </span>
                      <span className="font-mono text-xs px-3 py-1 bg-[#FEF6E4] text-[#925E07] rounded-full">
                        {item.highlightMetric}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {pick(item.fullDesc)}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <Link
                      to={rfqUrl}
                      onClick={onClose}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold bg-[#0B254E] text-white hover:bg-[#004EA2] transition-colors rounded-xl"
                    >
                      <span>
                        {mode === 'services'
                          ? t('products.requestServiceFor')
                          : t('products.requestQuoteFor')}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#F2B441]" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Technical Specs */}
              {mode === 'goods' && item.specs && (
                <div>
                  <h3 className="font-display text-base font-bold text-[#0B254E] mb-3">
                    {t('products.specs')}
                  </h3>
                  <div className="border border-slate-200 rounded-xl overflow-hidden">
                    <table className="w-full text-sm text-left">
                      <tbody className="divide-y divide-slate-200">
                        {item.specs.map((row, idx) => (
                          <tr
                            key={idx}
                            className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FC]'}
                          >
                            <th className="py-3 px-4 font-semibold text-slate-700 w-2/5 border-r border-slate-200">
                              {pick(row.label)}
                            </th>
                            <td className="py-3 px-4 text-slate-800 font-mono text-xs sm:text-sm">
                              {row.value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Extra TXL Tables */}
              {item.isTxlFurnace && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#0B254E] mb-3">
                      {t('products.modelsTableTitle')}
                    </h3>
                    <div className="overflow-x-auto border border-slate-200 rounded-xl">
                      <table className="w-full min-w-[500px] text-sm text-left">
                        <thead className="bg-[#0B254E] text-white text-xs">
                          <tr>
                            <th className="py-3 px-4">Model</th>
                            <th className="py-3 px-4">Capacity (kg)</th>
                            <th className="py-3 px-4">Unit Power (kW)</th>
                            <th className="py-3 px-4">Heater Power (kW)</th>
                            <th className="py-3 px-4">Heaters</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 font-mono text-xs sm:text-sm">
                          {txlFurnaceModels.map((m, idx) => (
                            <tr
                              key={m.model}
                              className={idx % 2 === 0 ? 'bg-[#FEF6E4]/45' : 'bg-white'}
                            >
                              <td className="py-2.5 px-4 font-bold text-[#0B254E]">
                                {m.model}
                              </td>
                              <td className="py-2.5 px-4">{m.capacity}</td>
                              <td className="py-2.5 px-4">{m.unitPower}</td>
                              <td className="py-2.5 px-4">{m.heaterPower}</td>
                              <td className="py-2.5 px-4">{m.heaters}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-base font-bold text-[#0B254E] mb-3">
                      {t('products.comparisonTitle')}
                    </h3>
                    <div className="overflow-x-auto border border-slate-200 rounded-xl">
                      <table className="w-full min-w-[500px] text-xs sm:text-sm text-left">
                        <thead className="bg-[#0B254E] text-white text-xs">
                          <tr>
                            <th className="py-2.5 px-4">Factor</th>
                            <th className="py-2.5 px-4">Radiant Top</th>
                            <th className="py-2.5 px-4 bg-[#143B73]">
                              Horizontal Immersion
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {furnaceComparison.map((row, idx) => (
                            <tr key={idx}>
                              <td className="py-2.5 px-4 font-semibold text-slate-800">
                                {pick(row.factor)}
                              </td>
                              <td className="py-2.5 px-4 text-slate-600">
                                {pick(row.radiant)}
                              </td>
                              <td className="py-2.5 px-4 font-medium text-[#0B254E] bg-[#FEF6E4]/45">
                                {pick(row.immersion)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* Thermocouple Table */}
              {item.hasThermocoupleTable && (
                <div>
                  <h3 className="font-display text-base font-bold text-[#0B254E] mb-3">
                    {t('products.thermocoupleTableTitle')}
                  </h3>
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-xs sm:text-sm text-left">
                      <thead className="bg-[#0B254E] text-white text-xs">
                        <tr>
                          <th className="py-2.5 px-3">Type</th>
                          <th className="py-2.5 px-3">Class</th>
                          <th className="py-2.5 px-3">Material</th>
                          <th className="py-2.5 px-3">Temperature Range</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {thermocoupleAlloys.map((row, idx) => (
                          <tr
                            key={row.type}
                            className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F9FC]'}
                          >
                            <td className="py-2 px-3 font-mono font-bold text-[#0B254E]">
                              {row.type}
                            </td>
                            <td className="py-2 px-3 text-slate-600">{row.group}</td>
                            <td className="py-2 px-3 text-slate-700">{row.material}</td>
                            <td className="py-2 px-3 font-mono text-slate-800">
                              {row.range}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Services Details */}
              {mode === 'services' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  <div className="md:col-span-8">
                    <h3 className="font-display text-base font-bold text-[#0B254E] mb-3">
                      {t('products.scopeIncluded')}
                    </h3>
                    <ul className="space-y-2.5">
                      {pick(item.scope).map((point, idx) => (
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
                  <div className="md:col-span-4">
                    <h3 className="font-display text-base font-bold text-[#0B254E] mb-3">
                      {t('products.brandsSupported')}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {item.brands?.map((b) => (
                        <span
                          key={b}
                          className="font-mono text-xs px-2.5 py-1 bg-[#F7F9FC] border border-slate-200 text-slate-700 rounded-md"
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
