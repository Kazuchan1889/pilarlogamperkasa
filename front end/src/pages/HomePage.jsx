import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Check,
  Wrench,
  Flame,
  LayoutGrid,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { finishedProducts, engineeringServices } from '../data/catalogData';
import {
  Reveal,
  AnimatedCounter,
  EASE_EDITORIAL,
} from '../components/MotionPrimitives';
import ClientMarquee from '../components/ClientMarquee';

const HERO_SLIDES = [
  {
    id: 'overhaul',
    bg: '/images/hero/diecasting-hero.jpg',
    tabLabel: { id: 'Overhaul & Automation', en: 'Overhaul & Automation' },
    title: {
      id: 'Overhaul Mesin Die-Casting & Automation Industri',
      en: 'Die-Casting Engineering & Industrial Automation',
    },
    desc: {
      id: 'Pengerjaan overhaul mesin die-casting HPDC & LPDC 125–800 ton berbagai merek, retrofit control panel PLC/DCS, hingga service robot dan servo.',
      en: 'Comprehensive 125–800 ton HPDC & LPDC overhaul across major brands, PLC/DCS panel retrofits, and industrial robot integration.',
    },
    primaryCta: {
      label: { id: 'Lihat Jasa Teknik', en: 'Explore Engineering Services' },
      to: '/products?tab=services',
    },
    metricTag: '125T – 800T · HPDC & LPDC',
  },
  {
    id: 'thermiq',
    bg: '/images/services/overhaul-lpdc.jpg',
    overlayCard: {
      img: '/images/products/txl-furnace.png',
      logo: '/images/brand/logo-thermiq.png',
      spec: 'TXL-700VIH – TXL-2000VIH · ~60°C Outer Body',
    },
    tabLabel: { id: 'PLP THERMIQ Furnace', en: 'PLP THERMIQ Furnaces' },
    title: {
      id: 'Aluminum Holding Furnace & Industrial Heating Solutions',
      en: 'Energy-Saving Furnaces & Industrial Heating Solutions',
    },
    desc: {
      id: 'Holding Furnace seri TXL berteknologi Horizontal Immersion Heater, 7 jenis Industrial Heater hingga 1600°C, serta Thermocouple & RTD hingga 2320°C.',
      en: 'Horizontal Immersion Heating in our TXL Aluminum Holding Furnaces, 7 Industrial Heater lines up to 1600°C, and Thermocouple & RTD sensors up to 2320°C.',
    },
    primaryCta: {
      label: { id: 'Lihat Produk THERMIQ', en: 'Explore THERMIQ Products' },
      to: '/products?tab=goods&cat=furnace',
    },
    metricTag: '700 – 2,000 kg · Direct Heating',
  },
  {
    id: 'machining',
    bg: '/images/workshop/lineboring.jpg',
    tabLabel: { id: 'Workshop & Spare Part', en: 'Workshop & Spare Parts' },
    title: {
      id: 'Workshop In-House & Pembuatan Spare Part Presisi',
      en: 'In-House Heavy Machining & Precision Spare Parts',
    },
    desc: {
      id: 'Didukung mesin bubut besar, milling, planer, grinding, dan line boring sendiri untuk membuat Additional Platen, Tie Bar, Gear, dan Bushing.',
      en: 'Backed by dedicated lathe, milling, planer, grinding, and line-boring machinery for Additional Platens, Tie Bars, Gears, and Toggle Bushings.',
    },
    primaryCta: {
      label: { id: 'Lihat Spare Part & Workshop', en: 'View Spare Parts & Workshop' },
      to: '/products?tab=goods&cat=spareparts',
    },
    metricTag: '5 Mesin Workshop In-House',
  },
];

export default function HomePage() {
  const { lang, t, pick } = useLanguage();
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [activeDivision, setActiveDivision] = useState('thermiq');
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const carouselRef = useRef(null);
  const touchStartX = useRef(null);

  useEffect(() => {
    if (heroPaused) return;
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [heroPaused]);

  const currentSlide = HERO_SLIDES[heroIdx];

  const handleHeroTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleHeroTouchEnd = (e) => {
    if (touchStartX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 45) {
      if (dx < 0) {
        setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
      } else {
        setHeroIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
      }
    }
    touchStartX.current = null;
  };

  // Exactly 4 flagship items + 5th "See More" card redirecting to /products
  const featuredShowcase = [
    { ...finishedProducts[0], mode: 'goods' }, // 1. TXL Furnace
    { ...engineeringServices[0], mode: 'services' }, // 2. Overhaul Die-Casting
    { ...finishedProducts[4], mode: 'goods' }, // 3. SiC Heaters
    { ...finishedProducts[11], mode: 'goods' }, // 4. Additional Platen
  ];
  const totalFeaturedSlides = featuredShowcase.length + 1; // +1 See More card

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild;
    if (!firstCard) return;
    const cardWidth = firstCard.getBoundingClientRect().width + 16; // card + gap
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    if (el.scrollLeft >= maxScroll - 12) {
      setFeaturedIdx(totalFeaturedSlides - 1);
      return;
    }
    const idx = Math.round(el.scrollLeft / cardWidth);
    setFeaturedIdx(Math.max(0, Math.min(totalFeaturedSlides - 1, idx)));
  };

  const scrollToFeaturedIdx = (targetIdx) => {
    const el = carouselRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(totalFeaturedSlides - 1, targetIdx));
    const child = el.children[clamped];
    if (child) {
      el.scrollTo({ left: child.offsetLeft - el.offsetLeft, behavior: 'smooth' });
      setFeaturedIdx(clamped);
    }
  };

  return (
    <div>
      {/* 1. FULL-BLEED CINEMATIC HERO CAROUSEL */}
      <section
        className="group/hero relative h-[590px] sm:h-[640px] lg:h-auto lg:min-h-[88vh] flex items-center bg-[#071936] text-white overflow-hidden"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        onTouchStart={handleHeroTouchStart}
        onTouchEnd={handleHeroTouchEnd}
      >
        {/* Background Crossfade + Subtle Slow Zoom */}
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
            className="absolute inset-0"
          >
            <img
              src={currentSlide.bg}
              alt={pick(currentSlide.title)}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#071936]/92 via-[#0B254E]/78 to-[#071936]/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071936]/85 via-transparent to-[#071936]/40" />
          </motion.div>
        </AnimatePresence>

        {/* Desktop Floating Edge Arrows (lg+ only; mobile & iPad use centered < dots > bar!) */}
        <button
          type="button"
          onClick={() =>
            setHeroIdx(
              (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
            )
          }
          className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#071936]/45 hover:bg-[#071936]/75 border border-white/15 backdrop-blur-sm items-center justify-center text-white/85 hover:text-white opacity-0 group-hover/hero:opacity-100 transition-all duration-300 cursor-pointer"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() =>
            setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length)
          }
          className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#071936]/45 hover:bg-[#071936]/75 border border-white/15 backdrop-blur-sm items-center justify-center text-white/85 hover:text-white opacity-0 group-hover/hero:opacity-100 transition-all duration-300 cursor-pointer"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Hero Main Content */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-24 pb-24 sm:pt-32 sm:pb-24 lg:pt-36 flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center w-full">
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                  className="space-y-4 sm:space-y-6"
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-xs text-[11px] sm:text-xs font-medium text-[#F2B441]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F2B441]" />
                    <span className="font-sans tracking-wide">
                      {currentSlide.metricTag}
                    </span>
                  </div>

                  <h1 className="font-display text-[28px] sm:text-4xl md:text-5xl lg:text-[56px] font-extrabold leading-[1.14] lg:leading-[1.08] tracking-tight text-white">
                    {pick(currentSlide.title)}
                  </h1>

                  <p className="text-sm sm:text-base lg:text-lg text-slate-200/90 leading-relaxed max-w-xl">
                    {pick(currentSlide.desc)}
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3.5 pt-2">
                    <Link
                      to={currentSlide.primaryCta.to}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#E59A1A] text-[#071936] hover:bg-[#F2B441] rounded-xl sm:rounded-lg transition-colors shadow-lg shadow-black/20"
                    >
                      <span>{pick(currentSlide.primaryCta.label)}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to="/contact"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-xs rounded-xl sm:rounded-lg transition-colors"
                    >
                      <span>{t('hero.ctaSecondary')}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#F2B441]" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Desktop Contextual TXL Visual Card on Slide 2 */}
            <div className="hidden lg:flex lg:col-span-5 justify-end">
              <AnimatePresence mode="wait">
                {currentSlide.overlayCard && (
                  <motion.div
                    key="txl-spotlight"
                    initial={{ opacity: 0, y: 18, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                    className="w-full max-w-md bg-white/95 backdrop-blur-md text-slate-900 rounded-2xl p-5 shadow-2xl border border-white/40"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <img
                        src={currentSlide.overlayCard.logo}
                        alt="PLP THERMIQ"
                        className="h-8 w-auto object-contain"
                      />
                      <span className="font-sans text-[11px] font-semibold px-2.5 py-1 rounded-md bg-[#FEF6E4] text-[#925E07]">
                        TXL Series
                      </span>
                    </div>
                    <div className="bg-[#EDF2F7] rounded-xl p-4 flex items-center justify-center">
                      <img
                        src={currentSlide.overlayCard.img}
                        alt="Aluminum Holding Furnace TXL"
                        className="max-h-44 w-auto object-contain"
                      />
                    </div>
                    <div className="mt-3.5 flex items-center justify-between text-xs text-slate-600 font-sans tabular-nums">
                      <span>{currentSlide.overlayCard.spec}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Centered Unified Controls:  ( < )  [ ━━━  •  • ]  ( > ) */}
        <div className="absolute bottom-5 sm:bottom-7 inset-x-0 z-20 pointer-events-none">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-center">
            <div className="pointer-events-auto inline-flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setHeroIdx(
                    (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                  )
                }
                className="lg:hidden w-8 h-8 rounded-full bg-[#071936]/45 hover:bg-[#071936]/75 border border-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-[#071936]/45 backdrop-blur-sm border border-white/15">
                {HERO_SLIDES.map((slide, idx) => {
                  const active = idx === heroIdx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setHeroIdx(idx)}
                      title={pick(slide.tabLabel)}
                      aria-label={pick(slide.tabLabel)}
                      className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                        active
                          ? 'w-9 bg-white/25'
                          : 'w-2 bg-white/45 hover:bg-white/75'
                      }`}
                    >
                      {active && (
                        <motion.span
                          key={`pill-${heroIdx}-${heroPaused}`}
                          initial={{ width: '0%' }}
                          animate={{ width: '100%' }}
                          transition={{
                            duration: heroPaused ? 0 : 6.5,
                            ease: 'linear',
                          }}
                          className="absolute inset-y-0 left-0 bg-[#F2B441] rounded-full"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() =>
                  setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length)
                }
                className="lg:hidden w-8 h-8 rounded-full bg-[#071936]/45 hover:bg-[#071936]/75 border border-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL STORY & ANIMATED IMPACT NUMBERS */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 space-y-4 sm:space-y-5">
              <div className="w-10 sm:w-12 h-1 bg-[#E59A1A] rounded-full" />
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B254E] leading-tight tracking-tight">
                {lang === 'id'
                  ? 'Berpengalaman sejak 2001 menangani mesin die-casting dan kebutuhan thermal pabrik.'
                  : 'Over two decades safeguarding heavy machinery reliability and thermal efficiency.'}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {lang === 'id'
                  ? 'Berlokasi di Tangerang, PT. Pilar Logam Perkasa melayani overhaul mesin die-casting, automation, pembuatan spare part di workshop sendiri, serta pengadaan Aluminum Holding Furnace, Heater, dan Thermocouple melalui PLP THERMIQ.'
                  : 'Operating from Tangerang since 2001, PT. Pilar Logam Perkasa brings together die-casting mechanical expertise, control automation, in-house heavy machining, and PLP THERMIQ thermal systems under one roof.'}
              </p>
              <div className="pt-1">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#004EA2] hover:text-[#0B254E] group"
                >
                  <span>
                    {lang === 'id'
                      ? 'Lihat profil perusahaan & fasilitas workshop'
                      : 'Explore our facilities & track record'}
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </Reveal>

            {/* Clean 2x2 Bento Stat Tiles on Mobile/iPad, Editorial Line-Top on Desktop */}
            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-x-8 lg:gap-y-10">
                <div className="bg-[#F7F9FC] rounded-xl p-4 sm:p-5 border border-slate-200/80 border-t-2 border-t-[#0B254E] lg:bg-transparent lg:rounded-none lg:p-0 lg:pt-5 lg:border-0 lg:border-t-2 lg:border-t-[#0B254E]">
                  <AnimatedCounter
                    to={25}
                    suffix="+"
                    className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B254E] tracking-tight"
                  />
                  <div className="text-xs sm:text-sm font-medium text-slate-600 mt-1.5 sm:mt-2">
                    {t('metrics.years')} (2001)
                  </div>
                </div>

                <div className="bg-[#F7F9FC] rounded-xl p-4 sm:p-5 border border-slate-200/80 border-t-2 border-t-[#E59A1A] lg:bg-transparent lg:rounded-none lg:p-0 lg:pt-5 lg:border-0 lg:border-t-2 lg:border-t-[#E59A1A]">
                  <AnimatedCounter
                    to={40}
                    suffix="+"
                    className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B254E] tracking-tight"
                  />
                  <div className="text-xs sm:text-sm font-medium text-slate-600 mt-1.5 sm:mt-2">
                    {t('metrics.clients')}
                  </div>
                </div>

                <div className="bg-[#F7F9FC] rounded-xl p-4 sm:p-5 border border-slate-200/80 border-t-2 border-t-[#004EA2] lg:bg-transparent lg:rounded-none lg:p-0 lg:pt-5 lg:border-0 lg:border-t-2 lg:border-t-[#004EA2]">
                  <div className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B254E] tracking-tight">
                    <AnimatedCounter to={800} suffix="T" />
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-600 mt-1.5 sm:mt-2">
                    {t('metrics.capacity')} (125–800T)
                  </div>
                </div>

                <div className="bg-[#F7F9FC] rounded-xl p-4 sm:p-5 border border-slate-200/80 border-t-2 border-t-slate-400 lg:bg-transparent lg:rounded-none lg:p-0 lg:pt-5 lg:border-0 lg:border-t-2 lg:border-t-slate-300">
                  <div className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B254E] tracking-tight">
                    <AnimatedCounter to={2320} suffix="°C" />
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-600 mt-1.5 sm:mt-2">
                    {t('metrics.temp')}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE TWO-PILLAR DIVISION SPOTLIGHT */}
      <section className="bg-[#F7F9FC] py-14 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-7 sm:mb-10">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B254E] tracking-tight">
                {t('home.divisionsTitle')}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2">
                {t('home.divisionsSubtitle')}
              </p>
            </div>

            <div className="grid grid-cols-2 md:inline-flex p-1 bg-white border border-slate-200 rounded-xl shadow-xs w-full md:w-auto">
              {[
                {
                  id: 'thermiq',
                  label: 'PLP THERMIQ',
                  icon: Flame,
                },
                {
                  id: 'engineering',
                  label: 'PLP Engineering',
                  icon: Wrench,
                },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeDivision === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveDivision(tab.id)}
                    className={`relative inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-slate-600 hover:text-[#0B254E]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="divisionPill"
                        transition={{ type: 'spring', bounce: 0.18, duration: 0.45 }}
                        className={`absolute inset-0 rounded-lg ${
                          tab.id === 'thermiq' ? 'bg-[#0B254E]' : 'bg-[#004EA2]'
                        }`}
                      />
                    )}
                    <Icon
                      className={`relative z-10 w-4 h-4 shrink-0 ${
                        active && tab.id === 'thermiq' ? 'text-[#F2B441]' : ''
                      }`}
                    />
                    <span className="relative z-10 truncate">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <AnimatePresence mode="wait">
            {activeDivision === 'thermiq' ? (
              <motion.div
                key="thermiq"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12"
              >
                <div className="md:col-span-6 bg-gradient-to-br from-[#EDF2F7] to-[#FEF6E4]/60 p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <img
                      src="/images/brand/logo-thermiq.png"
                      alt="PLP THERMIQ"
                      className="h-8 sm:h-10 w-auto object-contain"
                    />
                    <span className="font-sans text-[11px] sm:text-xs font-semibold px-2.5 py-1 rounded-full bg-white text-[#0B254E] border border-slate-200">
                      Industrial Heating
                    </span>
                  </div>
                  <div className="py-5 sm:py-8 flex items-center justify-center">
                    <img
                      src="/images/products/txl-furnace.png"
                      alt="TXL Aluminum Holding Furnace"
                      className="max-h-44 sm:max-h-56 lg:max-h-64 w-auto object-contain drop-shadow-md"
                    />
                  </div>
                  {/* Zero-overflow 3 spec boxes */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
                    {[
                      { k: '700–2000 kg', v: 'TXL Furnace' },
                      { k: 'Up to 1600°C', v: 'SiC Heater' },
                      { k: 'Up to 2320°C', v: 'Sensor TC' },
                    ].map((s) => (
                      <div
                        key={s.v}
                        className="min-w-0 overflow-hidden bg-white/95 rounded-xl py-2.5 px-1.5 sm:px-2 border border-slate-200/75"
                      >
                        <div className="font-sans tabular-nums text-[11px] sm:text-sm font-bold text-[#0B254E] leading-tight">
                          {s.k}
                        </div>
                        <div className="text-[10px] sm:text-xs text-slate-500 mt-1 leading-tight truncate">
                          {s.v}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-6 p-5 sm:p-8 lg:p-12 flex flex-col justify-center space-y-4 sm:space-y-6">
                  <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-[#0B254E] leading-snug">
                    {t('home.div2Title')}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {t('home.div2Desc')}
                  </p>
                  <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-slate-700">
                    {[
                      lang === 'id'
                        ? 'Aluminum Holding Furnace seri TXL dengan Horizontal Immersion Heater'
                        : 'TXL Series Aluminum Holding Furnaces with Horizontal Immersion Heaters',
                      lang === 'id'
                        ? '7 jenis Industrial Heater (SiC, Bundle Rod, Edge Wound, Ceramic Bobbin, dll.)'
                        : '7 Industrial Heater lines (SiC, Bundle Rod, Edge Wound, Ceramic Bobbin, etc.)',
                      lang === 'id'
                        ? 'Mineral Insulated Sheath, High-Temperature Thermocouple & RTD PT100–PT1000'
                        : 'Mineral-Insulated Sheath, High-Temperature Thermocouples & RTD PT100–PT1000',
                    ].map((line) => (
                      <li key={line} className="flex items-start gap-2.5 sm:gap-3">
                        <span className="mt-0.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#FEF6E4] text-[#E59A1A] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <Link
                      to="/products?tab=goods"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#0B254E] text-white hover:bg-[#004EA2] rounded-xl sm:rounded-lg transition-colors"
                    >
                      <span>{t('home.div2Cta')}</span>
                      <ArrowRight className="w-4 h-4 text-[#F2B441]" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="engineering"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12"
              >
                <div className="md:col-span-6 relative aspect-[16/10] md:aspect-auto md:min-h-[300px] bg-slate-900 overflow-hidden">
                  <img
                    src="/images/services/overhaul-lpdc.jpg"
                    alt="Overhaul Mesin Die-Casting PLP"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071936]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                    <div className="bg-white/95 px-2.5 py-1.5 rounded-lg">
                      <img
                        src="/images/brand/logo-plp.png"
                        alt="PT. Pilar Logam Perkasa"
                        className="h-6 sm:h-7 w-auto object-contain"
                      />
                    </div>
                    <span className="font-sans tabular-nums text-[11px] sm:text-xs font-semibold px-3 py-1.5 rounded-full bg-[#071936]/85 text-[#F2B441] border border-white/15">
                      125T – 800T Overhaul
                    </span>
                  </div>
                </div>

                <div className="md:col-span-6 p-5 sm:p-8 lg:p-12 flex flex-col justify-center space-y-4 sm:space-y-6">
                  <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-[#0B254E] leading-snug">
                    {t('home.div1Title')}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {t('home.div1Desc')}
                  </p>
                  <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-slate-700">
                    {[
                      lang === 'id'
                        ? 'Overhaul mesin HPDC & LPDC (Toshiba, UBE, Toyo, Jitai, Naniwa, dll.)'
                        : 'HPDC & LPDC machine overhaul (Toshiba, UBE, Toyo, Jitai, Naniwa, etc.)',
                      lang === 'id'
                        ? 'Program PLC/DCS, Retrofit Main Control Panel & service Robot Industri'
                        : 'PLC/DCS engineering, Main Control Panel retrofits & Industrial Robotics',
                      lang === 'id'
                        ? 'Pembuatan Additional Platen, Tie Bar, Gear & Bushing di workshop sendiri'
                        : 'In-house fabrication of Additional Platens, Tie Bars, Gears & Bushings',
                    ].map((line) => (
                      <li key={line} className="flex items-start gap-2.5 sm:gap-3">
                        <span className="mt-0.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#EDF2F7] text-[#004EA2] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <Link
                      to="/products?tab=services"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#004EA2] text-white hover:bg-[#0B254E] rounded-xl sm:rounded-lg transition-colors"
                    >
                      <span>{t('home.div1Cta')}</span>
                      <ArrowRight className="w-4 h-4 text-[#F2B441]" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS & SERVICES CAROUSEL (4 Items + 5th "See More" Card + Live Pointer Dots!) */}
      <section className="bg-white py-14 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B254E] tracking-tight">
                {t('home.featuredTitle')}
              </h2>
              <p className="text-slate-600 mt-1.5 sm:mt-2 text-xs sm:text-base">
                {lang === 'id'
                  ? 'Pilihan produk unggulan dan layanan teknik yang paling banyak dicari klien kami.'
                  : 'Browse our flagship finished equipment, precision parts, and engineering services.'}
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollToFeaturedIdx(featuredIdx - 1)}
                className="w-10 h-10 rounded-full border border-slate-200 hover:border-[#0B254E] hover:bg-[#0B254E] hover:text-white flex items-center justify-center text-slate-700 transition-colors cursor-pointer"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollToFeaturedIdx(featuredIdx + 1)}
                className="w-10 h-10 rounded-full border border-slate-200 hover:border-[#0B254E] hover:bg-[#0B254E] hover:text-white flex items-center justify-center text-slate-700 transition-colors cursor-pointer"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 ml-2 px-4 py-2.5 text-sm font-semibold text-[#0B254E] hover:text-[#004EA2] border border-slate-200 hover:border-[#0B254E] rounded-lg transition-colors"
              >
                <span>{t('home.viewAllCatalog')}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          {/* Horizontal Snap Carousel across Mobile, iPad & Desktop (4 Items + 5th See More Card) */}
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-3 -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            {featuredShowcase.map((item) => {
              const isService = item.mode === 'services';
              const target = isService
                ? `/products?tab=services&cat=${item.category}`
                : `/products?tab=goods&cat=${item.category}`;
              const useCover = isService || item.category === 'spareparts';

              return (
                <Link
                  key={item.id}
                  to={target}
                  className="snap-start shrink-0 w-[78vw] sm:w-[300px] lg:w-[350px] group bg-white border border-slate-200/90 hover:border-[#004EA2] rounded-2xl overflow-hidden shadow-[0_2px_10px_rgba(11,37,78,0.04)] hover:shadow-[0_12px_28px_rgba(11,37,78,0.10)] transition-all duration-300 flex flex-col"
                >
                  <div className="aspect-[16/10] bg-[#F7F9FC] overflow-hidden relative flex items-center justify-center">
                    <img
                      src={item.image}
                      alt={pick(item.name)}
                      className={`w-full h-full ${
                        useCover ? 'object-cover' : 'object-contain p-4 sm:p-5'
                      } group-hover:scale-105 transition-transform duration-500`}
                    />
                    <span
                      className={`absolute top-3 left-3 text-[10px] sm:text-[11px] font-semibold px-2.5 py-1 rounded-full backdrop-blur-xs ${
                        isService
                          ? 'bg-[#0B254E]/90 text-white'
                          : 'bg-[#FEF6E4]/95 text-[#925E07] border border-[#F2B441]/50'
                      }`}
                    >
                      {isService ? t('products.tabServices') : t('products.tabGoods')}
                    </span>
                  </div>

                  <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between space-y-3 sm:space-y-4">
                    <div className="space-y-1.5 sm:space-y-2">
                      <div className="font-sans tabular-nums text-xs font-medium text-[#004EA2]">
                        {item.highlightMetric}
                      </div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#0B254E] group-hover:text-[#004EA2] transition-colors leading-snug line-clamp-2">
                        {pick(item.name)}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                        {pick(item.shortDesc)}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#004EA2]">
                      <span>{t('home.viewDetails')}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}

            {/* 5th Card: Dedicated "See More" Card Redirecting to /products */}
            <Link
              to="/products"
              className="snap-start shrink-0 w-[78vw] sm:w-[300px] lg:w-[350px] group relative rounded-2xl bg-[#0B254E] text-white overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between p-6 sm:p-8"
            >
              <div className="absolute inset-0 bg-subtle-grid pointer-events-none" />
              <div className="absolute -right-14 -bottom-14 w-48 h-48 rounded-full bg-[#E59A1A]/20 blur-2xl pointer-events-none" />

              <div className="relative z-10 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-[#F2B441]">
                  <LayoutGrid className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-[#F2B441]">
                    {lang === 'id' ? 'Katalog Lengkap' : 'Complete Catalog'}
                  </div>
                  <h3 className="font-display text-2xl font-bold leading-snug">
                    {lang === 'id'
                      ? 'Lihat Semua Produk & Layanan'
                      : 'See All Products & Services'}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {lang === 'id'
                      ? 'Jelajahi 13 produk barang jadi (Furnace TXL, Heater, Thermocouple, Spare Part) dan 4 jasa teknik kami.'
                      : 'Explore all 13 finished products (TXL Furnaces, Heaters, Thermocouples, Spare Parts) and 4 engineering services.'}
                  </p>
                </div>
              </div>

              <div className="relative z-10 pt-6 mt-4 border-t border-white/15 flex items-center justify-between text-sm font-semibold text-[#F2B441]">
                <span>{lang === 'id' ? 'Buka Katalog' : 'See More'}</span>
                <span className="w-9 h-9 rounded-full bg-[#E59A1A] text-[#071936] flex items-center justify-center group-hover:translate-x-1 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </div>

          {/* Interactive Pointer Dots + Arrows (Centered cleanly below carousel so users know it's swipeable!) */}
          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollToFeaturedIdx(featuredIdx - 1)}
              disabled={featuredIdx === 0}
              className="sm:hidden w-8 h-8 rounded-full border border-slate-200 disabled:opacity-35 flex items-center justify-center text-[#0B254E] cursor-pointer"
              aria-label="Previous item"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center gap-1.5">
              {Array.from({ length: totalFeaturedSlides }).map((_, idx) => {
                const active = idx === featuredIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => scrollToFeaturedIdx(idx)}
                    aria-label={`Go to item ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      active
                        ? 'w-7 bg-[#0B254E]'
                        : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollToFeaturedIdx(featuredIdx + 1)}
              disabled={featuredIdx === totalFeaturedSlides - 1}
              className="sm:hidden w-8 h-8 rounded-full border border-slate-200 disabled:opacity-35 flex items-center justify-center text-[#0B254E] cursor-pointer"
              aria-label="Next item"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. INFINITE CLIENT MARQUEE */}
      <section className="bg-[#F7F9FC] py-14 sm:py-20 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-7 sm:mb-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B254E]">
                {t('home.clientsTitle')}
              </h2>
              <p className="text-xs sm:text-base text-slate-600 mt-1.5">
                {t('home.clientsSubtitle')}
              </p>
            </div>
            <Link
              to="/about#clients"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#004EA2] hover:text-[#0B254E] shrink-0"
            >
              <span>{t('home.clientsCta')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>

        <ClientMarquee />
      </section>

      {/* 6. REFINED CONSULTATION BAND */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="relative rounded-2xl bg-[#0B254E] text-white p-6 sm:p-10 lg:p-14 overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-subtle-grid pointer-events-none" />
              <div className="absolute -right-24 -bottom-24 w-72 h-72 rounded-full bg-[#E59A1A]/15 blur-3xl pointer-events-none" />

              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
                <div className="max-w-2xl space-y-2.5 sm:space-y-3">
                  <h2 className="font-display text-xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                    {t('home.ctaBandTitle')}
                  </h2>
                  <p className="text-slate-300 text-xs sm:text-base leading-relaxed">
                    {t('home.ctaBandDesc')}
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 text-sm font-semibold bg-[#E59A1A] text-[#071936] hover:bg-[#F2B441] rounded-xl transition-colors shrink-0 shadow-lg shadow-black/20"
                >
                  <span>{t('home.ctaBandBtn')}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
