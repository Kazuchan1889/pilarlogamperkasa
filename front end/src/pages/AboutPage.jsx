import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Building2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  companyInfo,
  operationalStrengths,
  workshopFacilities,
  clientSectors,
} from '../data/companyData';

export default function AboutPage() {
  const { t, pick } = useLanguage();
  const [activeSector, setActiveSector] = useState('all');

  const visibleSectors =
    activeSector === 'all'
      ? clientSectors
      : clientSectors.filter((s) => s.id === activeSector);

  return (
    <div>
      {/* PAGE HEADER */}
      <section className="bg-[#091D3D] text-white border-b-4 border-[#E8A317] relative overflow-hidden">
        <div className="absolute inset-0 bg-industrial-grid pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-16">
          <div className="max-w-3xl space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#F2B441]">
              {t('about.eyebrow')}
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              {t('about.title')}
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              {t('about.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* COMPANY OVERVIEW */}
      <section className="bg-white py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2F63]">
                {t('about.overviewTitle')}
              </h2>
              <p className="text-slate-700 leading-relaxed">{t('about.overviewP1')}</p>
              <p className="text-slate-700 leading-relaxed">{t('about.overviewP2')}</p>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border border-slate-200 bg-[#F6F8FA] p-4 rounded-sm">
                  <div className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    Headquarters &amp; Workshop
                  </div>
                  <div className="text-sm font-semibold text-[#0F2F63] mt-1">
                    {companyInfo.city}
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {companyInfo.address}
                  </p>
                </div>
                <div className="border border-slate-200 bg-[#F6F8FA] p-4 rounded-sm">
                  <div className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    Core Focus
                  </div>
                  <div className="text-sm font-semibold text-[#0F2F63] mt-1">
                    Die-Casting · Automation · Thermal Systems
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Overhaul 125–800T, Precision Spare Parts, PLC/Robotics &amp; PLP THERMIQ Furnaces/Heaters.
                  </p>
                </div>
              </div>
            </div>

            {/* Dual Brand Identity Card */}
            <div className="lg:col-span-5 space-y-4">
              <div className="border border-slate-200 rounded-sm overflow-hidden bg-white">
                <div className="bg-[#F6F8FA] px-5 py-3 border-b border-slate-200 flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#0F2F63] uppercase tracking-wider">
                    Corporate &amp; Division Identity
                  </span>
                  <span className="font-mono text-xs text-slate-500">EST. 2001</span>
                </div>
                <div className="p-6 grid grid-cols-2 gap-4 items-center border-b border-slate-200">
                  <div className="border border-slate-200 p-4 rounded-sm flex items-center justify-center bg-white h-28">
                    <img
                      src="/images/brand/logo-plp.png"
                      alt="PT. Pilar Logam Perkasa"
                      className="max-h-16 w-auto object-contain"
                    />
                  </div>
                  <div className="border border-slate-200 p-4 rounded-sm flex items-center justify-center bg-white h-28">
                    <img
                      src="/images/brand/logo-thermiq.png"
                      alt="PLP THERMIQ"
                      className="max-h-16 w-auto object-contain"
                    />
                  </div>
                </div>
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                  <img
                    src="/images/hero/diecasting-hero.jpg"
                    alt="Workshop PT. Pilar Logam Perkasa"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OPERATIONAL STRENGTHS */}
      <section className="bg-[#F6F8FA] py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2F63] mb-8">
            {t('about.pillarsTitle')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {operationalStrengths.map((item) => (
              <div
                key={item.code}
                className="bg-white border border-slate-200 p-6 rounded-sm flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-[#E8A317] tracking-widest">
                    {item.code}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0F2F63] mt-2 leading-snug">
                    {pick(item.title)}
                  </h3>
                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                    {pick(item.description)}
                  </p>
                </div>
                <div className="mt-6 pt-3 border-t border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-[#004EA2]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IN-HOUSE WORKSHOP FACILITIES */}
      <section className="bg-white py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#004EA2]">
              {t('about.workshopEyebrow')}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2F63] mt-2">
              {t('about.workshopTitle')}
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              {t('about.workshopSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workshopFacilities.map((machine) => (
              <div
                key={machine.id}
                className="border border-slate-200 rounded-sm overflow-hidden bg-white flex flex-col"
              >
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden relative">
                  <img
                    src={machine.image}
                    alt={pick(machine.name)}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 font-mono text-xs font-bold bg-[#091D3D]/90 text-[#F2B441] px-2.5 py-1 rounded-[2px]">
                    {machine.number}
                  </span>
                </div>
                <div className="p-5 space-y-2 flex-1">
                  <h3 className="font-display text-lg font-bold text-[#0F2F63]">
                    {pick(machine.name)}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {pick(machine.desc)}
                  </p>
                </div>
              </div>
            ))}

            {/* 6th Grid Card: Direct link to Services */}
            <div className="border border-[#0F2F63] bg-[#0F2F63] text-white rounded-sm p-6 flex flex-col justify-between bg-industrial-grid">
              <div className="space-y-3">
                <div className="font-mono text-xs uppercase tracking-widest text-[#F2B441]">
                  CUSTOM MACHINING &amp; REPAIR
                </div>
                <h3 className="font-display text-2xl font-bold leading-snug">
                  {t('nav.engineeringServices')}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {t('nav.engineeringServicesDesc')}
                </p>
              </div>
              <div className="pt-6">
                <Link
                  to="/products?tab=services"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#E8A317] text-[#091D3D] hover:bg-[#F2B441] transition-colors rounded-sm"
                >
                  <span>{t('home.viewAllCatalog')}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPLETE CLIENT LIST */}
      <section id="clients" className="bg-[#F6F8FA] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#004EA2]">
                {t('about.clientsEyebrow')}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2F63] mt-2">
                {t('about.clientsTitle')}
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                {t('about.clientsSubtitle')}
              </p>
            </div>

            {/* Sector Filter */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveSector('all')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-sm border transition-colors cursor-pointer ${
                  activeSector === 'all'
                    ? 'bg-[#0F2F63] text-white border-[#0F2F63]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-[#0F2F63]'
                }`}
              >
                All (40)
              </button>
              {clientSectors.map((sector) => (
                <button
                  key={sector.id}
                  type="button"
                  onClick={() => setActiveSector(sector.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-sm border transition-colors cursor-pointer ${
                    activeSector === sector.id
                      ? 'bg-[#0F2F63] text-white border-[#0F2F63]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-[#0F2F63]'
                  }`}
                >
                  {pick(sector.name)} ({sector.clients.length})
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleSectors.map((sector) => (
              <div
                key={sector.id}
                className="bg-white border border-slate-200 rounded-sm overflow-hidden"
              >
                <div className="px-5 py-3.5 bg-[#0F2F63] text-white flex items-center justify-between">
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
                      className="px-5 py-2.5 text-sm text-slate-700 flex items-center gap-2.5"
                    >
                      <Building2 className="w-3.5 h-3.5 text-[#004EA2]/70 shrink-0" />
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
