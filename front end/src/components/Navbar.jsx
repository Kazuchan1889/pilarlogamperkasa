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
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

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
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        transparentMode
          ? 'bg-gradient-to-b from-[#071936]/75 to-transparent backdrop-blur-[2px] border-b border-white/10'
          : 'bg-white/95 backdrop-blur-md shadow-[0_1px_12px_rgba(11,37,78,0.08)] border-b border-slate-200/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="h-[74px] flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <div
              className={`rounded-md px-2 py-1 transition-colors ${
                transparentMode ? 'bg-white/95' : 'bg-transparent px-0 py-0'
              }`}
            >
              <img
                src="/images/brand/logo-plp.png"
                alt="PT. Pilar Logam Perkasa"
                className="h-9 w-auto object-contain"
              />
            </div>
            <div
              className={`hidden sm:flex flex-col border-l pl-3 transition-colors ${
                transparentMode ? 'border-white/25' : 'border-slate-200'
              }`}
            >
              <span
                className={`font-display font-bold text-[15px] leading-tight tracking-tight transition-colors ${
                  transparentMode
                    ? 'text-white'
                    : 'text-[#0B254E] group-hover:text-[#004EA2]'
                }`}
              >
                PT. PILAR LOGAM PERKASA
              </span>
              <span
                className={`text-[11px] font-medium transition-colors ${
                  transparentMode ? 'text-[#F2B441]' : 'text-slate-500'
                }`}
              >
                Die-Casting &amp; PLP THERMIQ
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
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

          {/* Right Actions */}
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

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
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
                  className={`px-2 py-1 text-xs font-semibold uppercase rounded-md cursor-pointer ${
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
              className={`p-2 rounded-lg border cursor-pointer transition-colors ${
                transparentMode
                  ? 'text-white border-white/25 hover:bg-white/10'
                  : 'text-slate-700 border-slate-200 hover:text-[#0B254E]'
              }`}
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden border-t border-slate-200 bg-white shadow-lg"
          >
            <div className="px-4 py-4 space-y-1">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `block px-3.5 py-2.5 text-sm font-medium rounded-lg ${
                    isActive
                      ? 'bg-[#EDF2F7] text-[#0B254E] font-semibold'
                      : 'text-slate-700'
                  }`
                }
              >
                {t('nav.home')}
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `block px-3.5 py-2.5 text-sm font-medium rounded-lg ${
                    isActive
                      ? 'bg-[#EDF2F7] text-[#0B254E] font-semibold'
                      : 'text-slate-700'
                  }`
                }
              >
                {t('nav.about')}
              </NavLink>
              <div className="pt-1 pb-1">
                <div className="px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {t('nav.products')}
                </div>
                <Link
                  to="/products?tab=goods"
                  className="flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
                >
                  <Package className="w-4 h-4 text-[#E59A1A]" />
                  <span>{t('nav.finishedProducts')}</span>
                </Link>
                <Link
                  to="/products?tab=services"
                  className="flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
                >
                  <Wrench className="w-4 h-4 text-[#004EA2]" />
                  <span>{t('nav.engineeringServices')}</span>
                </Link>
              </div>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `block px-3.5 py-2.5 text-sm font-medium rounded-lg ${
                    isActive
                      ? 'bg-[#EDF2F7] text-[#0B254E] font-semibold'
                      : 'text-slate-700'
                  }`
                }
              >
                {t('nav.contact')}
              </NavLink>
              <div className="pt-3 border-t border-slate-100">
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold bg-[#0B254E] text-white rounded-lg"
                >
                  <span>{t('nav.requestQuote')}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#F2B441]" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
