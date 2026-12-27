import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { EXECUTIVE_PROFILE } from '../data/companyData';
import { Language, TranslationContent } from '../data/translations';
import { YTLogo } from './YTLogo';

interface NavbarProps {
  lang: Language;
  t: TranslationContent['nav'];
  onChangeLang: (lang: Language) => void;
  onRequestQuote: () => void;
  onOpenAdmin: () => void;
}

export function Navbar({
  lang,
  t,
  onChangeLang,
  onRequestQuote,
  onOpenAdmin,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#home', label: t.home },
    { href: '#about', label: t.company },
    { href: '#services', label: t.services },
    { href: '#supply-chain', label: t.supplyChain },
    { href: '#contact', label: t.contact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
        <a
          href="#home"
          className="inline-flex items-center gap-3 text-base sm:text-lg font-bold tracking-tight text-[#0A1A35] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700 rounded"
        >
          <YTLogo variant="mark" className="h-10 sm:h-11 w-auto shrink-0" />
          <span>{EXECUTIVE_PROFILE.shortName}</span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#0A1A35] hover:underline underline-offset-4 decoration-sky-700/60 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700 rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestQuote}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#0A1A35] hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          >
            {t.requestQuote}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-[#0A1A35] hover:bg-slate-50 rounded-lg"
            >
              {link.label}
            </a>
          ))}

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                  lang === 'en' ? 'bg-white text-[#0A1A35] shadow-xs' : 'text-slate-600'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('ja')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                  lang === 'ja' ? 'bg-white text-[#0A1A35] shadow-xs' : 'text-slate-600'
                }`}
              >
                日本語
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin();
              }}
              className="px-3 py-2 text-xs font-semibold text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              {t.adminPortal}
            </button>
          </div>

          <div className="pt-1">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRequestQuote();
              }}
              className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#0A1A35] hover:bg-sky-800 rounded-lg transition-colors cursor-pointer"
            >
              {t.requestQuote}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
