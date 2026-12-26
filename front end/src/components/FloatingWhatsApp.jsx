import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, X, ArrowUpRight, FileText } from 'lucide-react';
import { companyInfo } from '../data/companyData';
import { useLanguage } from '../i18n/LanguageContext';

export default function FloatingWhatsApp() {
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const defaultMsg =
    lang === 'id'
      ? 'Halo PT. Pilar Logam Perkasa, saya ingin berkonsultasi mengenai produk / layanan Anda.'
      : 'Hello PT. Pilar Logam Perkasa, I would like to inquire about your products / services.';

  return (
    <div ref={ref} className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[calc(100vw-2rem)] max-w-[320px] bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="bg-[#0B254E] text-white px-4 py-3.5 flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-[#F2B441]">
                  PT. Pilar Logam Perkasa
                </div>
                <div className="text-sm font-display font-bold mt-0.5">
                  {lang === 'id' ? 'Hubungi Tim Sales & Teknis' : 'Contact Sales & Engineering'}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1 text-slate-300 hover:text-white rounded-md cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 space-y-2 bg-[#F7F9FC]">
              {companyInfo.hotlines.map((line, i) => (
                <a
                  key={line.wa}
                  href={`https://wa.me/${line.wa}?text=${encodeURIComponent(defaultMsg)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3 bg-white border border-slate-200/90 hover:border-[#004EA2] rounded-xl transition-all group"
                >
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">
                      {lang === 'id'
                        ? `Hotline WhatsApp ${i + 1} (PLP & THERMIQ)`
                        : `WhatsApp Hotline ${i + 1} (PLP & THERMIQ)`}
                    </div>
                    <div className="font-sans tabular-nums text-sm font-semibold text-[#0B254E] mt-0.5">
                      {line.display}
                    </div>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </a>
              ))}

              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 px-3 text-xs font-semibold text-[#0B254E] hover:text-[#004EA2] bg-white border border-slate-200 hover:border-[#0B254E] rounded-xl transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>
                  {lang === 'id'
                    ? 'Atau Kirim Formulir Penawaran (RFQ)'
                    : 'Or Submit Quotation Form (RFQ)'}
                </span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact circular FAB on mobile, full pill on sm+ */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="group inline-flex items-center justify-center gap-2.5 w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-3 rounded-full bg-[#0B254E] hover:bg-[#004EA2] text-white shadow-lg shadow-[#0B254E]/30 border border-white/15 transition-all cursor-pointer relative"
        aria-label="WhatsApp Sales Consultation"
      >
        <span className="absolute -top-0.5 -right-0.5 sm:static flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
        </span>
        <MessageCircle className="w-5 h-5 sm:w-4 sm:h-4 text-[#F2B441]" />
        <span className="hidden sm:inline text-xs sm:text-sm font-semibold tracking-tight">
          {lang === 'id' ? 'Chat WhatsApp' : 'WhatsApp Sales'}
        </span>
      </button>
    </div>
  );
}
