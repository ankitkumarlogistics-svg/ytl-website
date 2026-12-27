import { useEffect, useState } from 'react';
import { AdminPortalModal } from './components/AdminPortalModal';
import { CompanyOverview } from './components/CompanyOverview';
import { ContactAndQuote } from './components/ContactAndQuote';
import { CorporateHero } from './components/CorporateHero';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PortsAndSpecs } from './components/PortsAndSpecs';
import { ServicesShowcase } from './components/ServicesShowcase';
import { SupplyChainLifecycle } from './components/SupplyChainLifecycle';
import { Language, TRANSLATIONS } from './data/translations';
import { loadInquiries, QuoteInquiry } from './utils/inquiryStore';

const LANG_STORAGE_KEY = 'ytl_lang_v1';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'ja' ? 'ja' : 'en';
    } catch {
      return 'en';
    }
  });
  const [inquiries, setInquiries] = useState<QuoteInquiry[]>(() => loadInquiries());
  const [adminOpen, setAdminOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');
  const [preselectedCorridor, setPreselectedCorridor] = useState('');

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = lang;
  }, [lang]);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceForQuote = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    scrollToContact();
  };

  const handleSelectCorridorForQuote = (corridorRegion: string) => {
    setPreselectedCorridor(corridorRegion);
    scrollToContact();
  };

  const handleInquiryCreated = (created: QuoteInquiry) => {
    setInquiries((prev) => [created, ...prev]);
  };

  const openInquiriesCount = inquiries.filter((i) => i.status !== 'closed').length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        lang={lang}
        t={t.nav}
        onChangeLang={setLang}
        onRequestQuote={scrollToContact}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <main className="flex-1">
        <CorporateHero
          lang={lang}
          t={t.hero}
          adminLabel={t.nav.adminPortal}
          openCount={openInquiriesCount}
          onChangeLang={setLang}
          onRequestQuote={scrollToContact}
          onOpenAdmin={() => setAdminOpen(true)}
        />

        <CompanyOverview t={t.overview} onRequestQuote={scrollToContact} />

        <ServicesShowcase
          t={t.servicesSection}
          onSelectServiceForQuote={handleSelectServiceForQuote}
        />

        <SupplyChainLifecycle
          t={t.lifecycleSection}
          onRequestQuote={scrollToContact}
        />

        <PortsAndSpecs
          t={t.portsSection}
          onSelectCorridorForQuote={handleSelectCorridorForQuote}
        />

        <ContactAndQuote
          t={t.contactSection}
          servicesList={t.servicesSection.items}
          preselectedService={preselectedService}
          preselectedCorridor={preselectedCorridor}
          onInquiryCreated={handleInquiryCreated}
        />
      </main>

      <Footer
        lang={lang}
        tNav={t.nav}
        tFooter={t.footer}
        onChangeLang={setLang}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <AdminPortalModal
        open={adminOpen}
        t={t.admin}
        inquiries={inquiries}
        onInquiriesChange={setInquiries}
        onClose={() => setAdminOpen(false)}
      />
    </div>
  );
}
