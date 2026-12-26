import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Printer, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { companyInfo } from '../data/companyData';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#071936] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <div className="bg-white px-3.5 py-2 rounded-lg">
                <img
                  src="/images/brand/logo-plp.png"
                  alt="PT. Pilar Logam Perkasa"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <div className="bg-white px-3.5 py-2 rounded-lg">
                <img
                  src="/images/brand/logo-thermiq.png"
                  alt="PLP THERMIQ"
                  className="h-9 w-auto object-contain"
                />
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-300/85 max-w-sm">
              {t('footer.tagline')}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {companyInfo.hotlines.map((line) => (
                <a
                  key={line.wa}
                  href={`https://wa.me/${line.wa}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-sans tabular-nums font-medium px-3 py-1.5 rounded-md bg-white/5 border border-white/10 text-[#F2B441] hover:bg-white/10 transition-colors"
                >
                  <span>{line.display}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              {t('footer.navTitle')}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/products?tab=goods" className="hover:text-white transition-colors">
                  {t('nav.finishedProducts')}
                </Link>
              </li>
              <li>
                <Link to="/products?tab=services" className="hover:text-white transition-colors">
                  {t('nav.engineeringServices')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Offerings */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              {t('footer.divisionsTitle')}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/products?tab=goods&cat=furnace"
                  className="hover:text-white transition-colors"
                >
                  Aluminum Holding Furnace (TXL)
                </Link>
              </li>
              <li>
                <Link
                  to="/products?tab=goods&cat=heaters"
                  className="hover:text-white transition-colors"
                >
                  Industrial Heaters (PLP THERMIQ)
                </Link>
              </li>
              <li>
                <Link
                  to="/products?tab=goods&cat=sensors"
                  className="hover:text-white transition-colors"
                >
                  Thermocouple &amp; RTD Sensors
                </Link>
              </li>
              <li>
                <Link
                  to="/products?tab=goods&cat=spareparts"
                  className="hover:text-white transition-colors"
                >
                  Additional Platen &amp; Spare Parts
                </Link>
              </li>
              <li>
                <Link
                  to="/products?tab=services&cat=overhaul"
                  className="hover:text-white transition-colors"
                >
                  Die-Casting Overhaul (125T–800T)
                </Link>
              </li>
            </ul>
          </div>

          {/* Office Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              {t('footer.contactTitle')}
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F2B441] shrink-0 mt-0.5" />
                <span className="leading-snug text-slate-300/85">
                  {companyInfo.address}
                </span>
              </li>
              <li className="flex items-center gap-2.5 font-sans tabular-nums text-sm">
                <Phone className="w-4 h-4 text-[#F2B441] shrink-0" />
                <span>{companyInfo.officePhones.join(' / ')}</span>
              </li>
              <li className="flex items-center gap-2.5 font-sans tabular-nums text-sm">
                <Printer className="w-4 h-4 text-[#F2B441] shrink-0" />
                <span>Fax: {companyInfo.fax}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F2B441] shrink-0" />
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="hover:text-white transition-colors"
                >
                  {companyInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#051229]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <span>
            &copy; {year} {companyInfo.name}. {t('footer.rights')}
          </span>
          <span className="text-slate-500">Cipondoh, Tangerang · Est. 2001</span>
        </div>
      </div>
    </footer>
  );
}
