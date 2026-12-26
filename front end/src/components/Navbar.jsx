import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Package,
  Wrench,
  Phone,
  MessageCircle,
  Home,
  Building2,
  Mail,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { companyInfo } from '../data/companyData';

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  const isHome = location.pathname === '/';
  const transparentMode = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isProductsActive = location.pathname.startsWith('/products');

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          transparentMode
            ? 'bg-gradient-to-b from-[#071936]/80 to-transparent backdrop-blur-[2px] border-b border-white/10'
            : 'bg-white/95 backdrop-blur-md shadow-[0_1px_12px_rgba(11,37,78,0.08)] border-b border-slate-200/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-[64px] sm:h-[74px] flex items-center justify-between gap-3">
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-2.5 sm:gap-3 shrink-0 group min-w-0">
              <div
                className={`rounded-md transition-colors shrink-0 ${
                  transparentMode ? 'bg-white/95 px-1.5 py-1 sm:px-2' : 'bg-transparent'
                }`}
              >
                <img
                  src="/images/brand/logo-plp.png"
                  alt="PT. Pilar Logam Perkasa"
                  className="h-7 sm:h-9 w-auto object-contain"
                />
              </div>
              <div
                className={`flex flex-col border-l pl-2.5 sm:pl-3 transition-colors min-w-0 ${
                  transparentMode ? 'border-white/25' : 'border-slate-200'
                }`}
              >
                <span
                  className={`font-display font-bold text-[12px] sm:text-[15px] leading-tight tracking-normal truncate transition-colors ${
                    transparentMode
                      ? 'text-white'
                      : 'text-[#0B254E] group-hover:text-[#004EA2]'
                  }`}
                >
                  <span className="sm:hidden">PT. Pilar Logam</span>
                  <span className="hidden sm:inline">PT. PILAR LOGAM PERKASA</span>
                </span>
                <span
                  className={`text-[10px] sm:text-[11px] font-medium truncate transition-colors ${
                    transparentMode ? 'text-[#F2B441]' : 'text-slate-500'
                  }`}
                >
                  Die-Casting &amp; PLP THERMIQ
                </span>
              </div>
            </Link>

            {/* Desktop Navigation (lg+ unchanged) */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
              {[
                { to: '/', label: t('nav.home'), end: true },
                { to: '/about', label: t('nav.about') },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      transparentMode
                        ? isActive
                          ? 'text-white bg-white/15 font-semibold'
                          : 'text-white/85 hover:text-white hover:bg-white/10'
                        : isActive
                          ? 'text-[#0B254E] bg-[#EDF2F7] font-semibold'
                          : 'text-slate-700 hover:text-[#0B254E] hover:bg-slate-100/70'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              {/* Products & Services Dropdown */}
              <div
                className="relative"
                ref={dropdownRef}
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setDropdownOpen((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                    transparentMode
                      ? isProductsActive
                        ? 'text-white bg-white/15 font-semibold'
                        : 'text-white/85 hover:text-white hover:bg-white/10'
                      : isProductsActive
                        ? 'text-[#0B254E] bg-[#EDF2F7] font-semibold'
                        : 'text-slate-700 hover:text-[#0B254E] hover:bg-slate-100/70'
                  }`}
                  aria-expanded={dropdownOpen}
                >
                  <span>{t('nav.products')}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      dropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-0 top-full pt-2.5 w-[340px] z-50"
                    >
                      <div className="bg-white border border-slate-200/90 shadow-xl shadow-[#0B254E]/10 rounded-xl p-2">
                        <Link
                          to="/products?tab=goods"
                          className="flex items-start gap-3.5 p-3.5 rounded-lg hover:bg-[#F7F9FC] transition-colors group"
                        >
                          <div className="mt-0.5 w-9 h-9 rounded-lg bg-[#FEF6E4] border border-[#F2B441]/40 text-[#0B254E] flex items-center justify-center shrink-0">
                            <Package className="w-4 h-4 text-[#E59A1A]" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-[#0B254E] group-hover:text-[#004EA2]">
                              {t('nav.finishedProducts')}
                            </div>
                            <p className="text-xs text-slate-500 leading-snug mt-0.5">
                              {t('nav.finishedProductsDesc')}
                            </p>
                          </div>
                        </Link>

                        <Link
                          to="/products?tab=services"
                          className="flex items-start gap-3.5 p-3.5 rounded-lg hover:bg-[#F7F9FC] transition-colors group"
                        >
                          <div className="mt-0.5 w-9 h-9 rounded-lg bg-[#EDF2F7] border border-[#004EA2]/20 text-[#004EA2] flex items-center justify-center shrink-0">
                            <Wrench className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-[#0B254E] group-hover:text-[#004EA2]">
                              {t('nav.engineeringServices')}
                            </div>
                            <p className="text-xs text-slate-500 leading-snug mt-0.5">
                              {t('nav.engineeringServicesDesc')}
                            </p>
                          </div>
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    transparentMode
                      ? isActive
                        ? 'text-white bg-white/15 font-semibold'
                        : 'text-white/85 hover:text-white hover:bg-white/10'
                      : isActive
                        ? 'text-[#0B254E] bg-[#EDF2F7] font-semibold'
                        : 'text-slate-700 hover:text-[#0B254E] hover:bg-slate-100/70'
                  }`
                }
              >
                {t('nav.contact')}
              </NavLink>
            </nav>

            {/* Desktop Right Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <div
                className={`inline-flex items-center rounded-lg p-0.5 border transition-colors ${
                  transparentMode
                    ? 'border-white/25 bg-white/10'
                    : 'border-slate-200 bg-slate-100/80'
                }`}
                role="group"
                aria-label="Language switcher"
              >
                {['id', 'en'].map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`px-2.5 py-1 text-xs font-semibold uppercase rounded-md transition-all cursor-pointer ${
                      lang === code
                        ? transparentMode
                          ? 'bg-white text-[#0B254E] shadow-xs'
                          : 'bg-[#0B254E] text-white shadow-xs'
                        : transparentMode
                          ? 'text-white/80 hover:text-white'
                          : 'text-slate-600 hover:text-[#0B254E]'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>

              <Link
                to="/contact"
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg transition-all ${
                  transparentMode
                    ? 'bg-[#E59A1A] text-[#071936] hover:bg-[#F2B441]'
                    : 'bg-[#0B254E] text-white hover:bg-[#004EA2]'
                }`}
              >
                <span>{t('nav.requestQuote')}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile & Tablet/iPad Right Controls */}
            <div className="flex lg:hidden items-center gap-2 shrink-0">
              <Link
                to="/contact"
                className={`hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors ${
                  transparentMode
                    ? 'bg-[#E59A1A] text-[#071936]'
                    : 'bg-[#0B254E] text-white'
                }`}
              >
                <span>{t('nav.requestQuote')}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>

              <div
                className={`inline-flex items-center rounded-lg p-0.5 border ${
                  transparentMode
                    ? 'border-white/25 bg-white/10'
                    : 'border-slate-200 bg-slate-100'
                }`}
                role="group"
                aria-label="Language switcher"
              >
                {['id', 'en'].map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`px-2 py-1 text-[11px] font-semibold uppercase rounded-md cursor-pointer ${
                      lang === code
                        ? transparentMode
                          ? 'bg-white text-[#0B254E]'
                          : 'bg-[#0B254E] text-white'
                        : transparentMode
                          ? 'text-white/80'
                          : 'text-slate-600'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                className={`w-10 h-10 flex items-center justify-center rounded-lg border cursor-pointer transition-colors ${
                  transparentMode
                    ? 'text-white border-white/25 bg-white/10'
                    : 'text-[#0B254E] border-slate-200 bg-slate-50'
                }`}
                aria-label="Toggle Menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Sleek Right-Side Slide-Over Drawer for Mobile & Tablet/iPad */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 z-50">
            {/* Dimmed Backdrop (tap outside to close) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#071936]/55 backdrop-blur-xs"
            />

            {/* Right Slide-Over Panel */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-0 right-0 bottom-0 w-[82vw] max-w-[340px] bg-white shadow-2xl flex flex-col overflow-hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              {/* Drawer Header */}
              <div className="px-5 h-[64px] sm:h-[74px] flex items-center justify-between border-b border-slate-200 shrink-0">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/images/brand/logo-plp.png"
                    alt="PT. Pilar Logam Perkasa"
                    className="h-7 w-auto object-contain"
                  />
                  <span className="font-display font-bold text-sm text-[#0B254E]">
                    PT. Pilar Logam
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-[#0B254E] hover:bg-slate-50 cursor-pointer"
                  aria-label="Close Menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Drawer Scrollable Links */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
                <div className="space-y-1">
                  <NavLink
                    to="/"
                    end
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3.5 py-2.5 text-sm font-semibold rounded-xl transition-colors ${
                        isActive
                          ? 'bg-[#0B254E] text-white'
                          : 'text-slate-700 hover:bg-[#F7F9FC]'
                      }`
                    }
                  >
                    <Home className="w-4 h-4 shrink-0" />
                    <span>{t('nav.home')}</span>
                  </NavLink>

                  <NavLink
                    to="/about"
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3.5 py-2.5 text-sm font-semibold rounded-xl transition-colors ${
                        isActive
                          ? 'bg-[#0B254E] text-white'
                          : 'text-slate-700 hover:bg-[#F7F9FC]'
                      }`
                    }
                  >
                    <Building2 className="w-4 h-4 shrink-0" />
                    <span>{t('nav.about')}</span>
                  </NavLink>

                  <NavLink
                    to="/contact"
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3.5 py-2.5 text-sm font-semibold rounded-xl transition-colors ${
                        isActive
                          ? 'bg-[#0B254E] text-white'
                          : 'text-slate-700 hover:bg-[#F7F9FC]'
                      }`
                    }
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>{t('nav.contact')}</span>
                  </NavLink>
                </div>

                {/* Products & Services Section */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-2">
                    {t('nav.products')}
                  </div>

                  <Link
                    to="/products?tab=goods"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-start gap-3 p-3 rounded-xl bg-[#FEF6E4]/65 border border-[#F2B441]/35 hover:border-[#E59A1A] transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-white text-[#E59A1A] flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                      <Package className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#0B254E]">
                        {t('nav.finishedProducts')}
                      </div>
                      <div className="text-[11px] text-slate-600 leading-snug mt-0.5">
                        {t('nav.finishedProductsDesc')}
                      </div>
                    </div>
                  </Link>

                  <Link
                    to="/products?tab=services"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-start gap-3 p-3 rounded-xl bg-[#EDF2F7]/80 border border-[#004EA2]/20 hover:border-[#004EA2] transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-white text-[#004EA2] flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                      <Wrench className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#0B254E]">
                        {t('nav.engineeringServices')}
                      </div>
                      <div className="text-[11px] text-slate-600 leading-snug mt-0.5">
                        {t('nav.engineeringServicesDesc')}
                      </div>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Drawer Footer Quick Actions */}
              <div className="p-4 border-t border-slate-200 bg-[#F7F9FC] space-y-2.5 shrink-0">
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <a
                    href="tel:+62215541913"
                    className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-white border border-slate-200 font-medium text-slate-700 font-sans tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#004EA2] shrink-0" />
                    <span className="truncate">{companyInfo.officePhones[0]}</span>
                  </a>
                  <a
                    href={`https://wa.me/${companyInfo.hotlines[0].wa}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-emerald-50 border border-emerald-200 font-semibold text-emerald-800"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold bg-[#0B254E] text-white hover:bg-[#004EA2] rounded-xl transition-colors"
                >
                  <span>{t('nav.requestQuote')}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#F2B441]" />
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
