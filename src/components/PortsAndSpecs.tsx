import { useState } from 'react';
import { Anchor, ArrowRight, Ship } from 'lucide-react';
import { TranslationContent } from '../data/translations';

interface PortsAndSpecsProps {
  t: TranslationContent['portsSection'];
  onSelectCorridorForQuote: (corridorRegion: string) => void;
}

export function PortsAndSpecs({
  t,
  onSelectCorridorForQuote,
}: PortsAndSpecsProps) {
  const [selectedCorridorId, setSelectedCorridorId] = useState(t.corridors[0].id);
  const activeCorridor =
    t.corridors.find((c) => c.id === selectedCorridorId) ?? t.corridors[0];

  return (
    <section id="ports" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div>
          <div className="max-w-2xl space-y-3 mb-8">
            <p className="text-xs font-semibold tracking-wide text-sky-700">
              {t.specsKicker}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0A1A35] text-balance">
              {t.specsHeading}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.specsIntro}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="bg-[#0A1A35] text-white text-xs font-semibold">
                    <th className="py-3.5 px-5">{t.tableHeaders.mode}</th>
                    <th className="py-3.5 px-5">{t.tableHeaders.capacity}</th>
                    <th className="py-3.5 px-5">{t.tableHeaders.cargo}</th>
                    <th className="py-3.5 px-5">{t.tableHeaders.securing}</th>
                    <th className="py-3.5 px-5">{t.tableHeaders.ports}</th>
                    <th className="py-3.5 px-5">{t.tableHeaders.transit}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {t.modes.map((spec) => (
                    <tr key={spec.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-5 font-bold text-[#0A1A35] whitespace-nowrap">
                        {spec.mode}
                      </td>
                      <td className="py-4 px-5 font-mono text-xs sm:text-sm text-slate-800 tabular-nums whitespace-nowrap">
                        {spec.capacity}
                      </td>
                      <td className="py-4 px-5 text-slate-600">{spec.cargoTypes}</td>
                      <td className="py-4 px-5 text-slate-600">{spec.securingMethod}</td>
                      <td className="py-4 px-5 text-slate-700 font-medium">
                        {spec.departurePorts}
                      </td>
                      <td className="py-4 px-5 font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                        {spec.transitWindow}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-sky-700 mb-2">
                <Anchor className="w-4 h-4" />
                <span>{t.departureKicker}</span>
              </div>
              <h3 className="text-xl font-bold text-[#0A1A35]">
                {t.departureHeading}
              </h3>
              <p className="text-sm text-slate-600 mt-1.5 mb-5">
                {t.departureIntro}
              </p>

              <div className="divide-y divide-slate-100 border-t border-b border-slate-100">
                {t.jpPorts.map((port) => (
                  <div
                    key={port.code}
                    className="py-3 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#0A1A35]">
                        {port.name}
                      </div>
                      <div className="text-xs text-slate-500">{port.region}</div>
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
                      {port.code}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-500 mt-4">{t.departureNote}</p>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
            <div className="space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-sky-700 mb-2">
                  <Ship className="w-4 h-4" />
                  <span>{t.corridorKicker}</span>
                </div>
                <h3 className="text-xl font-bold text-[#0A1A35]">
                  {t.corridorHeading}
                </h3>
                <p className="text-sm text-slate-600 mt-1.5">{t.corridorIntro}</p>
              </div>

              <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-lg">
                {t.corridors.map((corridor) => {
                  const isActive = corridor.id === activeCorridor.id;
                  return (
                    <button
                      key={corridor.id}
                      type="button"
                      onClick={() => setSelectedCorridorId(corridor.id)}
                      className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#0A1A35] shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {corridor.region}
                    </button>
                  );
                })}
              </div>

              <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h4 className="text-lg font-bold text-[#0A1A35]">
                    {activeCorridor.region}
                  </h4>
                  <span className="text-xs font-mono font-semibold text-sky-700 tabular-nums">
                    {t.transitPrefix} {activeCorridor.typicalTransit}
                  </span>
                </div>

                <div>
                  <div className="text-xs font-semibold text-slate-500 mb-2">
                    {t.dischargePortsLabel}
                  </div>
                  <div className="text-sm font-semibold text-[#0A1A35] leading-relaxed">
                    {activeCorridor.keyPorts.join(' · ')}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-200 text-sm">
                  <div>
                    <div className="text-xs text-slate-500">
                      {t.recommendedLabel}
                    </div>
                    <div className="font-semibold text-slate-900 mt-0.5">
                      {activeCorridor.primaryModes}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">
                      {t.complianceLabel}
                    </div>
                    <div className="text-slate-700 mt-0.5">{activeCorridor.notes}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-slate-600">{t.corridorFooterNote}</span>
              <button
                type="button"
                onClick={() => onSelectCorridorForQuote(activeCorridor.region)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-[#0A1A35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.corridorCtaPrefix ? `${t.corridorCtaPrefix} ` : ''}
                {activeCorridor.region} {t.corridorCtaSuffix}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
