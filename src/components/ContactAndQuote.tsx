import { FormEvent, useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Globe,
  IdCard,
  Mail,
  MapPin,
  Phone,
  Printer,
  Send,
  Smartphone,
} from 'lucide-react';
import { EXECUTIVE_PROFILE } from '../data/companyData';
import { TranslationContent } from '../data/translations';
import { downloadBusinessCardImage } from '../utils/businessCardExport';
import { createInquiry, QuoteInquiry } from '../utils/inquiryStore';
import { downloadVCard } from '../utils/vcard';
import { YTLogo } from './YTLogo';

interface ContactAndQuoteProps {
  t: TranslationContent['contactSection'];
  servicesList: TranslationContent['servicesSection']['items'];
  preselectedService: string;
  preselectedCorridor: string;
  onInquiryCreated: (inquiry: QuoteInquiry) => void;
}

interface QuoteFormState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  shippingMode: string;
  originLocation: string;
  destinationPort: string;
  vehicleCount: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  destinationPort?: string;
}

export function ContactAndQuote({
  t,
  servicesList,
  preselectedService,
  preselectedCorridor,
  onInquiryCreated,
}: ContactAndQuoteProps) {
  const [form, setForm] = useState<QuoteFormState>({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    service: servicesList[2]?.title ?? servicesList[0].title,
    shippingMode: t.shippingModeOptions[0],
    originLocation: 'Bando Yard / Kanto Auctions',
    destinationPort: '',
    vehicleCount: '1',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [savedInquiry, setSavedInquiry] = useState<QuoteInquiry | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [downloadingCard, setDownloadingCard] = useState(false);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      service: preselectedService || servicesList[2]?.title || servicesList[0].title,
      shippingMode: t.shippingModeOptions[0],
    }));
  }, [servicesList, t.shippingModeOptions, preselectedService]);

  useEffect(() => {
    if (preselectedCorridor) {
      setForm((prev) => ({ ...prev, destinationPort: preselectedCorridor }));
      setSavedInquiry(null);
    }
  }, [preselectedCorridor]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = t.errors.fullName;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = t.errors.email;
    }
    if (!form.phone.trim() || form.phone.trim().length < 6) {
      nextErrors.phone = t.errors.phone;
    }
    if (!form.destinationPort.trim()) {
      nextErrors.destinationPort = t.errors.destination;
    }
    return nextErrors;
  };

  const buildSummaryText = (inquiry: QuoteInquiry): string => {
    return [
      `FREIGHT & LOGISTICS QUOTE REQUEST — ${EXECUTIVE_PROFILE.companyName}`,
      `Reference ID: ${inquiry.id}`,
      `Attn: ${EXECUTIVE_PROFILE.fullName} (${EXECUTIVE_PROFILE.title})`,
      '',
      `Client Name: ${inquiry.fullName}`,
      inquiry.company ? `Company: ${inquiry.company}` : null,
      `Email: ${inquiry.email}`,
      `Phone / WhatsApp: ${inquiry.phone}`,
      `Primary Service: ${inquiry.service}`,
      `Shipping Mode: ${inquiry.shippingMode}`,
      `Origin / Auction: ${inquiry.originLocation}`,
      `Destination Port / Country: ${inquiry.destinationPort}`,
      `Vehicle / Unit Count: ${inquiry.vehicleCount}`,
      inquiry.notes ? `Additional Notes: ${inquiry.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    const created = createInquiry({
      fullName: form.fullName.trim(),
      company: form.company.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      service: form.service,
      shippingMode: form.shippingMode,
      originLocation: form.originLocation.trim(),
      destinationPort: form.destinationPort.trim(),
      vehicleCount: form.vehicleCount.trim() || '1',
      notes: form.notes.trim(),
    });
    onInquiryCreated(created);
    setSavedInquiry(created);
    setForm((prev) => ({
      ...prev,
      fullName: '',
      company: '',
      email: '',
      phone: '',
      destinationPort: '',
      vehicleCount: '1',
      notes: '',
    }));
  };

  const handleDownloadCard = async () => {
    setDownloadingCard(true);
    try {
      await downloadBusinessCardImage();
    } finally {
      setDownloadingCard(false);
    }
  };

  const summaryText = savedInquiry ? buildSummaryText(savedInquiry) : '';

  const handleCopySummary = async () => {
    if (!summaryText) return;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(false);
    }
  };

  const mailtoHref = savedInquiry
    ? `mailto:${EXECUTIVE_PROFILE.email}?subject=${encodeURIComponent(
        `[${savedInquiry.id}] Freight Quote Request — ${savedInquiry.destinationPort}`
      )}&body=${encodeURIComponent(summaryText)}`
    : `mailto:${EXECUTIVE_PROFILE.email}`;

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Corporate Headquarters & Executive Contact */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#0A1A35] text-white rounded-xl p-6 sm:p-8">
            <div className="space-y-6">
              <div className="space-y-4">
                <YTLogo variant="full" onDark />
                <div className="pt-4 border-t border-white/15 flex items-center justify-between text-sm">
                  <span className="font-semibold text-white">
                    {EXECUTIVE_PROFILE.fullName}
                  </span>
                  <span className="text-sky-300 font-medium">{t.titleLabel}</span>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Smartphone className="w-4 h-4 text-sky-300 mt-1 shrink-0" />
                  <div>
                    <div className="text-xs text-slate-300">{t.mobileLabel}</div>
                    <a
                      href={`tel:${EXECUTIVE_PROFILE.mobile.replace(/[^+\d]/g, '')}`}
                      className="font-mono font-semibold text-white hover:text-sky-300 tabular-nums transition-colors"
                    >
                      {EXECUTIVE_PROFILE.mobile}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-sky-300 mt-1 shrink-0" />
                  <div>
                    <div className="text-xs text-slate-300">{t.telLabel}</div>
                    <a
                      href={`tel:${EXECUTIVE_PROFILE.tel.replace(/[^+\d]/g, '')}`}
                      className="font-mono font-semibold text-white hover:text-sky-300 tabular-nums transition-colors"
                    >
                      {EXECUTIVE_PROFILE.tel}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Printer className="w-4 h-4 text-sky-300 mt-1 shrink-0" />
                  <div>
                    <div className="text-xs text-slate-300">{t.faxLabel}</div>
                    <div className="font-mono font-semibold text-white tabular-nums">
                      {EXECUTIVE_PROFILE.fax}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-sky-300 mt-1 shrink-0" />
                  <div>
                    <div className="text-xs text-slate-300">{t.emailLabel}</div>
                    <a
                      href={`mailto:${EXECUTIVE_PROFILE.email}`}
                      className="font-mono font-semibold text-white hover:text-sky-300 break-all transition-colors"
                    >
                      {EXECUTIVE_PROFILE.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="w-4 h-4 text-sky-300 mt-1 shrink-0" />
                  <div>
                    <div className="text-xs text-slate-300">{t.websiteLabel}</div>
                    <a
                      href={EXECUTIVE_PROFILE.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono font-semibold text-white hover:text-sky-300 transition-colors"
                    >
                      {EXECUTIVE_PROFILE.websiteDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-sky-300 mt-1 shrink-0" />
                  <div>
                    <div className="text-xs text-slate-300">{t.addressLabel}</div>
                    <div className="text-slate-100 leading-relaxed">
                      {EXECUTIVE_PROFILE.postalCode}
                      <br />
                      {EXECUTIVE_PROFILE.address}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 space-y-2.5">
              <button
                type="button"
                disabled={downloadingCard}
                onClick={handleDownloadCard}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0A1A35] bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap cursor-pointer disabled:opacity-70"
              >
                <IdCard className="w-4 h-4" />
                {downloadingCard ? t.downloadingCard : t.downloadCardBtn}
              </button>

              <button
                type="button"
                onClick={downloadVCard}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white border border-white/25 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                {t.downloadVcfBtn}
              </button>
            </div>
          </div>

          {/* Right Column: Freight & Service Quote Request Form */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1A35] tracking-tight">
                {t.formHeading}
              </h2>
              <p className="text-sm text-slate-600 mt-1.5 mb-6">{t.formIntro}</p>

              {savedInquiry ? (
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                  <div className="space-y-1">
                    <div className="text-xs font-mono font-semibold text-sky-700 tabular-nums">
                      {t.referenceLabel} {savedInquiry.id}
                    </div>
                    <div className="text-lg font-bold text-[#0A1A35]">
                      {t.successTitle}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600">
                      {t.successSubtitle}
                    </p>
                  </div>

                  <pre className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed">
                    {summaryText}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0A1A35] hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap"
                    >
                      <Send className="w-4 h-4" />
                      {t.sendEmailBtn} {EXECUTIVE_PROFILE.email}
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="w-4 h-4 text-sky-700" />
                          {t.copiedLabel}
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          {t.copySummaryBtn}
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSavedInquiry(null)}
                      className="px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-[#0A1A35] cursor-pointer"
                    >
                      {t.newInquiryBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="quote-name"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        {t.labels.fullName}
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, fullName: e.target.value }))
                        }
                        placeholder={t.placeholders.fullName}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-700"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-700 mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-company"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        {t.labels.company}
                      </label>
                      <input
                        id="quote-company"
                        type="text"
                        value={form.company}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, company: e.target.value }))
                        }
                        placeholder={t.placeholders.company}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="quote-email"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        {t.labels.email}
                      </label>
                      <input
                        id="quote-email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder={t.placeholders.email}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-700"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-700 mt-1">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-phone"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        {t.labels.phone}
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        placeholder={t.placeholders.phone}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-700"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-700 mt-1">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="quote-service"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        {t.labels.service}
                      </label>
                      <select
                        id="quote-service"
                        value={form.service}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, service: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-700"
                      >
                        {servicesList.map((svc) => (
                          <option key={svc.id} value={svc.title}>
                            {svc.number}. {svc.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-mode"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        {t.labels.shippingMode}
                      </label>
                      <select
                        id="quote-mode"
                        value={form.shippingMode}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            shippingMode: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-700"
                      >
                        {t.shippingModeOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="quote-origin"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        {t.labels.origin}
                      </label>
                      <input
                        id="quote-origin"
                        type="text"
                        value={form.originLocation}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            originLocation: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-700"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="quote-destination"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        {t.labels.destination}
                      </label>
                      <input
                        id="quote-destination"
                        type="text"
                        value={form.destinationPort}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            destinationPort: e.target.value,
                          }))
                        }
                        placeholder={t.placeholders.destination}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-700"
                      />
                      {errors.destinationPort && (
                        <p className="text-xs text-red-700 mt-1">
                          {errors.destinationPort}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-units"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        {t.labels.units}
                      </label>
                      <input
                        id="quote-units"
                        type="number"
                        min={1}
                        value={form.vehicleCount}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            vehicleCount: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg font-mono tabular-nums focus:outline-none focus:border-sky-700"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-notes"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {t.labels.notes}
                    </label>
                    <textarea
                      id="quote-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, notes: e.target.value }))
                      }
                      placeholder={t.placeholders.notes}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-700"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-slate-500">
                      {t.routeNote} {EXECUTIVE_PROFILE.email}
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0A1A35] hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {t.submitBtn}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
