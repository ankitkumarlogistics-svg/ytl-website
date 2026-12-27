import { EXECUTIVE_PROFILE } from '../data/companyData';
import { Language, TranslationContent } from '../data/translations';
import { YTLogo } from './YTLogo';

interface FooterProps {
  lang: Language;
  tNav: TranslationContent['nav'];
  tFooter: TranslationContent['footer'];
  onChangeLang: (lang: Language) => void;
  onOpenAdmin: () => void;
}

export function Footer({
  lang,
  tNav,
  tFooter,
  onChangeLang,
  onOpenAdmin,
}: FooterProps) {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="inline-flex items-center gap-4">
          <YTLogo variant="mark" className="h-12 w-auto shrink-0" />
          <div>
            <div className="text-base font-bold text-[#0A1A35]">
              {EXECUTIVE_PROFILE.companyName}
            </div>
            <div className="text-xs text-slate-600 mt-0.5">
              {EXECUTIVE_PROFILE.postalCode} {EXECUTIVE_PROFILE.address}
            </div>
          </div>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600"
        >
          <a href="#home" className="hover:text-[#0A1A35] transition-colors">
            {tNav.home}
          </a>
          <a href="#about" className="hover:text-[#0A1A35] transition-colors">
            {tNav.company}
          </a>
          <a href="#services" className="hover:text-[#0A1A35] transition-colors">
            {tNav.services}
          </a>
          <a href="#supply-chain" className="hover:text-[#0A1A35] transition-colors">
            {tNav.supplyChain}
          </a>
          <a href="#ports" className="hover:text-[#0A1A35] transition-colors">
            {tNav.ports}
          </a>
          <a href="#contact" className="hover:text-[#0A1A35] transition-colors">
            {tNav.contact}
          </a>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="text-sky-700 hover:text-[#0A1A35] font-semibold transition-colors cursor-pointer"
          >
            {tNav.adminPortal}
          </button>
          <button
            type="button"
            onClick={() => onChangeLang(lang === 'en' ? 'ja' : 'en')}
            className="text-slate-700 hover:text-[#0A1A35] font-semibold transition-colors cursor-pointer"
          >
            {lang === 'en' ? '日本語' : 'English'}
          </button>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
        <span>
          © {new Date().getFullYear()} {EXECUTIVE_PROFILE.companyName} {tFooter.rights}
        </span>
        <span className="font-mono tabular-nums">
          Tel {EXECUTIVE_PROFILE.tel} · Fax {EXECUTIVE_PROFILE.fax} ·{' '}
          {EXECUTIVE_PROFILE.email}
        </span>
      </div>
    </footer>
  );
}
