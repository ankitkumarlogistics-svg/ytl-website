import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { LogisticsService, ServiceCategory } from '../data/companyData';
import { TranslationContent } from '../data/translations';

interface ServicesShowcaseProps {
  t: TranslationContent['servicesSection'];
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export function ServicesShowcase({
  t,
  onSelectServiceForQuote,
}: ServicesShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(null);

  const filteredServices =
    activeCategory === 'all'
      ? t.items
      : t.items.filter((s) => s.category === activeCategory);

  const toggleExpand = (service: LogisticsService) => {
    setExpandedServiceId((prev) => (prev === service.id ? null : service.id));
  };

  return (
    <section id="services" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wide text-sky-700">
              {t.kicker}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0A1A35] text-balance">
              {t.heading}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.intro}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter logistics services by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto"
          >
            {t.categories.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#0A1A35] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const isFeatured = activeCategory === 'all' && service.featured;
            const isExpanded = expandedServiceId === service.id;

            return (
              <article
                key={service.id}
                className={`bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-slate-300 ${
                  isFeatured ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-slate-500 mb-3">
                    <span className="font-mono font-semibold text-sky-700 tabular-nums">
                      {t.servicePrefix} {service.number}
                    </span>
                    <span>{service.categoryLabel}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#0A1A35] tracking-tight">
                    {service.number}. {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {service.summary}
                  </p>

                  <ul
                    className={`mt-5 pt-5 border-t border-slate-100 grid gap-2.5 ${
                      isFeatured ? 'sm:grid-cols-2' : 'grid-cols-1'
                    }`}
                  >
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-snug"
                      >
                        <Check className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => toggleExpand(service)}
                    className="text-xs font-medium text-slate-600 hover:text-[#0A1A35] transition-colors cursor-pointer"
                  >
                    {isExpanded ? t.hideNote : t.viewNote}
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectServiceForQuote(service.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-[#0A1A35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.requestQuote}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-slate-100 text-xs text-slate-700 bg-slate-50 rounded-lg p-3">
                    <span className="font-semibold text-[#0A1A35]">
                      {t.scopeLabel}{' '}
                    </span>
                    {service.operationalNote}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
