import { useState } from 'react';
import { Anchor, ArrowRight, PackageCheck, ShieldCheck } from 'lucide-react';
import { EXECUTIVE_PROFILE } from '../data/companyData';
import { TranslationContent } from '../data/translations';
import { YTLogo } from './YTLogo';

interface CompanyOverviewProps {
  t: TranslationContent['overview'];
  onRequestQuote: () => void;
}

const DIVISION_ASSETS = [
  {
    image: '/src/assets/images/service_roro_terminal_1798370553624.jpg',
    alt: 'Export vehicles neatly staged at a paved bonded yard beside a RORO loading ramp',
    icon: Anchor,
  },
  {
    image: '/src/assets/images/service_container_loading_1798370552762.jpg',
    alt: 'Precision loading and lashing of vehicles inside a 40ft high-cube shipping container',
    icon: PackageCheck,
  },
  {
    image: '/src/assets/images/service_customs_operations_1798370553106.jpg',
    alt: 'Modern maritime logistics and customs operations office overlooking a container port',
    icon: ShieldCheck,
  },
];

export function CompanyOverview({ t, onRequestQuote }: CompanyOverviewProps) {
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  return (
    <section id="about" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-8 flex flex-col justify-between space-y-6 shadow-xs">
            <YTLogo variant="full" />

            <div className="pt-4 border-t border-slate-200 space-y-1.5 text-sm">
              <div className="font-bold text-[#0A1A35]">
                {EXECUTIVE_PROFILE.companyName}
              </div>
              <div className="text-slate-700 font-medium">{t.presidentLabel}</div>
              <div className="text-xs text-slate-500 font-mono tabular-nums pt-1">
                {EXECUTIVE_PROFILE.postalCode} {EXECUTIVE_PROFILE.address}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold tracking-wide text-sky-700">
              {t.kicker}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0A1A35] text-balance">
              {t.heading}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.p1}
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.p2}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A1A35] hover:text-sky-700 transition-colors cursor-pointer"
              >
                {t.ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#ports"
                className="text-sm font-medium text-slate-600 hover:text-[#0A1A35] underline underline-offset-4 transition-colors"
              >
                {t.ctaSecondary}
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.divisions.map((division, idx) => {
            const asset = DIVISION_ASSETS[idx];
            const Icon = asset.icon;
            const isFailed = failedImages[idx];
            return (
              <article
                key={division.title}
                className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-slate-200 overflow-hidden relative">
                  {!isFailed ? (
                    <img
                      src={asset.image}
                      alt={asset.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [idx]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#0A1A35] to-sky-800 flex flex-col items-center justify-center p-6 text-white text-center">
                      <Icon className="w-8 h-8 text-sky-300 mb-2" />
                      <span className="text-sm font-semibold">{division.title}</span>
                    </div>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <h3 className="text-lg font-bold text-[#0A1A35] tracking-tight">
                      {division.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {division.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
