import { useState } from 'react';
import { ArrowRight, Globe, Lock, Ship } from 'lucide-react';
import { EXECUTIVE_PROFILE } from '../data/companyData';
import { Language, TranslationContent } from '../data/translations';

interface CorporateHeroProps {
  lang: Language;
  t: TranslationContent['hero'];
  adminLabel: string;
  openCount: number;
  onChangeLang: (lang: Language) => void;
  onRequestQuote: () => void;
  onOpenAdmin: () => void;
}

const HERO_IMAGE = '/src/assets/images/hero_maritime_port_1798370552116.jpg';

export function CorporateHero({
  lang,
  t,
  adminLabel,
  openCount,
  onChangeLang,
  onRequestQuote,
  onOpenAdmin,
}: CorporateHeroProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="home" className="bg-white border-b border-slate-200">
      {/* Above-the-fold Utility Strip: Bilingual Switcher & Admin Access */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-600">
            <span className="font-semibold text-[#0A1A35]">
              {EXECUTIVE_PROFILE.companyName}
            </span>
            <span aria-hidden="true">·</span>
            <span>{EXECUTIVE_PROFILE.cityRegion}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <a
              href={`tel:${EXECUTIVE_PROFILE.mobile.replace(/[^+\d]/g, '')}`}
              className="hidden sm:inline font-mono tabular-nums hover:text-[#0A1A35]"
            >
              {EXECUTIVE_PROFILE.mobile}
            </a>
          </div>

          <div className="flex items-center gap-3">
            <div
              role="group"
              aria-label="Language Selector"
              className="inline-flex items-center gap-1 p-0.5 bg-slate-200/80 rounded-md"
            >
              <Globe className="w-3.5 h-3.5 text-slate-600 ml-1.5 mr-0.5" />
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'en'
                    ? 'bg-white text-[#0A1A35] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('ja')}
                className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'ja'
                    ? 'bg-white text-[#0A1A35] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                日本語
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0A1A35] bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5 text-sky-700" />
              <span>{adminLabel}</span>
              {openCount > 0 && (
                <span className="font-mono tabular-nums text-sky-700">
                  ({openCount})
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Full-width Cinematic Port & Vessel Hero */}
      <div className="relative bg-[#0A1A35] text-white overflow-hidden">
        {!heroImgFailed ? (
          <img
            src={HERO_IMAGE}
            alt="Yokohama international vehicle export terminal with RORO car carrier and container vessels"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#061224] via-[#0A1A35] to-[#0369A1]" />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#061224]/95 via-[#0A1A35]/84 to-[#0A1A35]/40"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <div className="max-w-2xl space-y-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-sky-200">
              <span>{EXECUTIVE_PROFILE.companyName}</span>
              <span aria-hidden="true">·</span>
              <span>{EXECUTIVE_PROFILE.cityRegion}</span>
            </div>

            <h1
              className="font-bold tracking-tight text-white text-balance leading-[1.1]"
              style={{ fontSize: 'clamp(2.15rem, 4vw, 3.6rem)' }}
            >
              {t.headline}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              {t.subheadline}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0A1A35] bg-white hover:bg-sky-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {t.primaryCta}
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Ship className="w-4 h-4 text-sky-300" />
                {t.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Operational Capabilities Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-xl bg-white divide-y sm:divide-y-0 sm:divide-x divide-slate-200 overflow-hidden">
          {t.metrics.map((metric) => (
            <div key={metric.label} className="p-5 sm:p-6">
              <div className="text-xl sm:text-2xl font-bold tracking-tight text-[#0A1A35] tabular-nums">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-slate-900 mt-1">
                {metric.label}
              </div>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
