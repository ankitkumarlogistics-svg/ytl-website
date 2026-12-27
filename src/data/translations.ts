import {
  LifecycleStage,
  LogisticsService,
  ServiceCategory,
  ShippingModeSpec,
  TradeCorridor,
} from './companyData';

export type Language = 'en' | 'ja';

export interface TranslationContent {
  nav: {
    home: string;
    company: string;
    services: string;
    supplyChain: string;
    ports: string;
    contact: string;
    requestQuote: string;
    adminPortal: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: {
      value: string;
      label: string;
      detail: string;
    }[];
  };
  overview: {
    kicker: string;
    heading: string;
    p1: string;
    p2: string;
    ctaPrimary: string;
    ctaSecondary: string;
    presidentLabel: string;
    divisions: {
      title: string;
      description: string;
    }[];
  };
  servicesSection: {
    kicker: string;
    heading: string;
    intro: string;
    categories: { id: ServiceCategory; label: string }[];
    servicePrefix: string;
    viewNote: string;
    hideNote: string;
    scopeLabel: string;
    requestQuote: string;
    items: LogisticsService[];
  };
  lifecycleSection: {
    kicker: string;
    heading: string;
    intro: string;
    stageLabel: string;
    progressLabel: string;
    ofLabel: string;
    executionHeading: string;
    docsHeading: string;
    footerNote: string;
    cta: string;
    stages: LifecycleStage[];
  };
  portsSection: {
    specsKicker: string;
    specsHeading: string;
    specsIntro: string;
    tableHeaders: {
      mode: string;
      capacity: string;
      cargo: string;
      securing: string;
      ports: string;
      transit: string;
    };
    modes: ShippingModeSpec[];
    departureKicker: string;
    departureHeading: string;
    departureIntro: string;
    departureNote: string;
    jpPorts: { name: string; code: string; region: string }[];
    corridorKicker: string;
    corridorHeading: string;
    corridorIntro: string;
    transitPrefix: string;
    dischargePortsLabel: string;
    recommendedLabel: string;
    complianceLabel: string;
    corridorFooterNote: string;
    corridorCtaPrefix: string;
    corridorCtaSuffix: string;
    corridors: TradeCorridor[];
  };
  contactSection: {
    titleLabel: string;
    mobileLabel: string;
    telLabel: string;
    faxLabel: string;
    emailLabel: string;
    websiteLabel: string;
    addressLabel: string;
    downloadCardBtn: string;
    downloadVcfBtn: string;
    downloadingCard: string;
    formHeading: string;
    formIntro: string;
    labels: {
      fullName: string;
      company: string;
      email: string;
      phone: string;
      service: string;
      shippingMode: string;
      origin: string;
      destination: string;
      units: string;
      notes: string;
    };
    placeholders: {
      fullName: string;
      company: string;
      email: string;
      phone: string;
      destination: string;
      notes: string;
    };
    errors: {
      fullName: string;
      email: string;
      phone: string;
      destination: string;
    };
    shippingModeOptions: string[];
    submitBtn: string;
    routeNote: string;
    successTitle: string;
    successSubtitle: string;
    referenceLabel: string;
    sendEmailBtn: string;
    copySummaryBtn: string;
    copiedLabel: string;
    newInquiryBtn: string;
  };
  admin: {
    openPortalBtn: string;
    loginTitle: string;
    loginSubtitle: string;
    usernameLabel: string;
    usernamePlaceholder: string;
    passcodeLabel: string;
    passcodePlaceholder: string;
    loginBtn: string;
    loginError: string;
    dashboardTitle: string;
    dashboardSubtitle: string;
    logoutBtn: string;
    closeBtn: string;
    exportCsvBtn: string;
    settingsBtn: string;
    stats: {
      total: string;
      open: string;
      inProgress: string;
      closed: string;
    };
    filterTabs: {
      all: string;
      open: string;
      in_progress: string;
      closed: string;
    };
    searchPlaceholder: string;
    emptyState: string;
    statusLabels: {
      open: string;
      in_progress: string;
      closed: string;
    };
    actions: {
      closeInquiry: string;
      reopenInquiry: string;
      markInProgress: string;
      saveNotes: string;
      savedNotes: string;
      deleteInquiry: string;
      confirmDelete: string;
      cancelDelete: string;
      replyEmail: string;
    };
    detailLabels: {
      client: string;
      route: string;
      service: string;
      units: string;
      notes: string;
      adminNotes: string;
      quoteRef: string;
      submittedAt: string;
    };
    settingsPanel: {
      title: string;
      newUsernameLabel: string;
      newPasscodeLabel: string;
      newPasscodePlaceholder: string;
      updatePasscodeBtn: string;
      passcodeUpdated: string;
    };
  };
  footer: {
    rights: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    nav: {
      home: 'Home',
      company: 'Company',
      services: 'Services',
      supplyChain: 'Supply Chain',
      ports: 'Ports & Specs',
      contact: 'Contact',
      requestQuote: 'Request Quote',
      adminPortal: 'Admin Portal',
    },
    hero: {
      headline: 'Global Vehicle Shipping & Supply Chain Logistics from Japan',
      subheadline:
        'End-to-end vehicle export operations—from nationwide auction pickup and our Bando-shi bonded yard to RORO, container packing, PCC ocean freight, pre-export inspection, and licensed customs clearance.',
      primaryCta: 'Request Freight Quote',
      secondaryCta: 'Explore All Services',
      metrics: [
        {
          value: '100+',
          label: 'Japanese Auto Auctions',
          detail: 'Direct nationwide trunking from USS, TAA, HAA, CAA, and JU',
        },
        {
          value: 'Bando-shi',
          label: 'Bonded Export Yard',
          detail: 'Dedicated Sakasai terminal for intake, photography, and staging',
        },
        {
          value: '3 Modes',
          label: 'Global Ocean Freight',
          detail: 'RORO vessels, FCL/LCL containers, and Pure Car Carriers',
        },
        {
          value: 'Licensed',
          label: 'Customs & Inspection',
          detail: 'Export deregistration, customs clearance, JEVIC & JAAI coordination',
        },
      ],
    },
    overview: {
      kicker: 'Corporate Profile & Operating Standards',
      heading: 'Integrated Japanese Vehicle Export & Maritime Supply Chain Partner',
      p1: 'Headquartered in Bando-shi, Ibaraki—strategically positioned within Japan’s Kanto export corridor—Yokohama Trading & Logistics Co., Ltd. supports international auto dealers, fleet importers, and commercial buyers with the complete operational suite of modern vehicle logistics.',
      p2: 'From the moment a unit clears auction, our operations team handles carrier dispatch, yard intake photography, export deregistration, mandatory pre-shipment inspections, customs brokerage, and ocean freight booking with single-point accountability.',
      ctaPrimary: 'Partner With Our Export Team',
      ctaSecondary: 'View Port Coverage & Vessel Specs',
      presidentLabel: 'Muhammad Fareed · President',
      divisions: [
        {
          title: 'Auction Trunking & Bonded Yard',
          description:
            'Direct inland haulage from Japanese auto auctions into our Sakasai, Bando-shi yard for 30-point intake inspection, photo logging, and staging.',
        },
        {
          title: 'RORO, Container & PCC Ocean Freight',
          description:
            'Scheduled RORO vessel allocations, engineered 20ft and 40ft High-Cube multi-car container racking, and Pure Car Carrier bookings.',
        },
        {
          title: 'Licensed Customs & Inspection Desk',
          description:
            'Export deregistration, NACCS customs brokerage, Bill of Lading issuance, and JEVIC, JAAI, QISJ, and radiation compliance.',
        },
      ],
    },
    servicesSection: {
      kicker: 'End-to-End Logistics & Supply Chain Capabilities',
      heading: 'Every Vehicle Export Service Under One Roof',
      intro:
        'Our complete vehicle logistics portfolio covers every stage of international automotive trade—from domestic auction pickup and bonded yard handling to licensed customs clearance and global ocean freight delivery.',
      categories: [
        { id: 'all', label: 'All Services' },
        { id: 'domestic', label: 'Domestic & Yard' },
        { id: 'ocean', label: 'Ocean Freight' },
        { id: 'compliance', label: 'Customs & Compliance' },
        { id: 'digital', label: 'Digital Operations' },
      ],
      servicePrefix: 'Service',
      viewNote: 'View Operational Note',
      hideNote: 'Hide Operational Note',
      scopeLabel: 'Operational Scope:',
      requestQuote: 'Request Quote',
      items: [
        {
          id: 'auction-trunking',
          number: '01',
          title: 'Auction Pickup & Inland Trunking',
          category: 'domestic',
          categoryLabel: 'Domestic & Yard',
          featured: true,
          summary:
            'Prompt inland vehicle collection from auction houses, dealer lots, and private sellers across Japan directly to our Bando bonded yard or departure ports.',
          deliverables: [
            'Nationwide carrier dispatch covering USS, TAA, HAA, CAA, ARENA, and JU auctions',
            'Single-unit flatbeds and multi-car trailer haulage for fleet buyers',
            'Non-runner, forklift-assist, and heavy machinery low-bed transport',
            'Gate-out verification with auction sheet and chassis number matching',
          ],
          operationalNote: '24–72 hr standard pickup dispatch from Kanto & regional auctions',
        },
        {
          id: 'bonded-yard',
          number: '02',
          title: 'Bonded Yard & Terminal Management',
          category: 'domestic',
          categoryLabel: 'Domestic & Yard',
          summary:
            'Secure storage, systematic stock control, and pre-export preparation at our Sakasai facility in Bando-shi, Ibaraki.',
          deliverables: [
            '30-point arrival inspection and high-resolution yard photo sets',
            'Real-time stock inventory tracking by chassis and booking reference',
            'High-pressure marine underbody wash and interior biosecurity cleaning',
            'Battery care, tire checks, and secure key-vault custody until port call',
          ],
          operationalNote: 'Located at 2833-165 Sakasai, Bando-shi, Ibaraki (〒306-0501)',
        },
        {
          id: 'roro-shipping',
          number: '03',
          title: 'RORO (Roll-on / Roll-off) Ocean Freight',
          category: 'ocean',
          categoryLabel: 'Ocean Freight',
          featured: true,
          summary:
            'Cost-effective, scheduled roll-on/roll-off vessel space from major Japanese terminals to global destination ports with minimal handling risk.',
          deliverables: [
            'Direct allocations on major RORO carriers out of Yokohama, Kawasaki, Osaka, Kobe, and Nagoya',
            'Support for passenger sedans, SUVs, vans, trucks, buses, and self-propelled machinery',
            'Port shuttle transfer from Bando yard to vessel berth prior to cutoff',
            'Priority booking management to avoid roll-overs during peak sailings',
          ],
          operationalNote: 'Weekly and bi-weekly sailings across 50+ international destination ports',
        },
        {
          id: 'container-packing',
          number: '04',
          title: 'Container Shipping & Precision Packing',
          category: 'ocean',
          categoryLabel: 'Ocean Freight',
          summary:
            'Dedicated 20ft and 40ft High-Cube FCL container loading with engineered steel racking, lashing, and mixed cargo consolidation.',
          deliverables: [
            '2-to-5 vehicle loading configurations inside 40ft High-Cube containers',
            'Custom wooden blocking, ratchet strapping, and steel frame stacking',
            'Co-loading of spare parts, engines, tires, and nose-cuts alongside whole vehicles',
            'Full container loading photo report and container seal verification',
          ],
          operationalNote: 'Ideal for multi-unit dealer shipments, salvage cuts, and high-value stock',
        },
        {
          id: 'pcc-heavy',
          number: '05',
          title: 'PCC (Pure Car Carrier) & Heavy Equipment',
          category: 'ocean',
          categoryLabel: 'Ocean Freight',
          summary:
            'Specialized deck allocation on Pure Car Carriers and breakbulk vessels for commercial fleets, oversized trucks, and plant machinery.',
          deliverables: [
            'High-deck and heavy-ramp allocation for excavators, loaders, cranes, and buses',
            'Dimensional measurement (CBM) and axle-weight verification prior to booking',
            'Tailored sea-fastening plans for static or tracked industrial equipment',
            'Consolidated fleet scheduling for commercial importers and project contractors',
          ],
          operationalNote: 'CBM-accurate quoting for passenger, commercial, and heavy cargo',
        },
        {
          id: 'customs-brokerage',
          number: '06',
          title: 'Licensed Customs Clearance & Documentation',
          category: 'compliance',
          categoryLabel: 'Customs & Compliance',
          summary:
            'Complete Japanese export customs brokerage, vehicle deregistration, and international trade documentation under one roof.',
          deliverables: [
            'Export Customs Declaration filing and NACCS clearance coordination',
            'Export Certificate (Yushutsu Massho) processing and certified English translation',
            'Bill of Lading (Original B/L or Telex Release) issuance and courier dispatch',
            'Certificate of Origin, Commercial Invoice, and Packing List preparation',
          ],
          operationalNote: 'Zero-gap compliance aligned with destination import regulations',
        },
        {
          id: 'pre-shipment-inspection',
          number: '07',
          title: 'Pre-Shipment Inspection & Quarantine',
          category: 'compliance',
          categoryLabel: 'Customs & Compliance',
          summary:
            'Seamless coordination of mandatory destination-country inspections, radiation checks, and biosecurity clearances before departure.',
          deliverables: [
            'JEVIC, JAAI, QISJ, EAA, and Intertek pre-export inspection scheduling',
            'Radiation contamination screening and official clearance certificates',
            'Odometer verification and roadworthiness compliance checks',
            'MAF / MPI New Zealand & Australian quarantine wash and heat treatment',
          ],
          operationalNote: 'Eliminates port holds and demurrage penalties at destination',
        },
        {
          id: 'digital-tracking',
          number: '08',
          title: 'Digital Freight Quoting & Shipment Tracking',
          category: 'digital',
          categoryLabel: 'Digital Operations',
          summary:
            'Transparent milestone reporting, fast freight quoting, and centralized document access from auction purchase through vessel ETA.',
          deliverables: [
            'Itemized door-to-port and port-to-port freight quotation breakdowns',
            'Milestone status updates: Pickup → Yard Intake → Inspection → Customs → ETD/ETA',
            'Digital archive of yard photos, export certificates, and B/L copies',
            'Dedicated WhatsApp, phone, and email coordination directly with management',
          ],
          operationalNote: 'Direct executive oversight led by President Muhammad Fareed',
        },
      ],
    },
    lifecycleSection: {
      kicker: '6-Stage Vehicle Export Workflow',
      heading: 'How Your Shipment Moves Through Japan to Port',
      intro:
        'Select any operational stage below to inspect exact milestones, handling procedures, and export documentation managed by our team.',
      stageLabel: 'Stage',
      progressLabel: 'Progress: Stage',
      ofLabel: 'of 06',
      executionHeading: 'Operational Execution',
      docsHeading: 'Managed Documentation',
      footerNote: 'Single point of coordination from auction pickup to destination B/L.',
      cta: 'Schedule This Workflow',
      stages: [
        {
          step: '01',
          title: 'Auction Win & Inland Dispatch',
          location: 'Japanese Auto Auctions',
          turnaround: 'Day 1 – 3',
          description:
            'Once your vehicle is purchased at auction or from a supplier, we verify the chassis number, collect the auction documents, and dispatch an insured carrier.',
          documents: ['Auction Sheet', 'Purchase Invoice', 'Transport Dispatch Order'],
          actions: [
            'Immediate auction release & gate-out settlement',
            'Flatbed or multi-car trailer pickup across Japan',
            'Transit logging to Bando-shi yard or direct port',
          ],
        },
        {
          step: '02',
          title: 'Bando Bonded Yard Intake',
          location: 'Sakasai, Bando-shi, Ibaraki',
          turnaround: 'Day 3 – 5',
          description:
            'Upon arrival at our Bando facility, vehicles undergo a thorough condition audit, photo documentation, and secure staging based on sailing schedule.',
          documents: ['Yard Intake Report', 'High-Res Photo Set', 'Stock Inventory Record'],
          actions: [
            '30-point exterior, interior, and mechanical condition check',
            '20+ high-resolution yard photographs sent to buyer',
            'Underbody wash, battery maintenance, and key vaulting',
          ],
        },
        {
          step: '03',
          title: 'Deregistration & Pre-Export Inspection',
          location: 'Land Transport Bureau & Inspection Bay',
          turnaround: 'Day 5 – 8',
          description:
            'We process Japanese vehicle deregistration and coordinate mandatory country-specific inspections so your shipment clears destination customs smoothly.',
          documents: [
            'Export Certificate (Yushutsu Massho)',
            'JEVIC / JAAI / QISJ Certificate',
            'Radiation Certificate',
          ],
          actions: [
            'Export Certificate filing and certified English translation',
            'JEVIC, JAAI, EAA, or QISJ inspection & odometer verification',
            'Quarantine wash and biosecurity compliance check',
          ],
        },
        {
          step: '04',
          title: 'Customs Brokerage & Vessel Booking',
          location: 'Yokohama / Kawasaki / Osaka / Nagoya',
          turnaround: 'Day 8 – 10',
          description:
            'Licensed customs brokers file export declarations while our freight desk locks in confirmed RORO, PCC, or container vessel space.',
          documents: [
            'Export Permit',
            'Shipping Order (S/O)',
            'Commercial Invoice & Packing List',
          ],
          actions: [
            'NACCS customs declaration & physical inspection support',
            'Confirmed vessel allocation and port cutoff scheduling',
            'Marine cargo insurance arrangement upon request',
          ],
        },
        {
          step: '05',
          title: 'Port Loading (RORO, Container, or PCC)',
          location: 'Departure Port Terminal',
          turnaround: 'ETD Sailing Day',
          description:
            'Vehicles are either driven onto RORO/PCC vessels or precision-loaded, racked, and lashed inside 20ft/40ft High-Cube containers.',
          documents: ['Container Load Plan', 'Seal Verification Sheet', 'Mate’s Receipt'],
          actions: [
            'Controlled port terminal entry and stevedore handover',
            'Multi-car steel racking & lashing for FCL containers',
            'Container sealing and final loading photo confirmation',
          ],
        },
        {
          step: '06',
          title: 'Ocean Transit & Bill of Lading Delivery',
          location: 'International Maritime Lanes',
          turnaround: 'ETD → ETA',
          description:
            'We monitor vessel progress through to destination port arrival and dispatch Original Bills of Lading or Telex Releases immediately.',
          documents: [
            'Bill of Lading (Original / Telex)',
            'Certificate of Origin',
            'Arrival Notice',
          ],
          actions: [
            'Vessel schedule & ETA transshipment tracking',
            'DHL/FedEx express courier of Original B/L or instant Telex Release',
            'Post-arrival support for smooth destination clearance',
          ],
        },
      ],
    },
    portsSection: {
      specsKicker: 'Freight Modes & Capacity Specifications',
      specsHeading: 'RORO, Container & Pure Car Carrier Options',
      specsIntro:
        'Choose the optimal ocean freight mode for individual vehicles, multi-car dealer lots, spare parts, or heavy construction machinery.',
      tableHeaders: {
        mode: 'Freight Mode',
        capacity: 'Unit Capacity',
        cargo: 'Suitable Cargo',
        securing: 'Securing & Loading',
        ports: 'Japanese Departure Ports',
        transit: 'Transit Window',
      },
      modes: [
        {
          id: 'roro',
          mode: 'RORO (Roll-on / Roll-off)',
          capacity: '1 unit+ (Per CBM)',
          cargoTypes: 'Running sedans, SUVs, vans, trucks, buses',
          securingMethod: 'Wheel-chocked & lashed on enclosed car decks',
          departurePorts: 'Yokohama, Kawasaki, Kisarazu, Nagoya, Osaka, Kobe',
          transitWindow: '14 – 42 days depending on lane',
        },
        {
          id: 'container-40hc',
          mode: '40ft High-Cube Container (FCL)',
          capacity: '3 – 5 sedans / mixed stock',
          cargoTypes: 'Multiple vehicles, non-runners, spare parts, nose-cuts',
          securingMethod: 'Engineered steel/timber racking & heavy ratchet lashing',
          departurePorts: 'Yokohama, Tokyo, Nagoya, Osaka, Kobe',
          transitWindow: '16 – 45 days depending on lane',
        },
        {
          id: 'container-20ft',
          mode: '20ft Standard Container (FCL)',
          capacity: '1 – 2 vehicles + parts',
          cargoTypes: 'High-value collector cars, kei trucks, engines & parts',
          securingMethod: 'Floor-anchored timber blocking & four-point lashing',
          departurePorts: 'Yokohama, Tokyo, Nagoya, Osaka, Kobe',
          transitWindow: '16 – 45 days depending on lane',
        },
        {
          id: 'pcc',
          mode: 'PCC (Pure Car Carrier) & Heavy',
          capacity: 'Fleet & oversize CBM',
          cargoTypes: 'Heavy construction machinery, tractors, coaches, fleets',
          securingMethod: 'Heavy-duty deck chains & reinforced stern-ramp loading',
          departurePorts: 'Yokohama, Kawasaki, Kobe, Hakata',
          transitWindow: '18 – 45 days depending on lane',
        },
      ],
      departureKicker: 'Origin Terminals Across Japan',
      departureHeading: 'Major Japanese Departure Ports',
      departureIntro:
        'Direct shuttle dispatch from our Sakasai, Bando-shi yard and auction hubs nationwide to Japan’s primary export terminals.',
      departureNote: 'Custom inland pickup available from Hokkaido to Kyushu.',
      jpPorts: [
        { name: 'Yokohama', code: 'JPYOK', region: 'Kanto · Primary Hub' },
        { name: 'Kawasaki', code: 'JPKWS', region: 'Kanto · RORO & PCC' },
        { name: 'Kisarazu', code: 'JPKIS', region: 'Chiba · Export Terminal' },
        { name: 'Tokyo', code: 'JPTYO', region: 'Kanto · Container Hub' },
        { name: 'Nagoya', code: 'JPNGO', region: 'Chubu · Auto Gateway' },
        { name: 'Osaka / Kobe', code: 'JPOSA / JPUKB', region: 'Kansai · West Hub' },
        { name: 'Hakata / Moji', code: 'JPHKT / JPMOJ', region: 'Kyushu · Southern Hub' },
      ],
      corridorKicker: 'Global Trade Lanes',
      corridorHeading: 'International Destination Corridors',
      corridorIntro:
        'Select a destination region to view supported discharge ports, recommended shipping modes, and required pre-export inspections.',
      transitPrefix: 'Transit:',
      dischargePortsLabel: 'Primary Discharge Ports Served',
      recommendedLabel: 'Recommended Freight',
      complianceLabel: 'Compliance & Notes',
      corridorFooterNote:
        'Need a port not listed above? We book worldwide via transshipment.',
      corridorCtaPrefix: 'Request',
      corridorCtaSuffix: 'Freight Rate',
      corridors: [
        {
          id: 'africa',
          region: 'East, West & Southern Africa',
          keyPorts: ['Mombasa', 'Dar es Salaam', 'Durban', 'Walvis Bay', 'Lagos', 'Tema'],
          primaryModes: 'RORO & 40ft HC Container',
          typicalTransit: '24 – 38 days',
          notes:
            'Full JEVIC/QISJ pre-export inspection and radiation certificate management included.',
        },
        {
          id: 'middle-east',
          region: 'Middle East & Gulf',
          keyPorts: ['Jebel Ali', 'Hamad', 'Dammam', 'Sohar', 'Kuwait'],
          primaryModes: 'RORO, PCC & FCL Container',
          typicalTransit: '18 – 26 days',
          notes:
            'Frequent direct sailings for SUVs, commercial pickups, and heavy equipment.',
        },
        {
          id: 'caribbean-americas',
          region: 'Caribbean & Latin America',
          keyPorts: [
            'Kingston',
            'Port of Spain',
            'Nassau',
            'Iquique',
            'San Antonio',
            'Callao',
          ],
          primaryModes: 'RORO & 40ft HC Container',
          typicalTransit: '28 – 44 days',
          notes:
            'Multi-unit container packing and direct RORO schedules via Pacific & Panama lanes.',
        },
        {
          id: 'oceania',
          region: 'Oceania & Pacific Islands',
          keyPorts: ['Auckland', 'Lyttelton', 'Brisbane', 'Sydney', 'Suva', 'Port Moresby'],
          primaryModes: 'RORO & Container',
          typicalTransit: '14 – 24 days',
          notes:
            'Strict MAF/MPI biosecurity cleaning, heat treatment, and odometer verification.',
        },
        {
          id: 'asia-europe',
          region: 'South Asia, UK & Europe',
          keyPorts: [
            'Karachi',
            'Colombo',
            'Hambantota',
            'Chattogram',
            'Southampton',
            'Limassol',
          ],
          primaryModes: 'RORO & 20ft / 40ft Container',
          typicalTransit: '16 – 38 days',
          notes:
            'E-Certificate, customs compliance, and priority container packing for dealers.',
        },
      ],
    },
    contactSection: {
      titleLabel: 'President',
      mobileLabel: 'Mobile',
      telLabel: 'Telephone',
      faxLabel: 'Fax',
      emailLabel: 'Email',
      websiteLabel: 'Website',
      addressLabel: 'Head Office & Bonded Yard',
      downloadCardBtn: 'Download Business Card (PNG)',
      downloadVcfBtn: 'Save Contact (.vcf)',
      downloadingCard: 'Generating Card...',
      formHeading: 'Request a Freight or Logistics Quote',
      formIntro:
        'Provide your auction location, shipping mode, and destination port for an itemized schedule and rate quotation. Inquiries are logged directly to our Operations Admin Panel.',
      labels: {
        fullName: 'Full Name *',
        company: 'Company / Dealership',
        email: 'Email Address *',
        phone: 'Phone / WhatsApp *',
        service: 'Required Service',
        shippingMode: 'Preferred Shipping Mode',
        origin: 'Origin / Auction House',
        destination: 'Destination Port / Country *',
        units: 'Number of Units',
        notes: 'Vehicle Models, Chassis Details or Special Requirements',
      },
      placeholders: {
        fullName: 'Your full name',
        company: 'Optional company name',
        email: 'name@company.com',
        phone: '+81 / international number',
        destination: 'e.g. Mombasa, Jebel Ali, Kingston',
        notes:
          'Include vehicle make/model, CBM if heavy machinery, inspection requirement (JEVIC/JAAI/QISJ), or container packing notes.',
      },
      errors: {
        fullName: 'Please enter your full name.',
        email: 'Please enter a valid email address.',
        phone: 'Please enter a valid phone or WhatsApp number.',
        destination: 'Please specify destination port or country.',
      },
      shippingModeOptions: [
        'RORO (Roll-on / Roll-off)',
        '40ft High-Cube Container (FCL)',
        '20ft Standard Container (FCL)',
        'PCC (Pure Car Carrier)',
        'Domestic Trunking / Yard & Customs Only',
      ],
      submitBtn: 'Submit Quote Request',
      routeNote: 'Saved to Operations Portal & routed to',
      successTitle: 'Quote Request Recorded',
      successSubtitle:
        'Your inquiry has been saved to our Operations Portal. You can also send a copy directly via email.',
      referenceLabel: 'Reference ID:',
      sendEmailBtn: 'Email Copy to',
      copySummaryBtn: 'Copy Summary',
      copiedLabel: 'Copied',
      newInquiryBtn: 'Submit Another Request',
    },
    admin: {
      openPortalBtn: 'Admin Portal',
      loginTitle: 'Operations Admin Portal',
      loginSubtitle:
        'Sign in to review incoming quote requests, add internal notes, update statuses, close inquiries, or delete records.',
      usernameLabel: 'Admin ID',
      usernamePlaceholder: 'Enter Admin ID',
      passcodeLabel: 'Password',
      passcodePlaceholder: 'Enter Password',
      loginBtn: 'Sign In to Admin Panel',
      loginError: 'Invalid Admin ID or password. Please check your credentials.',
      dashboardTitle: 'Quote Requests & Inquiry Management',
      dashboardSubtitle: 'Yokohama Trading & Logistics Co., Ltd. — Saved locally in browser storage',
      logoutBtn: 'Sign Out',
      closeBtn: 'Close Panel',
      exportCsvBtn: 'Export CSV',
      settingsBtn: 'Admin Settings',
      stats: {
        total: 'Total Requests',
        open: 'Open',
        inProgress: 'In Progress',
        closed: 'Closed',
      },
      filterTabs: {
        all: 'All',
        open: 'Open',
        in_progress: 'In Progress',
        closed: 'Closed',
      },
      searchPlaceholder: 'Search by reference ID, client, email, or destination port...',
      emptyState: 'No quote requests match the current filter.',
      statusLabels: {
        open: 'Open',
        in_progress: 'In Progress',
        closed: 'Closed',
      },
      actions: {
        closeInquiry: 'Close Inquiry',
        reopenInquiry: 'Reopen Inquiry',
        markInProgress: 'Mark In Progress',
        saveNotes: 'Save Notes & Quote Ref',
        savedNotes: 'Saved',
        deleteInquiry: 'Delete',
        confirmDelete: 'Confirm Delete',
        cancelDelete: 'Cancel',
        replyEmail: 'Reply via Email',
      },
      detailLabels: {
        client: 'Client Details',
        route: 'Route & Mode',
        service: 'Requested Service',
        units: 'Units',
        notes: 'Client Notes',
        adminNotes: 'Internal Admin Notes',
        quoteRef: 'Quoted Rate / Booking Ref',
        submittedAt: 'Submitted',
      },
      settingsPanel: {
        title: 'Admin Login Credentials',
        newUsernameLabel: 'Admin ID',
        newPasscodeLabel: 'New Password (leave blank to keep current)',
        newPasscodePlaceholder: 'Enter new password',
        updatePasscodeBtn: 'Save Credentials',
        passcodeUpdated: 'Admin ID and password updated successfully.',
      },
    },
    footer: {
      rights: 'All rights reserved.',
    },
  },

  ja: {
    nav: {
      home: 'ホーム',
      company: '会社概要',
      services: 'サービス一覧',
      supplyChain: '輸出フロー',
      ports: '港湾・輸送仕様',
      contact: 'お問い合わせ',
      requestQuote: 'お見積り依頼',
      adminPortal: '管理画面',
    },
    hero: {
      headline: '日本発・グローバル自動車輸出＆海上物流トータルサポート',
      subheadline:
        '全国のオートオークション会場からの陸送、茨城県坂東市の保税ヤード管理、RORO船・コンテナバンニング・PCC船の手配、輸出前検査、通関業務まで一貫して承ります。',
      primaryCta: '海上運賃・お見積り依頼',
      secondaryCta: 'サービス一覧を見る',
      metrics: [
        {
          value: '100+',
          label: '全国オークション対応',
          detail: 'USS・TAA・HAA・CAA・JUなど全国の会場から迅速に陸送手配',
        },
        {
          value: '坂東市',
          label: '専用輸出ヤード拠点',
          detail: '茨城県坂東市逆井にて入庫検品・写真撮影・保管を実施',
        },
        {
          value: '3モード',
          label: '国際海上輸送網',
          detail: 'RORO船・FCL/LCLコンテナ・自動車専用船(PCC)に対応',
        },
        {
          value: '一貫対応',
          label: '通関・検査代行',
          detail: '輸出抹消登録、通関書類作成、JEVIC・JAAI検査をワンストップ手配',
        },
      ],
    },
    overview: {
      kicker: '企業情報・オペレーション体制',
      heading: '日本の自動車輸出と海上サプライチェーンを支える総合パートナー',
      p1: '横浜トレーディング＆ロジスティクス株式会社（Yokohama Trading & Logistics Co., Ltd.）は、関東輸出回廊の要衝である茨城県坂東市に拠点を構え、世界中の自動車ディーラー・法人バイヤー様へ包括的な車両輸出物流サービスを提供しております。',
      p2: 'オークション落札直後の車両引取・国内陸送から、坂東ヤードでの状態確認と写真報告、輸出抹消手続き、仕向地別の輸出前検査、通関申告、各種本船ブッキングまで、専任チームが一元管理いたします。',
      ctaPrimary: '輸出チームへ相談する',
      ctaSecondary: '対応港湾・輸送仕様を見る',
      presidentLabel: '代表取締役（President）ムハマド・ファリード',
      divisions: [
        {
          title: 'オークション陸送・保税ヤード管理',
          description:
            '日本全国のオークション会場から坂東市逆井ヤードへ車両を搬入し、30項目検品・高解像度撮影・出荷前保管を行います。',
        },
        {
          title: 'RORO・コンテナ・PCC海上輸送',
          description:
            '定期RORO船スペース確保、20ft/40ftハイキューブコンテナでの多段積みバンニング、自動車専用船(PCC)の手配を実施します。',
        },
        {
          title: '輸出通関・各種輸出前検査手配',
          description:
            '輸出抹消登録、NACCS輸出通関、B/L発行に加え、JEVIC・JAAI・QISJ・放射線検査などの法令順守手続きを代行します。',
        },
      ],
    },
    servicesSection: {
      kicker: '総合物流・サプライチェーンサービス',
      heading: '自動車輸出に必要な全8工程をワンストップ提供',
      intro:
        '国内オークション会場からの搬出・ヤード管理から、輸出検査・通関・国際海上輸送・リアルタイム進捗管理まで、国際車両物流の全工程を網羅しています。',
      categories: [
        { id: 'all', label: 'すべてのサービス' },
        { id: 'domestic', label: '国内陸送・ヤード' },
        { id: 'ocean', label: '海上輸送' },
        { id: 'compliance', label: '通関・検査' },
        { id: 'digital', label: 'デジタル管理' },
      ],
      servicePrefix: 'サービス',
      viewNote: '運用詳細を表示',
      hideNote: '運用詳細を閉じる',
      scopeLabel: '対応範囲：',
      requestQuote: '見積りを依頼',
      items: [
        {
          id: 'auction-trunking',
          number: '01',
          title: 'オークション引取・国内陸送',
          category: 'domestic',
          categoryLabel: '国内陸送・ヤード',
          featured: true,
          summary:
            '日本全国のオートオークション会場・販売店・個人売主様から、坂東ヤードまたは各積出港へ迅速かつ安全に車両を陸送します。',
          deliverables: [
            'USS・TAA・HAA・CAA・ARENA・JUなど全国主要会場を網羅する配車網',
            '1台積載ローダーから複数台積キャリアカーまでの柔軟な手配',
            '不動車・フォークリフト積込・大型重機向け低床トレーラー対応',
            '搬出時の出品票および車台番号の現地照合チェック',
          ],
          operationalNote: '関東圏および全国会場より通常24〜72時間以内に引取手配',
        },
        {
          id: 'bonded-yard',
          number: '02',
          title: 'ヤード保管・ターミナル管理',
          category: 'domestic',
          categoryLabel: '国内陸送・ヤード',
          summary:
            '茨城県坂東市逆井の拠点にて、入庫車両の厳格な在庫管理、状態検査、輸出前のクリーニング・保管を行います。',
          deliverables: [
            '入庫時30項目点検および高解像度車両写真の撮影・共有',
            '車台番号・ブッキング番号別のリアルタイム在庫管理',
            '高圧洗浄による下回り・内装のバイオセキュリティ洗浄',
            '出港までのバッテリー管理・タイヤ空気圧点検・鍵の厳重保管',
          ],
          operationalNote: '所在地：〒306-0501 茨城県坂東市逆井2833-165',
        },
        {
          id: 'roro-shipping',
          number: '03',
          title: 'RORO船（ロールオン・ロールオフ）海上輸送',
          category: 'ocean',
          categoryLabel: '海上輸送',
          featured: true,
          summary:
            '日本の主要輸出港から世界各国の港へ、荷役ダメージリスクを抑えた定期RORO船スペースを手配いたします。',
          deliverables: [
            '横浜・川崎・大阪・神戸・名古屋発の主要RORO船社へ直接ブッキング',
            '乗用車・SUV・バン・トラック・バス・自走式建機の積載に対応',
            'カットオフ日に合わせた坂東ヤードから本船バースへの港頭横持ち',
            '繁忙期でも積み残しを防ぐ優先船腹確保マネジメント',
          ],
          operationalNote: '世界50港以上へ毎週・隔週の定期便ネットワークで安定輸送',
        },
        {
          id: 'container-packing',
          number: '04',
          title: 'コンテナ輸送・精密バンニング',
          category: 'ocean',
          categoryLabel: '海上輸送',
          summary:
            '20ft・40ftハイキューブ(FCL)コンテナへの車両多段積み、スチールラック固定、中古部品混載を高精度で施工します。',
          deliverables: [
            '40ftハイキューブコンテナ1本あたり2〜5台の最適積載プラン設計',
            '専用木材ブロッキング・ラチェットラッシング・スチール架台固定',
            '完成車とエンジン・タイヤ・ノーズカット等のスペアパーツ混載対応',
            '積込工程の全写真レポートおよびコンテナシール番号の証跡報告',
          ],
          operationalNote: '複数台まとめ輸出・カットボディ・高級車輸送に最適',
        },
        {
          id: 'pcc-heavy',
          number: '05',
          title: 'PCC（自動車専用船）・重機輸送',
          category: 'ocean',
          categoryLabel: '海上輸送',
          summary:
            '法人フリート案件や大型トラック・建設機械・農業機械向けに、PCC船および在来船の特殊デッキを確保します。',
          deliverables: [
            '油圧ショベル・ホイールローダー・クレーン・大型バス向けハイデッキ手配',
            'ブッキング前の精密な容積(CBM)・車軸重量計測',
            '非自走・クローラー重機向けの専用固縛プランニング',
            '商業インポーター・建設プロジェクト向け一括配船スケジュール調整',
          ],
          operationalNote: '乗用車・商用車・大型重機までCBM単位の明瞭な運賃算出',
        },
        {
          id: 'customs-brokerage',
          number: '06',
          title: '輸出通関・貿易書類作成',
          category: 'compliance',
          categoryLabel: '通関・検査',
          summary:
            '日本の輸出通関申告から輸出抹消登録、船荷証券(B/L)・原産地証明書の発行まで、法令に準拠し迅速に処理します。',
          deliverables: [
            'NACCS輸出申告手続きおよび税関検査立ち会い対応',
            '輸出抹消仮登録証明書の発行および英語翻訳書類の作成',
            '船荷証券（Original B/L・Telex Release）の発行と国際宅配便発送',
            'インボイス・パッキングリスト・原産地証明書の作成一式',
          ],
          operationalNote: '仕向国の輸入規制に完全準拠した正確な書類作成',
        },
        {
          id: 'pre-shipment-inspection',
          number: '07',
          title: '輸出前検査・検疫対応',
          category: 'compliance',
          categoryLabel: '通関・検査',
          summary:
            '仕向地ごとに義務付けられている各種事前検査、放射線量測定、検疫洗浄を出港前に確実かつスムーズに完了させます。',
          deliverables: [
            'JEVIC・JAAI・QISJ・EAA・Intertek等の輸出前検査スケジュール調整',
            '放射線汚染スクリーニング検査および公的証明書の発行手配',
            '走行距離（オドメーター）検証および保安基準適合チェック',
            'ニュージーランド(MPI)・豪州向け検疫洗浄および加熱処理対応',
          ],
          operationalNote: '仕向港での通関保留やデマレージ（滞船料）リスクを回避',
        },
        {
          id: 'digital-tracking',
          number: '08',
          title: 'デジタル運賃見積・進捗管理',
          category: 'digital',
          categoryLabel: 'デジタル管理',
          summary:
            'オークション落札から出港(ETD)・到着(ETA)まで、明確な見積内訳とマイルストーン進捗をタイムリーにご報告します。',
          deliverables: [
            'ドア・ツー・ポート／ポート・ツー・ポートの明瞭な費用見積書作成',
            '陸送→ヤード入庫→検査→通関→本船積込(ETD/ETA)の段階別ステータス報告',
            'ヤード車両写真・輸出証明書・B/L写しのデジタルデータ共有',
            '電話・メール・WhatsAppによる経営陣直結の迅速なカスタマー対応',
          ],
          operationalNote: '代表取締役ムハマド・ファリードによる直接統括サポート',
        },
      ],
    },
    lifecycleSection: {
      kicker: '6段階の車両輸出ワークフロー',
      heading: '日本国内の落札から現地到着までの輸送フロー',
      intro:
        '各ステージを選択すると、当社が管理する作業内容・所要目安・取扱書類をご確認いただけます。',
      stageLabel: '工程',
      progressLabel: '進行状況：工程',
      ofLabel: '/ 06',
      executionHeading: '実務オペレーション',
      docsHeading: '管理・作成書類',
      footerNote: '落札車両の引取から現地B/L引渡しまで窓口一つで完結します。',
      cta: 'このフローで見積りを依頼',
      stages: [
        {
          step: '01',
          title: '車両落札・国内陸送手配',
          location: '日本国内オートオークション会場',
          turnaround: '1〜3日目',
          description:
            'オークションでの落札または仕入完了後、車台番号・出品書類を確認し、貨物保険付きの陸送キャリアカーを即座に手配します。',
          documents: ['オークション出品票', '計算書（インボイス）', '陸送依頼書'],
          actions: [
            'オークション会場の搬出承認・精算確認',
            '全国対応のキャリアカーまたはローダー車による引取',
            '坂東市ヤードまたは積出港への輸送記録管理',
          ],
        },
        {
          step: '02',
          title: '坂東ヤード入庫・状態検品',
          location: '茨城県坂東市逆井ヤード',
          turnaround: '3〜5日目',
          description:
            '坂東市の拠点に到着後、詳細な車両状態チェック、写真撮影、出港スケジュールに応じた安全な保管・整備を行います。',
          documents: ['ヤード入庫レポート', '高解像度車両写真一式', '在庫管理台帳'],
          actions: [
            '外装・内装・機関系の30項目入庫チェック',
            '20枚以上の高解像度写真を撮影しバイヤー様へ共有',
            '下回り洗浄・バッテリー補充電・鍵の金庫保管',
          ],
        },
        {
          step: '03',
          title: '輸出抹消・各種輸出前検査',
          location: '運輸支局・各検査機関',
          turnaround: '5〜8日目',
          description:
            '日本の輸出抹消登録を完了させ、仕向国で義務付けられた事前検査や放射線検査を出港前に手配します。',
          documents: ['輸出抹消仮登録証明書', 'JEVIC / JAAI / QISJ検査証', '放射線検査証明書'],
          actions: [
            '輸出抹消登録および公的英語翻訳書類の作成',
            'JEVIC・JAAI・EAA・QISJ等の検査および走行距離確認',
            '豪州・NZ向け検疫洗浄およびバイオセキュリティ対策',
          ],
        },
        {
          step: '04',
          title: '輸出通関・本船ブッキング確定',
          location: '横浜・川崎・大阪・名古屋港',
          turnaround: '8〜10日目',
          description:
            '通関チームが輸出申告を処理すると同時に、配船デスクがRORO船・PCC船・コンテナ船の確定スペースを押さえます。',
          documents: ['輸出許可通知書', 'シッピングオーダー(S/O)', 'インボイス・パッキングリスト'],
          actions: [
            'NACCS輸出申告および税関検査立ち会い対応',
            '確定船腹の確保とカットオフ日程のスケジュール管理',
            'ご希望に応じた外航貨物海上保険の付保手配',
          ],
        },
        {
          step: '05',
          title: '本船積込（RORO・コンテナ・PCC）',
          location: '積出港ターミナル',
          turnaround: '出港日(ETD)',
          description:
            'RORO船・PCC船への自走積込、または20ft/40ftハイキューブコンテナへの精密なラック積み・ラッシングを実施します。',
          documents: ['コンテナ積付計画書', 'シール番号確認書', 'メイツレシート(M/R)'],
          actions: [
            '港頭ターミナル搬入および荷役会社への引き渡し',
            'FCLコンテナ内の多段スチール固定およびラッシング施工',
            'コンテナ封印・最終積込完了写真の報告',
          ],
        },
        {
          step: '06',
          title: '海上輸送・船荷証券(B/L)発送',
          location: '国際海上輸送航路',
          turnaround: 'ETD → ETA',
          description:
            '積出港から仕向港までの本船運航を追跡し、Original B/Lの国際発送またはTelex Releaseを迅速に手配します。',
          documents: ['船荷証券 (Original / Telex)', '原産地証明書', '到着案内 (Arrival Notice)'],
          actions: [
            '本船動静およびトランシップ・ETAスケジュール追跡',
            'DHL/FedExによるOriginal B/L郵送または即時サレンダー手配',
            '現地輸入通関に向けた到着後ドキュメントサポート',
          ],
        },
      ],
    },
    portsSection: {
      specsKicker: '輸送モード・積載仕様',
      specsHeading: 'RORO船・コンテナ船・自動車専用船(PCC)の比較仕様',
      specsIntro:
        '1台からのスポット輸送、ディーラー様向けの複数台コンテナ混載、重機輸送まで最適な輸送モードをお選びいただけます。',
      tableHeaders: {
        mode: '輸送モード',
        capacity: '積載目安',
        cargo: '対象貨物',
        securing: '積付・固縛方法',
        ports: '主な日本積出港',
        transit: '標準航海日数',
      },
      modes: [
        {
          id: 'roro',
          mode: 'RORO船（ロールオン・ロールオフ）',
          capacity: '1台〜（CBM建）',
          cargoTypes: '自走可能な乗用車・SUV・バン・トラック・バス',
          securingMethod: '屋内車両デッキにて輪止め・専用ベルト固定',
          departurePorts: '横浜・川崎・木更津・名古屋・大阪・神戸',
          transitWindow: '航路により14〜42日',
        },
        {
          id: 'container-40hc',
          mode: '40ft ハイキューブコンテナ (FCL)',
          capacity: 'セダン3〜5台・混載可',
          cargoTypes: '複数台まとめ輸出・不動車・スペアパーツ・ノーズカット',
          securingMethod: '専用スチール架台・木材ブロック・高強度ラッシング固定',
          departurePorts: '横浜・東京・名古屋・大阪・神戸',
          transitWindow: '航路により16〜45日',
        },
        {
          id: 'container-20ft',
          mode: '20ft スタンダードコンテナ (FCL)',
          capacity: '1〜2台＋部品混載',
          cargoTypes: '高級車・クラシックカー・軽トラック・エンジン・部品',
          securingMethod: '床面アンカー木材固定・4点ラッシングベルト緊縛',
          departurePorts: '横浜・東京・名古屋・大阪・神戸',
          transitWindow: '航路により16〜45日',
        },
        {
          id: 'pcc',
          mode: 'PCC（自動車専用船）・重機対応',
          capacity: '大型・特殊CBM貨物',
          cargoTypes: '建設機械・農業トラクター・大型バス・フリート案件',
          securingMethod: '重量物用チェーン固縛・強化スターンランプ積込',
          departurePorts: '横浜・川崎・神戸・博多',
          transitWindow: '航路により18〜45日',
        },
      ],
      departureKicker: '日本国内の主要積出拠点',
      departureHeading: '対応可能な日本の主要輸出港',
      departureIntro:
        '茨城県坂東市のヤードおよび全国のオークション会場から、日本各地の主要輸出ターミナルへ柔軟に搬入いたします。',
      departureNote: '北海道から九州まで全国からの引き取り陸送に対応しています。',
      jpPorts: [
        { name: '横浜港 (Yokohama)', code: 'JPYOK', region: '関東・主要ハブ港' },
        { name: '川崎港 (Kawasaki)', code: 'JPKWS', region: '関東・RORO / PCC' },
        { name: '木更津港 (Kisarazu)', code: 'JPKIS', region: '千葉・車両輸出ターミナル' },
        { name: '東京港 (Tokyo)', code: 'JPTYO', region: '関東・コンテナハブ' },
        { name: '名古屋港 (Nagoya)', code: 'JPNGO', region: '中部・自動車輸出拠点' },
        { name: '大阪港 / 神戸港', code: 'JPOSA / JPUKB', region: '関西・西日本ハブ' },
        { name: '博多港 / 門司港', code: 'JPHKT / JPMOJ', region: '九州・南部ハブ' },
      ],
      corridorKicker: 'グローバル輸送航路',
      corridorHeading: '世界主要仕向地エリア',
      corridorIntro:
        '地域を選択すると、主な揚地港・推奨輸送モード・必要な輸出前検査をご確認いただけます。',
      transitPrefix: '所要日数：',
      dischargePortsLabel: '主な仕向港（揚地）',
      recommendedLabel: '推奨輸送モード',
      complianceLabel: '検査・通関のポイント',
      corridorFooterNote:
        '一覧にない港もトランシップ便にて世界各地へ手配可能です。',
      corridorCtaPrefix: '',
      corridorCtaSuffix: '向けの運賃を見積る',
      corridors: [
        {
          id: 'africa',
          region: '東・西・南部アフリカ',
          keyPorts: ['Mombasa', 'Dar es Salaam', 'Durban', 'Walvis Bay', 'Lagos', 'Tema'],
          primaryModes: 'RORO船・40ftハイキューブコンテナ',
          typicalTransit: '24〜38日',
          notes: 'JEVIC・QISJ等の輸出前検査および放射線検査証明書の手配を標準対応。',
        },
        {
          id: 'middle-east',
          region: '中東・湾岸諸国',
          keyPorts: ['Jebel Ali', 'Hamad', 'Dammam', 'Sohar', 'Kuwait'],
          primaryModes: 'RORO船・PCC船・FCLコンテナ',
          typicalTransit: '18〜26日',
          notes: 'SUV・商用ピックアップトラック・建設重機向けの直航便を頻繁に手配。',
        },
        {
          id: 'caribbean-americas',
          region: 'カリブ海・中南米',
          keyPorts: ['Kingston', 'Port of Spain', 'Nassau', 'Iquique', 'San Antonio', 'Callao'],
          primaryModes: 'RORO船・40ftハイキューブコンテナ',
          typicalTransit: '28〜44日',
          notes: '複数台コンテナバンニングおよびパナマ経由RORO定期航路に対応。',
        },
        {
          id: 'oceania',
          region: 'オセアニア・太平洋諸島',
          keyPorts: ['Auckland', 'Lyttelton', 'Brisbane', 'Sydney', 'Suva', 'Port Moresby'],
          primaryModes: 'RORO船・コンテナ船',
          typicalTransit: '14〜24日',
          notes: '厳格なMAF/MPIバイオセキュリティ洗浄・加熱処理・オドメーター検査に対応。',
        },
        {
          id: 'asia-europe',
          region: '南アジア・英国・欧州',
          keyPorts: ['Karachi', 'Colombo', 'Hambantota', 'Chattogram', 'Southampton', 'Limassol'],
          primaryModes: 'RORO船・20ft / 40ftコンテナ',
          typicalTransit: '16〜38日',
          notes: '電子証明書・通関書類作成およびディーラー様向けコンテナ積載を優先手配。',
        },
      ],
    },
    contactSection: {
      titleLabel: '代表取締役 / President',
      mobileLabel: '携帯電話 (Mobile)',
      telLabel: '電話番号 (Tel)',
      faxLabel: 'FAX番号 (Fax)',
      emailLabel: 'メールアドレス (Email)',
      websiteLabel: 'ウェブサイト (Web)',
      addressLabel: '本社・輸出ヤード所在地',
      downloadCardBtn: '名刺画像をダウンロード (PNG)',
      downloadVcfBtn: '連絡先を保存 (.vcf)',
      downloadingCard: '名刺画像を生成中...',
      formHeading: '海上運賃・輸出物流のお見積り依頼',
      formIntro:
        '引取場所・希望輸送モード・仕向港をご入力ください。お見積りのご依頼は管理画面へ即座に保存され、担当部署にて確認いたします。',
      labels: {
        fullName: 'お名前 *',
        company: '会社名 / 屋号',
        email: 'メールアドレス *',
        phone: '電話番号 / WhatsApp *',
        service: 'ご希望のサービス',
        shippingMode: 'ご希望の輸送モード',
        origin: '引取地 / オークション会場',
        destination: '仕向港 / 国名 *',
        units: '台数 / 数量',
        notes: '車種・車台番号・特記事項',
      },
      placeholders: {
        fullName: 'ご担当者様のお名前',
        company: '法人名・ディーラー名（任意）',
        email: 'name@company.com',
        phone: '+81 / ご連絡先番号',
        destination: '例：Mombasa, Jebel Ali, Kingston',
        notes:
          '車種・年式、重機の場合は容積(CBM)、必要な輸出前検査(JEVIC/JAAI/QISJ)やコンテナ混載のご要望などをご記入ください。',
      },
      errors: {
        fullName: 'お名前をご入力ください。',
        email: '有効なメールアドレスをご入力ください。',
        phone: 'お電話番号またはWhatsApp番号をご入力ください。',
        destination: '仕向港または国名をご入力ください。',
      },
      shippingModeOptions: [
        'RORO船（ロールオン・ロールオフ）',
        '40ft ハイキューブコンテナ (FCL)',
        '20ft スタンダードコンテナ (FCL)',
        'PCC（自動車専用船）',
        '国内陸送・ヤード保管・通関のみ',
      ],
      submitBtn: 'お見積り依頼を送信する',
      routeNote: '管理システムへ保存・通知先：',
      successTitle: 'お見積り依頼を受け付けました',
      successSubtitle:
        'ご依頼内容は管理ポータルへ保存されました。必要に応じてメールアプリから控えを送信することも可能です。',
      referenceLabel: '受付番号：',
      sendEmailBtn: 'メールで控えを送信',
      copySummaryBtn: '内容をコピー',
      copiedLabel: 'コピーしました',
      newInquiryBtn: '別のお見積りを依頼する',
    },
    admin: {
      openPortalBtn: '管理画面',
      loginTitle: 'オペレーション管理ポータル',
      loginSubtitle:
        'ログインして、受信したお見積り依頼の確認・メモ記入・ステータス更新・案件クローズ・削除を行えます。',
      usernameLabel: '管理者ID',
      usernamePlaceholder: '管理者IDを入力',
      passcodeLabel: 'パスワード',
      passcodePlaceholder: 'パスワードを入力',
      loginBtn: '管理画面にログイン',
      loginError: '管理者IDまたはパスワードが正しくありません。',
      dashboardTitle: 'お見積り・お問い合わせ管理画面',
      dashboardSubtitle: '横浜トレーディング＆ロジスティクス株式会社 — ブラウザ保存データ',
      logoutBtn: 'ログアウト',
      closeBtn: '閉じる',
      exportCsvBtn: 'CSV出力',
      settingsBtn: 'パスワード設定',
      stats: {
        total: '総件数',
        open: '未対応 (Open)',
        inProgress: '対応中',
        closed: '完了・クローズ',
      },
      filterTabs: {
        all: 'すべて',
        open: '未対応',
        in_progress: '対応中',
        closed: 'クローズ済',
      },
      searchPlaceholder: '受付番号・お名前・メール・仕向港で検索...',
      emptyState: '該当するお問い合わせはありません。',
      statusLabels: {
        open: '未対応',
        in_progress: '対応中',
        closed: 'クローズ済',
      },
      actions: {
        closeInquiry: '案件をクローズ',
        reopenInquiry: '再オープン',
        markInProgress: '対応中にする',
        saveNotes: 'メモ・見積番号を保存',
        savedNotes: '保存しました',
        deleteInquiry: '削除',
        confirmDelete: '本当に削除',
        cancelDelete: 'キャンセル',
        replyEmail: 'メールで返信',
      },
      detailLabels: {
        client: 'お客様情報',
        route: '輸送ルート・モード',
        service: '希望サービス',
        units: '台数',
        notes: 'ご要望メモ',
        adminNotes: '社内管理メモ',
        quoteRef: '提示金額 / ブッキング番号',
        submittedAt: '受付日時',
      },
      settingsPanel: {
        title: '管理者ID・パスワード設定',
        newUsernameLabel: '管理者ID',
        newPasscodeLabel: '新しいパスワード（変更しない場合は空欄）',
        newPasscodePlaceholder: '新しいパスワードを入力',
        updatePasscodeBtn: 'ログイン情報を保存',
        passcodeUpdated: '管理者ID・パスワードを更新しました。',
      },
    },
    footer: {
      rights: 'All rights reserved.',
    },
  },
};
