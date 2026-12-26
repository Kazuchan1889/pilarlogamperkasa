import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Building2,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  companyInfo,
  operationalStrengths,
  workshopFacilities,
  clientSectors,
} from '../data/companyData';
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
  EASE_EDITORIAL,
} from '../components/MotionPrimitives';

export default function AboutPage() {
  const { lang, t, pick } = useLanguage();
  const [activeSector, setActiveSector] = useState('all');
  const [workshopIdx, setWorkshopIdx] = useState(0);

  const activeMachine = workshopFacilities[workshopIdx];

  const visibleSectors =
    activeSector === 'all'
      ? clientSectors
      : clientSectors.filter((s) => s.id === activeSector);

  return (
    <div>
      {/* EDITORIAL PAGE HEADER */}
      <section className="relative bg-[#071936] text-white overflow-hidden">
        <div className="absolute inset-0 bg-subtle-grid pointer-events-none" />
        <div className="absolute -right-24 top-0 w-96 h-96 bg-[#004EA2]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-22">
          <Reveal className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F2B441]">
              <span className="w-8 h-[2px] bg-[#E59A1A]" />
              <span>{t('about.eyebrow')}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              {t('about.title')}
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              {t('about.subtitle')}
            </p>
          </Reveal>
        </div>
      </section>

      {/* COMPANY STORY & BRAND IDENTITY */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-5">
              <h2 className="font-display text-3xl font-bold text-[#0B254E] tracking-tight">
                {t('about.overviewTitle')}
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                {t('about.overviewP1')}
              </p>
              <p className="text-slate-600 leading-relaxed text-base">
                {t('about.overviewP2')}
              </p>

              <div className="pt-4 flex items-start gap-3 p-4 rounded-xl bg-[#F7F9FC] border border-slate-200/80">
                <MapPin className="w-5 h-5 text-[#004EA2] shrink-0 mt-0.5" />
                <div className="text-sm">
                  <div className="font-semibold text-[#0B254E]">
                    {lang === 'id' ? 'Kantor & Workshop Utama' : 'Main Office & Workshop'}
                  </div>
                  <p className="text-slate-600 mt-0.5 leading-relaxed">
                    {companyInfo.address}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200/80 aspect-[16/11] bg-slate-100">
                  <img
                    src="/images/hero/diecasting-hero.jpg"
                    alt="PT. Pilar Logam Perkasa Die-Casting Engineering"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating Dual Brand Identity Card */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-6 sm:right-6 bg-white/95 backdrop-blur-md border border-slate-200 rounded-xl p-4 shadow-xl flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src="/images/brand/logo-plp.png"
                      alt="PLP"
                      className="h-9 w-auto object-contain"
                    />
                    <div className="h-8 w-px bg-slate-200" />
                    <img
                      src="/images/brand/logo-thermiq.png"
                      alt="PLP THERMIQ"
                      className="h-9 w-auto object-contain"
                    />
                  </div>
                  <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-[#FEF6E4] text-[#925E07]">
                    EST. 2001
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OPERATIONAL STRENGTHS */}
      <section className="bg-[#F7F9FC] py-20 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl font-bold text-[#0B254E] tracking-tight">
              {t('about.pillarsTitle')}
            </h2>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {operationalStrengths.map((item) => (
              <StaggerItem
                key={item.code}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs hover:shadow-md hover:border-[#004EA2]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#FEF6E4] font-mono text-xs font-bold text-[#925E07]">
                    {item.code}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0B254E] mt-4 leading-snug">
                    {pick(item.title)}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                    {pick(item.description)}
                  </p>
                </div>
                <div className="mt-6 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs font-medium text-[#004EA2]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>PLP Standard</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* INTERACTIVE WORKSHOP MACHINERY CAROUSEL */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B254E] tracking-tight">
                {t('about.workshopTitle')}
              </h2>
              <p className="text-slate-600 mt-2 leading-relaxed">
                {t('about.workshopSubtitle')}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setWorkshopIdx(
                    (i) => (i - 1 + workshopFacilities.length) % workshopFacilities.length
                  )
                }
                className="w-10 h-10 rounded-full border border-slate-200 hover:bg-[#0B254E] hover:text-white hover:border-[#0B254E] flex items-center justify-center text-slate-700 transition-colors cursor-pointer"
                aria-label="Previous machine"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setWorkshopIdx((i) => (i + 1) % workshopFacilities.length)
                }
                className="w-10 h-10 rounded-full border border-slate-200 hover:bg-[#0B254E] hover:text-white hover:border-[#0B254E] flex items-center justify-center text-slate-700 transition-colors cursor-pointer"
                aria-label="Next machine"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </Reveal>

          {/* Main Interactive Stage */}
          <div className="rounded-2xl border border-slate-200/90 bg-[#F7F9FC] overflow-hidden shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] bg-slate-900 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeMachine.id}
                    src={activeMachine.image}
                    alt={pick(activeMachine.name)}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#071936]/85 backdrop-blur-xs text-[#F2B441] text-xs font-semibold">
                  {pick(activeMachine.name)}
                </div>
              </div>

              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between bg-white">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMachine.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                    className="space-y-4"
                  >
                    <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-[#EDF2F7] text-[#004EA2]">
                      {lang === 'id' ? 'Fasilitas In-House' : 'In-House Facility'}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B254E]">
                      {pick(activeMachine.name)}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {pick(activeMachine.desc)}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="pt-8 mt-6 border-t border-slate-100">
                  <Link
                    to="/products?tab=services&cat=machining"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#004EA2] hover:text-[#0B254E]"
                  >
                    <span>
                      {lang === 'id'
                        ? 'Konsultasi jasa machining & repair platen'
                        : 'Consult on custom machining & platen repair'}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Thumbnail Selector Rail */}
            <div className="p-4 bg-[#F7F9FC] border-t border-slate-200/80 grid grid-cols-2 sm:grid-cols-5 gap-3">
              {workshopFacilities.map((m, idx) => {
                const active = idx === workshopIdx;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setWorkshopIdx(idx)}
                    className={`group text-left rounded-xl p-2 transition-all cursor-pointer border ${
                      active
                        ? 'bg-white border-[#0B254E] shadow-xs'
                        : 'bg-white/60 border-transparent hover:bg-white hover:border-slate-200'
                    }`}
                  >
                    <div className="aspect-[16/10] rounded-lg overflow-hidden bg-slate-200 mb-2">
                      <img
                        src={m.image}
                        alt={pick(m.name)}
                        className={`w-full h-full object-cover transition-transform duration-300 ${
                          active ? 'scale-105' : 'opacity-80 group-hover:opacity-100'
                        }`}
                      />
                    </div>
                    <div
                      className={`text-xs font-semibold truncate ${
                        active ? 'text-[#0B254E]' : 'text-slate-600'
                      }`}
                    >
                      {pick(m.name)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* COMPLETE 40-CLIENT DIRECTORY */}
      <section id="clients" className="bg-[#F7F9FC] py-20 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold text-[#0B254E] tracking-tight">
                {t('about.clientsTitle')}
              </h2>
              <p className="text-slate-600 mt-2">{t('about.clientsSubtitle')}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveSector('all')}
                className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all cursor-pointer ${
                  activeSector === 'all'
                    ? 'bg-[#0B254E] text-white border-[#0B254E]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-[#0B254E]'
                }`}
              >
                All (40)
              </button>
              {clientSectors.map((sector) => (
                <button
                  key={sector.id}
                  type="button"
                  onClick={() => setActiveSector(sector.id)}
                  className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all cursor-pointer ${
                    activeSector === sector.id
                      ? 'bg-[#0B254E] text-white border-[#0B254E]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-[#0B254E]'
                  }`}
                >
                  {pick(sector.name)} ({sector.clients.length})
                </button>
              ))}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleSectors.map((sector) => (
              <Reveal
                key={sector.id}
                className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs"
              >
                <div className="px-6 py-4 bg-[#0B254E] text-white flex items-center justify-between">
                  <h3 className="font-display text-base font-bold">
                    {pick(sector.name)}
                  </h3>
                  <span className="font-mono text-xs text-[#F2B441]">
                    {sector.clients.length} Companies
                  </span>
                </div>
                <ul className="divide-y divide-slate-100">
                  {sector.clients.map((name) => (
                    <li
                      key={name}
                      className="px-6 py-3 text-sm text-slate-700 flex items-center gap-3 hover:bg-[#F7F9FC] transition-colors"
                    >
                      <Building2 className="w-4 h-4 text-[#004EA2]/70 shrink-0" />
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
