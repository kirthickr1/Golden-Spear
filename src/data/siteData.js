/**
 * GOLDEN SPEAR — Centralized Editable Business Data & Configuration
 * Update contact details, machine specifications, services, and gallery items here.
 */

export const COMPANY_INFO = {
  name: 'GOLDEN SPEAR',
  tagline: 'Precision Engineering. Powerful Performance.',
  heroSubtitle:
    'Delivering high-quality CNC machining, turning and precision engineering solutions for every industry.',
  shortDescription:
    'ISO-driven CNC turning, multi-axis VMC machining, and custom precision component manufacturing engineered for demanding global industrial applications.',
  established: '2014',
  certification: 'ISO 9001:2015 Aligned Quality System',
  toleranceStandard: '±0.005 mm Precision',
};

// Placeholder contact information — easily editable for production deployment
export const CONTACT_INFO = {
  contactPerson: 'Vikramaditya Rao',
  contactRole: 'Director — Precision Engineering & Client Relations',
  phoneDisplay: '+91 98948 91588',
  phoneHref: 'tel:+919894891588',
  whatsappNumber: '919894891588', // Country code + number, digits only for wa.me link
  whatsappDisplay: '+91 98948 91588',
  whatsappPrefill:
    'Hello GOLDEN SPEAR team, I would like to enquire about precision CNC machining / industrial job work.',
  email: 'gsgoldenspear@gmail.com',
  emailHref: 'mailto:gsgoldenspear@gmail.com',
  addressLine1: 'SF.No.73/1 Kunninayakar Thottam',
  addressLine2: 'Chinnavedampatti, Coimbatore, Tamilnadu -641049',
  workingHours: 'Mon – Sat: 08:30 AM – 07:30 PM IST',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Chinnavedampatti,+Coimbatore,+Tamil+Nadu+641049&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=SF.No.73%2F1+Kunninayakar+Thottam,+Chinnavedampatti,+Coimbatore,+Tamil+Nadu+641049',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=GOLDEN+SPEAR+Chinnavedampatti+Coimbatore',
  googleWriteReviewUrl:
    'https://www.google.com/maps/search/?api=1&query=GOLDEN+SPEAR+Chinnavedampatti+Coimbatore',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Machinery', href: '#machinery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_METRICS = [
  { value: '±0.005 mm', label: 'Dimensional Tolerance' },
  { value: '24 / 7', label: 'Automated Production Capability' },
  { value: '99.4%', label: 'On-Time Dispatch Rate' },
  { value: '500+', label: 'Custom Industrial SKUs Delivered' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    code: '01 / ACCURACY',
    title: 'Micron-Level Repeatability',
    text: 'Every turned shaft, flange, and milled housing is machined under strict thermal and geometric process controls.',
  },
  {
    code: '02 / QUALITY',
    title: '100% Stage Inspection',
    text: 'Multi-stage metrology verification from raw billet certification to final CMM and bore-gauge validation.',
  },
  {
    code: '03 / DELIVERY',
    title: 'Committed Lead Times',
    text: 'Structured job scheduling and preventive maintenance ensure reliable turnaround for urgent and batch orders.',
  },
  {
    code: '04 / PARTNERSHIP',
    title: 'Customer-First Engineering',
    text: 'Collaborative DFM feedback to optimize cycle time, material yield, and component longevity.',
  },
];

export const SERVICES = [
  {
    id: 'cnc-lathe-turning',
    code: 'SRV-01',
    title: 'CNC Lathe Turning',
    image: '/images/hero-cnc-lathe.jpg',
    tolerance: '±0.005 mm',
    capacity: 'Ø 10 mm – Ø 420 mm',
    description:
      'High-speed, multi-axis CNC lathe turning for concentric shafts, sleeves, threaded spindles, and hydraulic couplings with mirror-grade surface finish.',
  },
  {
    id: 'cnc-machining',
    code: 'SRV-02',
    title: 'CNC Machining',
    image: '/images/cnc-shopfloor.jpg',
    tolerance: '±0.008 mm',
    capacity: 'Low to High Volume',
    description:
      'End-to-end automated CNC machining across alloy steel, SS 304/316, titanium, brass, and aerospace aluminum with consistent batch-to-batch repeatability.',
  },
  {
    id: 'vmc-machining',
    code: 'SRV-03',
    title: 'VMC Machining',
    image: '/images/vmc-machining.jpg',
    tolerance: '±0.005 mm',
    capacity: 'Up to 1200 × 650 mm',
    description:
      'Precision 3-axis and 4-axis Vertical Machining Center operations for complex pockets, contoured manifolds, precision die plates, and structural housings.',
  },
  {
    id: 'precision-component-manufacturing',
    code: 'SRV-04',
    title: 'Precision Component Manufacturing',
    image: '/images/precision-shafts.jpg',
    tolerance: 'Ra 0.4 µm Finish',
    capacity: 'OEM & Tier-1 Grade',
    description:
      'Turnkey production of mission-critical mechanical assemblies, valve bodies, gear blanks, and drive components built to international engineering prints.',
  },
  {
    id: 'custom-metal-fabrication',
    code: 'SRV-05',
    title: 'Custom Metal Fabrication',
    image: '/images/machined-components.jpg',
    tolerance: 'ISO 2768-f / m',
    capacity: 'Steel, Al & Exotic Alloys',
    description:
      'Integrated heavy and light metal fabrication paired with post-weld CNC stress-relief machining for distortion-free industrial frames and brackets.',
  },
  {
    id: 'industrial-job-work',
    code: 'SRV-06',
    title: 'Industrial Job Work',
    image: '/images/cnc-shopfloor.jpg',
    tolerance: 'Batch Verified',
    capacity: 'Rapid Setup & Dispatch',
    description:
      'Dedicated contract CNC turning and VMC job work supporting OEM supply chains, plant maintenance spares, and recurring production schedules.',
  },
  {
    id: 'prototype-development',
    code: 'SRV-07',
    title: 'Prototype Development',
    image: '/images/quality-metrology.jpg',
    tolerance: 'DFM Validated',
    capacity: '1 – 50 Units Rapid',
    description:
      'Fast-track engineering prototypes from CAD/STEP files with manufacturability optimization before committing to full-scale tooling and batch production.',
  },
  {
    id: 'custom-engineering-solutions',
    code: 'SRV-08',
    title: 'Custom Engineering Solutions',
    image: '/images/vmc-machining.jpg',
    tolerance: 'Full Assembly QA',
    capacity: 'Concept to Component',
    description:
      'Tailored reverse engineering, fixture design, sub-assembly machining, and surface treatment coordination for specialized industrial sectors.',
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'CNC Machined Components',
  'Precision Metal Shafts',
  'Industrial Machine Parts',
  'Turned Metal Components',
  'VMC Machined Components',
  'CNC Working Process',
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'CNC Machined Manifold & Flange Suite',
    category: 'CNC Machined Components',
    material: 'SS 316L / 6061-T6 Aluminum',
    tolerance: '±0.005 mm',
    image: '/images/machined-components.jpg',
    description:
      'Multi-face precision drilled flanges, hydraulic manifolds, and spur gears finished to burr-free export quality.',
  },
  {
    id: 'gal-2',
    title: 'Precision Stepped Stainless Shafts',
    category: 'Precision Metal Shafts',
    material: 'EN24 / SS 410 Hardened',
    tolerance: '±0.004 mm Concentricity',
    image: '/images/precision-shafts.jpg',
    description:
      'High-concentricity drive shafts, stepped rotor spindles, and precision-ground bearing journals for heavy rotation equipment.',
  },
  {
    id: 'gal-3',
    title: 'VMC Machined Aerospace Billet Housing',
    category: 'VMC Machined Components',
    material: '7075-T6 Aerospace Aluminum',
    tolerance: '±0.005 mm',
    image: '/images/vmc-machining.jpg',
    description:
      'Complex deep-pocket milling and simultaneous 4-axis contouring executed on high-rigidity Vertical Machining Centers.',
  },
  {
    id: 'gal-4',
    title: 'High-Speed CNC Lathe Turning Process',
    category: 'CNC Working Process',
    material: 'Alloy Steel / Titanium',
    tolerance: 'Ra 0.4 µm Surface',
    image: '/images/hero-cnc-lathe.jpg',
    description:
      'Live turret CNC turning operation achieving mirror-finish diameters, precision threads, and repeatable groove geometry.',
  },
  {
    id: 'gal-5',
    title: 'Turned Brass & Steel Hydraulic Couplings',
    category: 'Turned Metal Components',
    material: 'Free-Machining Brass / SS 304',
    tolerance: 'ISO Metric / NPT Threads',
    image: '/images/precision-shafts.jpg',
    description:
      'Leak-proof turned fittings, threaded bushings, and high-pressure pneumatic/hydraulic adapter sleeves.',
  },
  {
    id: 'gal-6',
    title: 'Industrial Machine Parts & Gear Assemblies',
    category: 'Industrial Machine Parts',
    material: '20MnCr5 Case-Hardened Steel',
    tolerance: '±0.008 mm',
    image: '/images/machined-components.jpg',
    description:
      'Custom sprockets, precision bearing housings, and structural actuator brackets engineered for continuous duty cycles.',
  },
  {
    id: 'gal-7',
    title: 'Metrological Calibration & Quality Verification',
    category: 'CNC Working Process',
    material: 'Granite Plate & Digital Inspection',
    tolerance: '100% Lot Traceable',
    image: '/images/quality-metrology.jpg',
    description:
      'Every critical dimension is inspected on calibrated granite plates using digital micrometers, bore gauges, and height gauges.',
  },
  {
    id: 'gal-8',
    title: 'Automated Multi-Machine Production Bay',
    category: 'CNC Working Process',
    material: 'Climate-Controlled Shopfloor',
    tolerance: '24/7 Lights-Out Capable',
    image: '/images/cnc-shopfloor.jpg',
    description:
      'Synchronized CNC turning and VMC machining cells delivering consistent output for domestic and international OEMs.',
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 'precision',
    number: '01',
    title: 'High Precision Machining',
    metric: '±0.005 mm',
    description:
      'Rigid machine tool beds, carbide/CBN tooling, and closed-loop CNC feedback deliver exceptional dimensional accuracy on every part.',
  },
  {
    id: 'quality',
    number: '02',
    title: 'Quality Assurance',
    metric: '100% Inspected',
    description:
      'First-article approval, in-process SPC checks, and full material traceability ensure zero-defect shipments to your assembly line.',
  },
  {
    id: 'machinery',
    number: '03',
    title: 'Modern Machinery',
    metric: 'Multi-Axis CNC',
    description:
      'Continuously upgraded CNC turning centers, 4-axis VMCs, and precision grinding infrastructure handle complex geometries effortlessly.',
  },
  {
    id: 'team',
    number: '04',
    title: 'Skilled Technical Team',
    metric: '15+ Yrs Exp.',
    description:
      'Experienced CAD/CAM programmers, master machinists, and quality engineers collaborate closely from blueprint to final dispatch.',
  },
  {
    id: 'delivery',
    number: '05',
    title: 'On-Time Delivery',
    metric: '99.4% OTD',
    description:
      'Lean production scheduling, proactive tool-life management, and buffer capacity protect your supply chain timelines.',
  },
  {
    id: 'pricing',
    number: '06',
    title: 'Competitive Pricing',
    metric: 'Optimized Yield',
    description:
      'Smart fixture design and cycle-time optimization lower unit manufacturing cost without ever compromising metallurgical integrity.',
  },
  {
    id: 'satisfaction',
    number: '07',
    title: 'Customer Satisfaction',
    metric: 'Long-Term OEMs',
    description:
      'Transparent communication, rapid prototype turnaround, and responsive after-sales engineering support build lasting client trust.',
  },
];

export const MACHINERY_FLEET = [
  {
    id: 'cnc-lathe-fleet',
    tag: 'TURNING CENTERS',
    name: 'Heavy-Duty Slant Bed CNC Lathe Centers',
    image: '/images/hero-cnc-lathe.jpg',
    description:
      'High-torque rigid slant-bed CNC turning centers engineered for continuous heavy cuts, precision threading, and mirror-finish shaft production.',
    specs: [
      { label: 'Max Turning Diameter', value: 'Ø 420 mm' },
      { label: 'Max Turning Length', value: '1,000 mm' },
      { label: 'Spindle Speed', value: '4,500 RPM' },
      { label: 'Repeatability', value: '±0.003 mm' },
    ],
  },
  {
    id: 'vmc-fleet',
    tag: 'VERTICAL MACHINING',
    name: 'High-Speed 3 & 4-Axis VMC Machining Centers',
    image: '/images/vmc-machining.jpg',
    description:
      'Precision-balanced BT40/BT50 Vertical Machining Centers with 24-tool ATC and rotary 4th-axis indexing for intricate prismatic and contoured parts.',
    specs: [
      { label: 'X / Y / Z Travel', value: '1200 × 650 × 600 mm' },
      { label: 'Spindle Taper', value: 'BT40 / 12,000 RPM' },
      { label: 'Tool Magazine', value: '24-Station ATC' },
      { label: 'Positioning Accuracy', value: '±0.005 mm' },
    ],
  },
  {
    id: 'metrology-auxiliary',
    tag: 'INSPECTION & SUPPORT',
    name: 'Precision Metrology, Bandsaw & Surface Finishing Bay',
    image: '/images/quality-metrology.jpg',
    description:
      'Dedicated CNC billet cutting, cylindrical grinding, tapping, and calibrated metrology room supporting complete end-to-end industrial job work.',
    specs: [
      { label: 'Height & Bore Gauges', value: '0.001 mm Resolution' },
      { label: 'Granite Surface Plate', value: 'Grade 00 Certified' },
      { label: 'Raw Stock Capacity', value: 'Automatic Bar & Billet Saw' },
      { label: 'Shopfloor Environment', value: 'Controlled & Traceable' },
    ],
  },
];

export const SOCIAL_LINKS = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com', id: 'linkedin' },
  { name: 'Instagram', href: 'https://www.instagram.com', id: 'instagram' },
  { name: 'YouTube', href: 'https://www.youtube.com', id: 'youtube' },
  { name: 'X', href: 'https://x.com', id: 'twitter' },
];
