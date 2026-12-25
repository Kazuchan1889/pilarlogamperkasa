import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  Package,
  Wrench,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { companyInfo } from '../data/companyData';

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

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
    <header className="sticky top-0 z-40 w-full bg-white shadow-[0_1px_0_0_rgba(15,47,99,0.08)]">
      {/* Slim Industrial Utility Strip */}
      <div className="hidden md:block bg-[#091D3D] text-slate-300 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#F2B441]" />
              <span>Cipondoh, Kota Tangerang, Banten</span>
            </span>
            <a
              href={`mailto:${companyInfo.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#F2B441]" />
              <span>{companyInfo.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-5 font-mono text-[11px]">
            <a
              href="tel:+62215541913"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#F2B441]" />
              <span>{companyInfo.officePhones[0]}</span>
            </a>
            <span className="text-white/25">|</span>
            <a
              href={`https://wa.me/${companyInfo.hotlines[0].wa}`}
              target="_blank"
              rel="noreferrer"
              className="text-[#F2B441] hover:text-amber-300 transition-colors"
            >
              THERMIQ: {companyInfo.hotlines[0].display}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="h-[74px] flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src="/images/brand/logo-plp.png"
              alt="PT. Pilar Logam Perkasa"
              className="h-10 w-auto object-contain"
            />
            <div className="hidden sm:flex flex-col border-l border-slate-200 pl-3">
              <span className="font-display font-bold text-[15px] leading-tight tracking-tight text-[#0F2F63] group-hover:text-[#004EA2] transition-colors">
                PT. PILAR LOGAM PERKASA
              </span>
              <span className="text-[10px] font-medium tracking-[0.14em] uppercase text-slate-500">
                Engineering &amp; PLP THERMIQ
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-4 py-2 text-sm font-medium transition-colors rounded-sm ${
                  isActive
                    ? 'text-[#0F2F63] bg-slate-100 font-semibold'
                    : 'text-slate-700 hover:text-[#0F2F63] hover:bg-slate-50'
                }`
              }
            >
              {t('nav.home')}
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `px-4 py-2 text-sm font-medium transition-colors rounded-sm ${
                  isActive
                    ? 'text-[#0F2F63] bg-slate-100 font-semibold'
                    : 'text-slate-700 hover:text-[#0F2F63] hover:bg-slate-50'
                }`
              }
            >
              {t('nav.about')}
            </NavLink>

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
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium transition-colors rounded-sm cursor-pointer ${
                  isProductsActive
                    ? 'text-[#0F2F63] bg-slate-100 font-semibold'
                    : 'text-slate-700 hover:text-[#0F2F63] hover:bg-slate-50'
                }`}
                aria-expanded={dropdownOpen}
              >
                <span>{t('nav.products')}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 top-full pt-2 w-80 z-50">
                  <div className="bg-white border border-slate-200 shadow-lg rounded-sm p-2">
                    <Link
                      to="/products?tab=goods"
                      className="flex items-start gap-3 p-3 rounded-sm hover:bg-[#F6F8FA] transition-colors group"
                    >
                      <div className="mt-0.5 w-8 h-8 rounded-sm bg-[#FEF6E4] border border-[#F2B441]/40 text-[#0F2F63] flex items-center justify-center shrink-0">
                        <Package className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[#0F2F63] group-hover:text-[#004EA2]">
                          {t('nav.finishedProducts')}
                        </div>
                        <p className="text-xs text-slate-500 leading-snug mt-0.5">
                          {t('nav.finishedProductsDesc')}
                        </p>
                      </div>
                    </Link>

                    <div className="my-1 border-t border-slate-100" />

                    <Link
                      to="/products?tab=services"
                      className="flex items-start gap-3 p-3 rounded-sm hover:bg-[#F6F8FA] transition-colors group"
                    >
                      <div className="mt-0.5 w-8 h-8 rounded-sm bg-[#EBF1F7] border border-[#004EA2]/20 text-[#0F2F63] flex items-center justify-center shrink-0">
                        <Wrench className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[#0F2F63] group-hover:text-[#004EA2]">
                          {t('nav.engineeringServices')}
                        </div>
                        <p className="text-xs text-slate-500 leading-snug mt-0.5">
                          {t('nav.engineeringServicesDesc')}
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `px-4 py-2 text-sm font-medium transition-colors rounded-sm ${
                  isActive
                    ? 'text-[#0F2F63] bg-slate-100 font-semibold'
                    : 'text-slate-700 hover:text-[#0F2F63] hover:bg-slate-50'
                }`
              }
            >
              {t('nav.contact')}
            </NavLink>
          </nav>

          {/* Right Actions: Bilingual Toggle + CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <div
              className="inline-flex items-center border border-slate-200 rounded-sm p-0.5 bg-slate-50"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLang('id')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-[2px] transition-colors cursor-pointer ${
                  lang === 'id'
                    ? 'bg-[#0F2F63] text-white'
                    : 'text-slate-600 hover:text-[#0F2F63]'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-[2px] transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#0F2F63] text-white'
                    : 'text-slate-600 hover:text-[#0F2F63]'
                }`}
              >
                EN
              </button>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold bg-[#0F2F63] text-white hover:bg-[#004EA2] transition-colors rounded-sm"
            >
              <span>{t('nav.requestQuote')}</span>
              <ArrowUpRight className="w-4 h-4 text-[#F2B441]" />
            </Link>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <div
              className="inline-flex items-center border border-slate-200 rounded-sm p-0.5 bg-slate-50"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLang('id')}
                className={`px-2 py-1 text-xs font-semibold rounded-[2px] cursor-pointer ${
                  lang === 'id' ? 'bg-[#0F2F63] text-white' : 'text-slate-600'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 text-xs font-semibold rounded-[2px] cursor-pointer ${
                  lang === 'en' ? 'bg-[#0F2F63] text-white' : 'text-slate-600'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="p-2 text-slate-700 hover:text-[#0F2F63] border border-slate-200 rounded-sm cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white">
          <div className="px-4 py-4 space-y-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `block px-3 py-2.5 text-sm font-medium rounded-sm ${
                  isActive ? 'bg-slate-100 text-[#0F2F63] font-semibold' : 'text-slate-700'
                }`
              }
            >
              {t('nav.home')}
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `block px-3 py-2.5 text-sm font-medium rounded-sm ${
                  isActive ? 'bg-slate-100 text-[#0F2F63] font-semibold' : 'text-slate-700'
                }`
              }
            >
              {t('nav.about')}
            </NavLink>
            <div className="pt-1 pb-1">
              <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {t('nav.products')}
              </div>
              <Link
                to="/products?tab=goods"
                className="flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-sm"
              >
                <Package className="w-4 h-4 text-[#E8A317]" />
                <span>{t('nav.finishedProducts')}</span>
              </Link>
              <Link
                to="/products?tab=services"
                className="flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-sm"
              >
                <Wrench className="w-4 h-4 text-[#004EA2]" />
                <span>{t('nav.engineeringServices')}</span>
              </Link>
            </div>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `block px-3 py-2.5 text-sm font-medium rounded-sm ${
                  isActive ? 'bg-slate-100 text-[#0F2F63] font-semibold' : 'text-slate-700'
                }`
              }
            >
              {t('nav.contact')}
            </NavLink>
            <div className="pt-3 border-t border-slate-100">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#0F2F63] text-white rounded-sm"
              >
                <span>{t('nav.requestQuote')}</span>
                <ArrowUpRight className="w-4 h-4 text-[#F2B441]" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
