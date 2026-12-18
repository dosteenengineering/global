// Static content for the AMC page (/amc-services).
export const amcData = {
  // From "Dosteen AMC Page : SEO". Same shape as the CMS seo fields, read by buildMetadata;
  // canonical and og:url come from the page path, resolved against BASE_URL (https://www.dosteen.com live).
  seo: {
    metaTitle: "Maintenance for Engineered Building Systems | Dosteen AMC",
    metaDescription:
      "Annual maintenance contracts for entrance systems, gates, docking, fire protection and parking systems across the UAE and Oman. Request an AMC proposal.",
    ogTitle: "AMC Services for Doors, Gates & Fire Systems | UAE & Oman",
    ogDescription:
      "Scheduled inspection, servicing and repair for industrial and commercial building systems across the UAE and Oman. Request an AMC proposal from Dosteen.",
    // The doc leaves the OG image to be supplied (1200x630); the banner photo stands in until then.
    ogImage: "/assets/images/amc/banner.jpg",
    ogImageAlt: "Technician inspecting an operable partition panel in an open-plan office space",
    twitterImage: "/assets/images/amc/banner.jpg",
    twitterImageAlt: "Technician inspecting an operable partition panel in an open-plan office space",
    // The FAQPage schema is built from faqSection on the page, so it always matches the visible answers.
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.dosteen.com/" },
        { "@type": "ListItem", position: 2, name: "AMC Services", item: "https://www.dosteen.com/amc-services" },
      ],
    },
  },
  // H1 per the user (the SEO doc's heading structure suggests "Annual Maintenance Contract (AMC) Services in the UAE and Oman").
  bannerSection: {
    title: "Annual Maintenance & Repair Contracts (AMC) Across the UAE and Oman",
    description: "Scheduled inspection, servicing, and repair for industrial and commercial facilities.",
    image: "/assets/images/amc/banner.jpg",
    imageAlt: "Technician inspecting an operable partition panel in an open-plan office space",
  },
  // Rendered with the About page's AboutDetails section (description is HTML; the empty paragraph is the gap between paragraphs).
  scopeSection: {
    title: "Scope of Our AMC Services",
    description:
      "<p>An Annual Maintenance Contract (AMC) is an agreed service arrangement covering the inspection, servicing and repair of installed building systems. Each contract is developed around the equipment present at the facility, its operating requirements and a maintenance schedule established with the client.</p><p><br /></p><p>The scope can include preventive and corrective maintenance. Preventive work involves scheduled inspections, lubrication, adjustments and functional checks, while corrective maintenance focuses on identifying faults, assessing defects and carrying out the necessary repairs to restore system operation.</p>",
  },
  // Cards link to the solution pages. Photos are the design's (398x252, the card size at 1920).
  systemsSection: {
    title: "Systems Covered Under Our AMC",
    items: [
      {
        title: "Entrance Systems",
        description: "Operator and sensor testing, safety-device checks, alignment, guide and seal inspection.",
        image: "/assets/images/amc/systems/entrance-systems.jpg",
        imageAlt: "Grey roller shutter entrances along a building facade",
        link: "/solutions/entrance-systems",
      },
      {
        title: "Docking Solutions",
        description: "Hydraulic checks, lip and hinge inspection, dock seal condition and bumper wear assessment.",
        image: "/assets/images/amc/systems/docking-solutions.jpg",
        imageAlt: "Dock shelter around a sectional loading bay door",
        link: "/solutions/docking-solutions",
      },
      {
        title: "Automated Gate Systems",
        description: "Operator servicing, photocell and safety-edge testing, hinge, track and limit adjustment.",
        image: "/assets/images/amc/systems/automated-gate-systems.jpg",
        imageAlt: "Black slatted automated gate across a villa driveway",
        link: "/solutions/automated-gate-systems",
      },
      {
        title: "Bespoke Steel Gates",
        description: "Hinge and bearing lubrication, weld inspection, corrosion protection and locking mechanism checks.",
        image: "/assets/images/amc/systems/bespoke-steel-gates.jpg",
        imageAlt: "Ornamental black steel double swing gate",
        link: "/solutions/bespoke-steel-gates",
      },
      {
        title: "Fire Protection Systems",
        description: "Periodic inspection, performance testing, operational checks and Civil Defence recertification support.",
        image: "/assets/images/amc/systems/fire-protection-systems.jpg",
        imageAlt: "Fire and smoke curtains deployed along a building corridor",
        link: "/solutions/fire-protection-systems",
      },
      {
        title: "Flood Barriers",
        description: "Seal inspection, deployment checks, storage condition and pre-season readiness assessment.",
        image: "/assets/images/amc/systems/flood-barriers.jpg",
        imageAlt: "Aluminium flood barrier fitted across a garage opening",
        link: "/solutions/flood-barriers",
      },
      {
        title: "Multi-Parking Systems",
        description: "Hydraulic and drive servicing, platform safety-lock checks, sensor testing and structural inspection.",
        image: "/assets/images/amc/systems/multi-parking-systems.jpg",
        imageAlt: "Two-level car parking lift holding four cars",
        link: "/solutions/multi-parking-systems",
      },
    ],
  },
  // Rendered with the BIM page's process timeline.
  processSection: {
    title: "AMC Service Process",
    items: [
      {
        _id: "amc-step-1",
        title: "Site Survey and Asset Audit",
        description: "Our team records each installed system, its location, usage pattern and relevant operating conditions.",
      },
      {
        _id: "amc-step-2",
        title: "Baseline Condition Report",
        description: "An initial assessment documents system condition, existing defects and maintenance requirements for each asset.",
      },
      {
        _id: "amc-step-3",
        title: "Agreed Maintenance Schedule",
        description: "The maintenance scope and visit frequency are established according to system type, usage and operational risk.",
      },
      {
        _id: "amc-step-4",
        title: "Scheduled Visits and Testing",
        description: "Preventive servicing and functional checks are performed in accordance with the agreed maintenance schedule.",
      },
      {
        _id: "amc-step-5",
        title: "Service Reporting",
        description: "A service report records completed activities, inspection findings and any corrective work recommended.",
      },
      {
        _id: "amc-step-6",
        title: "Review and Renewal",
        description: "The contract scope and asset condition are reviewed before renewal, with schedule adjustments made where necessary.",
      },
    ],
  },
  // Two sector cards (photo over a label bar). Photos are the design's (825x378, the card size at 1920).
  // TODO: links point to the sector solution pages until AMC sector pages exist.
  sectorSection: {
    title: "Specialised AMC Services by Sector",
    items: [
      {
        title: "Commercial AMC Services",
        image: "/assets/images/amc/sector/commercial-amc-services.jpg",
        imageAlt: "Row of grey roller shutters along an indoor service corridor",
        link: "/solutions/commercial-engineering-solutions",
      },
      {
        title: "Industrial AMC Services",
        image: "/assets/images/amc/sector/industrial-amc-services.jpg",
        imageAlt: "Large roller shutter above an opening in a building lobby",
        link: "/solutions/industrial-engineering-solutions",
      },
    ],
  },
  // Grey band with four pill-labelled statements (labels are shown in uppercase). Title per the user (the SEO doc
  // suggests "Why Choose Dosteen for AMC"; the design said "Engineering Capability"). The SEO doc lists no h3s
  // under it, so the pills are not headings.
  capabilitySection: {
    title: "Why Dosteen",
    items: [
      {
        label: "Proven Engineering Expertise",
        description: "20,000+ engineering projects delivered across the UAE and Oman.",
      },
      {
        label: "Multi-System Maintenance",
        description: "Seven system types maintained across industrial and commercial facilities.",
      },
      {
        label: "Genuine Parts Supply",
        description: "Genuine spare parts available locally across the UAE and Oman.",
      },
      {
        label: "Manufacturer-Aligned Practices",
        description: "Maintenance procedures aligned with manufacturer guidance for supported systems.",
      },
    ],
  },
  // Rendered with the shared FAQ section (as on DoorHan); the accordion opens the 2nd item by default.
  faqSection: {
    title: "Frequently Asked Questions",
    items: [
      {
        id: "amc-faq-1",
        question: "What is the difference between comprehensive and non-comprehensive AMC?",
        answer:
          "A comprehensive AMC includes scheduled servicing, agreed repair work and replacement parts within the contract scope. A non-comprehensive AMC generally covers scheduled servicing and labour, while replacement parts are quoted separately. Specific exclusions, including damage caused by misuse or impact, should be defined in the contract before commencement.",
      },
      {
        id: "amc-faq-2",
        question: "How often should doors, gates, and shutters be serviced?",
        answer:
          "Maintenance frequency is determined by the equipment type, operating frequency and level of operational risk. Manufacturer recommendations and applicable standards are also considered when establishing the schedule. Dosteen assesses the installed systems during the initial site survey and agrees the maintenance frequency with the facility team.",
      },
      {
        id: "amc-faq-3",
        question: "What is checked during an AMC visit?",
        answer:
          "An AMC visit can include checks of mechanical and electrical components, operating controls, safety devices and structural elements. Fire-rated systems may also require specific inspections and performance checks. The activities depend on the system being maintained, and the findings are documented in the service report.",
      },
      {
        id: "amc-faq-4",
        question: "Which standards does your AMC follow?",
        answer:
          "Maintenance requirements depend on the system and its applicable regulatory framework. Standards such as EN 13241, EN 12453, EN 12604 and EN 12635 may apply to powered doors and gates, subject to verification. Fire-rated and life-safety systems may also fall under relevant UAE and Oman Civil Defence requirements.",
      },
      {
        id: "amc-faq-5",
        question: "What documentation and reports do we receive?",
        answer:
          "Following each maintenance visit, clients receive a service report outlining the work performed, inspection findings and recommended corrective actions. Additional documentation, such as an initial condition report and compliance records, can be included where applicable.",
      },
      {
        id: "amc-faq-6",
        question: "How do you carry out servicing safely in occupied or operational areas?",
        answer:
          "Maintenance activities are planned with consideration for the facility's operating conditions and access requirements. Work should be carried out under approved method statements and risk assessments, with powered equipment isolated before relevant maintenance activities begin.",
      },
    ],
  },
  // Rendered with the shared CtaSection (as on DoorHan). Phone-number links become tel: links.
  // Button labels follow the content doc (the design's first button read "Request a BIM Proposal").
  ctaSection: {
    title: "Plan Your AMC with Dosteen",
    description:
      "Discuss your facility's maintenance requirements with our team and request an AMC proposal based on its installed systems.",
    items: [
      { buttonText: "Request a Quote", buttonLink: "/contact-us#contact-form" },
      { buttonText: "Speak to Our Team", buttonLink: "+97142582321" },
    ],
    phone: "+971 4 258 2321",
  },
};

export type AmcData = typeof amcData;
