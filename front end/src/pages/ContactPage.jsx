import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Printer,
  Mail,
  MessageCircle,
  Send,
  CheckCircle2,
  ExternalLink,
  ArrowUpRight,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { companyInfo } from '../data/companyData';
import { submitInquiry } from '../services/api';
import { Reveal } from '../components/MotionPrimitives';

export default function ContactPage() {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();

  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    inquiryType: 'goods',
    itemInterest: '',
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const typeParam = searchParams.get('type');
    const itemParam = searchParams.get('item');
    if (typeParam || itemParam) {
      setForm((prev) => ({
        ...prev,
        inquiryType:
          typeParam === 'services' || typeParam === 'goods'
            ? typeParam
            : prev.inquiryType,
        itemInterest: itemParam || prev.itemInterest,
      }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    try {
      const res = await submitInquiry(form);
      setSubmittedRef(res.referenceId);
    } catch {
      setErrorMsg(
        'Gagal mengirim permintaan. Silakan coba lagi atau hubungi WhatsApp kami.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setForm({
      name: '',
      company: '',
      email: '',
      phone: '',
      inquiryType: 'goods',
      itemInterest: '',
      message: '',
    });
  };

  return (
    <div>
      {/* EDITORIAL PAGE HEADER */}
      <section className="relative bg-[#071936] text-white overflow-hidden">
        <div className="absolute inset-0 bg-subtle-grid pointer-events-none" />
        <div className="absolute -right-24 top-0 w-96 h-96 bg-[#004EA2]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-20">
          <Reveal className="max-w-3xl space-y-2.5 sm:space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F2B441]">
              <span className="w-6 sm:w-8 h-[2px] bg-[#E59A1A]" />
              <span>{t('contact.eyebrow')}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {t('contact.title')}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl">
              {t('contact.subtitle')}
            </p>
          </Reveal>
        </div>
      </section>

      {/* MAIN CONTACT GRID (2-Col Balanced on iPad md+ and Desktop lg+) */}
      <section className="bg-[#F7F9FC] py-10 sm:py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* LEFT: COMPANY INFO & MAP */}
            <Reveal className="md:col-span-5 space-y-5 sm:space-y-6">
              <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs">
                <div className="px-5 sm:px-6 py-3.5 sm:py-4 bg-[#0B254E] text-white">
                  <h2 className="font-display text-base sm:text-lg font-bold">
                    {t('contact.infoTitle')}
                  </h2>
                </div>

                <div className="p-5 sm:p-6 space-y-4 sm:space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#004EA2] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#0B254E]">
                        {t('contact.addressLabel')}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                        {companyInfo.address}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-100">
                    <div className="flex items-start gap-2">
                      <Phone className="w-4 h-4 text-[#004EA2] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-[11px] sm:text-xs font-semibold text-slate-500">
                          {t('contact.officePhoneLabel')}
                        </div>
                        <div className="font-sans tabular-nums text-xs sm:text-sm font-medium text-slate-800 mt-1 space-y-0.5">
                          {companyInfo.officePhones.map((p) => (
                            <div key={p}>{p}</div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Printer className="w-4 h-4 text-[#004EA2] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-[11px] sm:text-xs font-semibold text-slate-500">
                          {t('contact.faxLabel')}
                        </div>
                        <div className="font-sans tabular-nums text-xs sm:text-sm font-medium text-slate-800 mt-1">
                          {companyInfo.fax}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-3 border-t border-slate-100">
                    <Mail className="w-4 h-4 text-[#004EA2] shrink-0 mt-1" />
                    <div>
                      <div className="text-[11px] sm:text-xs font-semibold text-slate-500">
                        {t('contact.emailLabel')}
                      </div>
                      <a
                        href={`mailto:${companyInfo.email}`}
                        className="text-sm font-medium text-[#004EA2] hover:underline mt-0.5 inline-block break-all"
                      >
                        {companyInfo.email}
                      </a>
                    </div>
                  </div>

                  {/* Direct WhatsApp Hotlines */}
                  <div className="pt-4 border-t border-slate-200 space-y-2.5 sm:space-y-3">
                    <div className="text-xs font-semibold text-[#0B254E]">
                      {t('contact.hotlineLabel')}
                    </div>
                    <div className="space-y-2">
                      {companyInfo.hotlines.map((line) => (
                        <a
                          key={line.wa}
                          href={`https://wa.me/${line.wa}?text=${encodeURIComponent(
                            'Halo PT. Pilar Logam Perkasa, saya ingin berkonsultasi mengenai produk/layanan Anda.'
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="flex flex-wrap items-center justify-between gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 border border-slate-200 bg-[#F7F9FC] hover:border-[#004EA2] hover:bg-[#FEF6E4]/40 rounded-xl transition-all group"
                        >
                          <div className="flex items-center gap-2.5">
                            <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span className="font-sans tabular-nums text-sm font-semibold text-[#0B254E]">
                              {line.display}
                            </span>
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#004EA2]">
                            <span>{t('contact.whatsappBtn')}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Card */}
              <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs">
                <div className="px-4 sm:px-5 py-3 border-b border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#0B254E] truncate">
                    {t('contact.mapTitle')}
                  </span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${companyInfo.mapsQuery}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#004EA2] hover:underline shrink-0"
                  >
                    <span>{t('contact.openMaps')}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <div className="aspect-[16/10] bg-slate-100">
                  <iframe
                    title="PT. Pilar Logam Perkasa Location Map"
                    src={`https://maps.google.com/maps?q=${companyInfo.mapsQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </Reveal>

            {/* RIGHT: RFQ FORM */}
            <Reveal delay={0.08} className="md:col-span-7">
              <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-8 lg:p-10 shadow-xs">
                <div className="pb-5 sm:pb-6 border-b border-slate-100">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B254E]">
                    {t('contact.formTitle')}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    {t('contact.formSubtitle')}
                  </p>
                </div>

                {submittedRef ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-10 sm:py-12 text-center space-y-4"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-[#EDF2F7] text-[#004EA2] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B254E]">
                      {t('contact.successTitle')}
                    </h3>
                    <div className="font-sans tabular-nums text-xs font-semibold inline-block px-3.5 py-1.5 bg-[#FEF6E4] border border-[#F2B441]/50 text-[#0B254E] rounded-full">
                      REF: {submittedRef}
                    </div>
                    <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                      {t('contact.successDesc')}
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="px-5 py-2.5 text-sm font-semibold border border-slate-300 text-[#0B254E] hover:border-[#0B254E] rounded-lg cursor-pointer"
                      >
                        {t('contact.sendAnother')}
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="pt-5 sm:pt-6 space-y-4 sm:space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          {t('contact.name')} *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder={t('contact.namePh')}
                          className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 text-sm bg-[#F7F9FC] border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#004EA2] transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          {t('contact.company')} *
                        </label>
                        <input
                          type="text"
                          name="company"
                          required
                          value={form.company}
                          onChange={handleChange}
                          placeholder={t('contact.companyPh')}
                          className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 text-sm bg-[#F7F9FC] border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#004EA2] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          {t('contact.email')} *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder={t('contact.emailPh')}
                          className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 text-sm bg-[#F7F9FC] border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#004EA2] transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          {t('contact.phone')} *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={form.phone}
                          onChange={handleChange}
                          placeholder={t('contact.phonePh')}
                          className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 text-sm bg-[#F7F9FC] border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#004EA2] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          {t('contact.inquiryType')}
                        </label>
                        <select
                          name="inquiryType"
                          value={form.inquiryType}
                          onChange={handleChange}
                          className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 text-sm bg-[#F7F9FC] border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#004EA2] transition-colors"
                        >
                          <option value="goods">{t('contact.typeGoods')}</option>
                          <option value="services">{t('contact.typeServices')}</option>
                          <option value="general">{t('contact.typeGeneral')}</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          {t('contact.itemInterest')}
                        </label>
                        <input
                          type="text"
                          name="itemInterest"
                          value={form.itemInterest}
                          onChange={handleChange}
                          placeholder={t('contact.itemInterestPh')}
                          className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 text-sm bg-[#F7F9FC] border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#004EA2] transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {t('contact.message')} *
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        required
                        value={form.message}
                        onChange={handleChange}
                        placeholder={t('contact.messagePh')}
                        className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 text-sm bg-[#F7F9FC] border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#004EA2] transition-colors"
                      />
                    </div>

                    {errorMsg && (
                      <div className="text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-2.5 rounded-xl">
                        {errorMsg}
                      </div>
                    )}

                    <div className="pt-1">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold bg-[#0B254E] text-white hover:bg-[#004EA2] disabled:opacity-60 transition-colors rounded-xl cursor-pointer shadow-sm"
                      >
                        <Send className="w-4 h-4 text-[#F2B441]" />
                        <span>
                          {submitting ? t('contact.submitting') : t('contact.submit')}
                        </span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
