export interface ExecutiveProfile {
  companyName: string;
  shortName: string;
  fullName: string;
  title: string;
  mobile: string;
  tel: string;
  fax: string;
  email: string;
  website: string;
  websiteDisplay: string;
  postalCode: string;
  address: string;
  cityRegion: string;
  cardImagePath: string;
}

export type ServiceCategory = 'all' | 'domestic' | 'ocean' | 'compliance' | 'digital';

export interface LogisticsService {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  featured?: boolean;
  deliverables: string[];
  operationalNote: string;
}

export interface LifecycleStage {
  step: string;
  title: string;
  location: string;
  turnaround: string;
  description: string;
  documents: string[];
  actions: string[];
}

export interface ShippingModeSpec {
  id: string;
  mode: string;
  capacity: string;
  cargoTypes: string;
  securingMethod: string;
  departurePorts: string;
  transitWindow: string;
}

export interface TradeCorridor {
  id: string;
  region: string;
  keyPorts: string[];
  primaryModes: string;
  typicalTransit: string;
  notes: string;
}

export const EXECUTIVE_PROFILE: ExecutiveProfile = {
  companyName: 'Yokohama Trading & Logistics Co., Ltd.',
  shortName: 'Yokohama Trading & Logistics',
  fullName: 'Muhammad Fareed',
  title: 'President',
  mobile: '+81 90-6950-0555',
  tel: '+81 280-33-3423',
  fax: '+81 280-33-6367',
  email: 'logistics@ytandl.co.jp',
  website: 'https://www.ytandl.co.jp',
  websiteDisplay: 'www.ytandl.co.jp',
  postalCode: '〒306-0501',
  address: '2833-165 Sakasai, Bando-shi, Ibaraki, Japan',
  cityRegion: 'Bando-shi, Ibaraki, Japan',
  cardImagePath: '/assets/aistudio/image_50554dba.png',
};

export const CAPABILITY_METRICS = [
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
];

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'domestic', label: 'Domestic & Yard' },
  { id: 'ocean', label: 'Ocean Freight' },
  { id: 'compliance', label: 'Customs & Compliance' },
  { id: 'digital', label: 'Digital Operations' },
];

export const LOGISTICS_SERVICES: LogisticsService[] = [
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
];

export const LIFECYCLE_STAGES: LifecycleStage[] = [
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
    documents: ['Export Certificate (Yushutsu Massho)', 'JEVIC / JAAI / QISJ Certificate', 'Radiation Certificate'],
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
    documents: ['Export Permit', 'Shipping Order (S/O)', 'Commercial Invoice & Packing List'],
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
    documents: ['Bill of Lading (Original / Telex)', 'Certificate of Origin', 'Arrival Notice'],
    actions: [
      'Vessel schedule & ETA transshipment tracking',
      'DHL/FedEx express courier of Original B/L or instant Telex Release',
      'Post-arrival support for smooth destination clearance',
    ],
  },
];

export const SHIPPING_MODES: ShippingModeSpec[] = [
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
];

export const JAPANESE_PORTS = [
  { name: 'Yokohama', code: 'JPYOK', region: 'Kanto · Primary Hub' },
  { name: 'Kawasaki', code: 'JPKWS', region: 'Kanto · RORO & PCC' },
  { name: 'Kisarazu', code: 'JPKIS', region: 'Chiba · Export Terminal' },
  { name: 'Tokyo', code: 'JPTYO', region: 'Kanto · Container Hub' },
  { name: 'Nagoya', code: 'JPNGO', region: 'Chubu · Auto Gateway' },
  { name: 'Osaka / Kobe', code: 'JPOSA / JPUKB', region: 'Kansai · West Hub' },
  { name: 'Hakata / Moji', code: 'JPHKT / JPMOJ', region: 'Kyushu · Southern Hub' },
];

export const TRADE_CORRIDORS: TradeCorridor[] = [
  {
    id: 'africa',
    region: 'East, West & Southern Africa',
    keyPorts: ['Mombasa', 'Dar es Salaam', 'Durban', 'Walvis Bay', 'Lagos', 'Tema'],
    primaryModes: 'RORO & 40ft HC Container',
    typicalTransit: '24 – 38 days',
    notes: 'Full JEVIC/QISJ pre-export inspection and radiation certificate management included.',
  },
  {
    id: 'middle-east',
    region: 'Middle East & Gulf',
    keyPorts: ['Jebel Ali', 'Hamad', 'Dammam', 'Sohar', 'Kuwait'],
    primaryModes: 'RORO, PCC & FCL Container',
    typicalTransit: '18 – 26 days',
    notes: 'Frequent direct sailings for SUVs, commercial pickups, and heavy equipment.',
  },
  {
    id: 'caribbean-americas',
    region: 'Caribbean & Latin America',
    keyPorts: ['Kingston', 'Port of Spain', 'Nassau', 'Iquique', 'San Antonio', 'Callao'],
    primaryModes: 'RORO & 40ft HC Container',
    typicalTransit: '28 – 44 days',
    notes: 'Multi-unit container packing and direct RORO schedules via Pacific & Panama lanes.',
  },
  {
    id: 'oceania',
    region: 'Oceania & Pacific Islands',
    keyPorts: ['Auckland', 'Lyttelton', 'Brisbane', 'Sydney', 'Suva', 'Port Moresby'],
    primaryModes: 'RORO & Container',
    typicalTransit: '14 – 24 days',
    notes: 'Strict MAF/MPI biosecurity cleaning, heat treatment, and odometer verification.',
  },
  {
    id: 'asia-europe',
    region: 'South Asia, UK & Europe',
    keyPorts: ['Karachi', 'Colombo', 'Hambantota', 'Chattogram', 'Southampton', 'Limassol'],
    primaryModes: 'RORO & 20ft / 40ft Container',
    typicalTransit: '16 – 38 days',
    notes: 'E-Certificate, customs compliance, and priority container packing for dealers.',
  },
];
