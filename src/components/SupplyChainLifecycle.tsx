import { useState } from 'react';
import { ArrowRight, FileText, MapPin } from 'lucide-react';
import { TranslationContent } from '../data/translations';

interface SupplyChainLifecycleProps {
  t: TranslationContent['lifecycleSection'];
  onRequestQuote: () => void;
}

export function SupplyChainLifecycle({
  t,
  onRequestQuote,
}: SupplyChainLifecycleProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const currentStage = t.stages[selectedIndex] ?? t.stages[0];

  return (
    <section id="supply-chain" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-10">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-2">
            {t.stages.map((stage, index) => {
              const isSelected = index === selectedIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border transition-colors flex items-center justify-between gap-4 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0A1A35] border-[#0A1A35] text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  <div className="min-w-0">
                    <div
                      className={`text-xs font-mono tabular-nums ${
                        isSelected ? 'text-sky-300' : 'text-sky-700'
                      }`}
                    >
                      {t.stageLabel} {stage.step} · {stage.turnaround}
                    </div>
                    <div className="text-sm sm:text-base font-bold mt-0.5 truncate">
                      {stage.title}
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? 'text-white' : 'text-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500 font-mono tabular-nums">
                  <span>
                    {t.progressLabel} {currentStage.step} {t.ofLabel}
                  </span>
                  <span>{currentStage.turnaround}</span>
                </div>
                <div className="grid grid-cols-6 gap-1.5">
                  {t.stages.map((s, idx) => (
                    <div
                      key={s.step}
                      className={`h-1.5 rounded-full transition-colors ${
                        idx <= selectedIndex ? 'bg-sky-700' : 'bg-slate-200'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                  <MapPin className="w-3.5 h-3.5 text-sky-700" />
                  <span>{currentStage.location}</span>
                </div>
                <h3 className="text-2xl font-bold text-[#0A1A35] tracking-tight">
                  {currentStage.step}. {currentStage.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {currentStage.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
                <div>
                  <h4 className="text-xs font-semibold text-[#0A1A35] mb-3">
                    {t.executionHeading}
                  </h4>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {currentStage.actions.map((action) => (
                      <li key={action} className="flex items-start gap-2">
                        <span className="text-sky-700 font-bold mt-0.5">·</span>
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-[#0A1A35] mb-3">
                    {t.docsHeading}
                  </h4>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {currentStage.documents.map((doc) => (
                      <li key={doc} className="flex items-start gap-2">
                        <FileText className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-slate-600">{t.footerNote}</div>
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0A1A35] hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.cta}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
