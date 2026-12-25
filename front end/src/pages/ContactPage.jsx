import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Printer,
  Mail,
  MessageSquare,
  Send,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { companyInfo } from '../data/companyData';
import { submitInquiry } from '../services/api';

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
      setErrorMsg('Gagal mengirim permintaan. Silakan coba lagi atau hubungi WhatsApp kami.');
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
      {/* PAGE HEADER */}
      <section className="bg-[#091D3D] text-white border-b-4 border-[#E8A317] relative overflow-hidden">
        <div className="absolute inset-0 bg-industrial-grid pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-16">
          <div className="max-w-3xl space-y-3">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#F2B441]">
              {t('contact.eyebrow')}
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              {t('contact.title')}
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              {t('contact.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* MAIN CONTACT GRID */}
      <section className="bg-[#F6F8FA] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT: OFFICIAL COMPANY INFO & WHATSAPP HOTLINES */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-slate-200 rounded-sm overflow-hidden">
                <div className="px-6 py-4 bg-[#0F2F63] text-white">
                  <h2 className="font-display text-lg font-bold">
                    {t('contact.infoTitle')}
                  </h2>
                </div>

                <div className="p-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#004EA2] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#0F2F63]">
                        {t('contact.addressLabel')}
                      </div>
                      <p className="text-slate-600 mt-0.5 leading-relaxed">
                        {companyInfo.address}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                    <div className="flex items-start gap-2.5">
                      <Phone className="w-4 h-4 text-[#004EA2] shrink-0 mt-1" />
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          {t('contact.officePhoneLabel')}
                        </div>
                        <div className="font-mono text-xs text-slate-800 mt-1 space-y-0.5">
                          {companyInfo.officePhones.map((p) => (
                            <div key={p}>{p}</div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Printer className="w-4 h-4 text-[#004EA2] shrink-0 mt-1" />
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          {t('contact.faxLabel')}
                        </div>
                        <div className="font-mono text-xs text-slate-800 mt-1">
                          {companyInfo.fax}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-2 border-t border-slate-100">
                    <Mail className="w-4 h-4 text-[#004EA2] shrink-0 mt-1" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {t('contact.emailLabel')}
                      </div>
                      <a
                        href={`mailto:${companyInfo.email}`}
                        className="text-sm font-medium text-[#004EA2] hover:underline mt-0.5 inline-block"
                      >
                        {companyInfo.email}
                      </a>
                    </div>
                  </div>

                  {/* PLP THERMIQ Direct Sales Hotlines */}
                  <div className="pt-4 border-t border-slate-200 space-y-3">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#0F2F63]">
                      {t('contact.hotlineLabel')}
                    </div>
                    <div className="space-y-2.5">
                      {companyInfo.hotlines.map((line) => (
                        <a
                          key={line.wa}
                          href={`https://wa.me/${line.wa}?text=${encodeURIComponent(
                            'Halo PT. Pilar Logam Perkasa, saya ingin berkonsultasi mengenai produk/layanan Anda.'
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border border-slate-200 bg-[#F6F8FA] hover:border-[#0F2F63] hover:bg-[#FEF6E4]/50 rounded-sm transition-colors group"
                        >
                          <div className="flex items-center gap-2.5">
                            <MessageSquare className="w-4 h-4 text-[#0F2F63]" />
                            <span className="font-mono text-sm font-semibold text-[#0F2F63]">
                              {line.display}
                            </span>
                          </div>
                          <span className="text-xs font-semibold text-[#004EA2] group-hover:underline">
                            {t('contact.whatsappBtn')}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Embedded Map Card */}
              <div className="bg-white border border-slate-200 rounded-sm overflow-hidden">
                <div className="px-5 py-3 border-b border-slate-200 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0F2F63]">
                    {t('contact.mapTitle')}
                  </span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${companyInfo.mapsQuery}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#004EA2] hover:underline"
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
            </div>

            {/* RIGHT: RFQ FORM */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8">
                <div className="pb-6 border-b border-slate-200">
                  <h2 className="font-display text-2xl font-bold text-[#0F2F63]">
                    {t('contact.formTitle')}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    {t('contact.formSubtitle')}
                  </p>
                </div>

                {submittedRef ? (
                  <div className="py-10 text-center space-y-4">
                    <div className="w-12 h-12 rounded-sm bg-[#EBF1F7] text-[#004EA2] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#0F2F63]">
                      {t('contact.successTitle')}
                    </h3>
                    <div className="font-mono text-xs inline-block px-3 py-1 bg-[#FEF6E4] border border-[#F2B441]/50 text-[#0F2F63] rounded-[2px]">
                      REF: {submittedRef}
                    </div>
                    <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                      {t('contact.successDesc')}
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="px-5 py-2.5 text-sm font-semibold border border-slate-300 text-[#0F2F63] hover:border-[#0F2F63] rounded-sm cursor-pointer"
                      >
                        {t('contact.sendAnother')}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="pt-6 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                          {t('contact.name')} *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder={t('contact.namePh')}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#0F2F63] focus:ring-1 focus:ring-[#0F2F63]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                          {t('contact.company')} *
                        </label>
                        <input
                          type="text"
                          name="company"
                          required
                          value={form.company}
                          onChange={handleChange}
                          placeholder={t('contact.companyPh')}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#0F2F63] focus:ring-1 focus:ring-[#0F2F63]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                          {t('contact.email')} *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder={t('contact.emailPh')}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#0F2F63] focus:ring-1 focus:ring-[#0F2F63]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                          {t('contact.phone')} *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={form.phone}
                          onChange={handleChange}
                          placeholder={t('contact.phonePh')}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#0F2F63] focus:ring-1 focus:ring-[#0F2F63]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                          {t('contact.inquiryType')}
                        </label>
                        <select
                          name="inquiryType"
                          value={form.inquiryType}
                          onChange={handleChange}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm bg-white focus:outline-none focus:border-[#0F2F63] focus:ring-1 focus:ring-[#0F2F63]"
                        >
                          <option value="goods">{t('contact.typeGoods')}</option>
                          <option value="services">{t('contact.typeServices')}</option>
                          <option value="general">{t('contact.typeGeneral')}</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                          {t('contact.itemInterest')}
                        </label>
                        <input
                          type="text"
                          name="itemInterest"
                          value={form.itemInterest}
                          onChange={handleChange}
                          placeholder={t('contact.itemInterestPh')}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#0F2F63] focus:ring-1 focus:ring-[#0F2F63]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                        {t('contact.message')} *
                      </label>
                      <textarea
                        name="message"
                        rows={5}
                        required
                        value={form.message}
                        onChange={handleChange}
                        placeholder={t('contact.messagePh')}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-[#0F2F63] focus:ring-1 focus:ring-[#0F2F63]"
                      />
                    </div>

                    {errorMsg && (
                      <div className="text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-2.5 rounded-sm">
                        {errorMsg}
                      </div>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold bg-[#0F2F63] text-white hover:bg-[#004EA2] disabled:opacity-60 transition-colors rounded-sm cursor-pointer"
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
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
