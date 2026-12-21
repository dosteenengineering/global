// Static content for the Inside Dosteen (manufacturing & engineering capabilities) page, /inside-dosteen-manufacturing-facility.
export const manufacturingData = {
  // From "Inside Dosteen Page: SEO". Same shape as the CMS seo fields, read by buildMetadata. The doc gives no
  // Twitter title/description, so those fall back to the meta title and description; the OG image is the banner.
  seo: {
    metaTitle: "Inside Dosteen: Manufacturing & Engineering in UAE & Oman",
    metaDescription:
      "Inside Dosteen's UAE & Oman manufacturing and engineering: BIM-coordinated shop drawings, ISO-certified quality, detailed quotations in 48 hours.",
    ogTitle: "Inside Dosteen: Manufacturing & Engineering Capabilities in UAE & Oman",
    ogDescription:
      "BIM-coordinated engineering, certified quality and regional support teams behind every Dosteen building solution across the UAE and Oman.",
    ogImage: "/assets/images/manufacturing/manufacturing-banner.jpg",
    ogImageAlt: "Engineers in hard hats inspecting roller shutters at a newly built facility",
    twitterImage: "/assets/images/manufacturing/manufacturing-banner.jpg",
    twitterImageAlt: "Engineers in hard hats inspecting roller shutters at a newly built facility",
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": "https://www.dosteen.com/inside-dosteen-manufacturing-facility#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.dosteen.com/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Inside Dosteen: Manufacturing Facility",
          item: "https://www.dosteen.com/inside-dosteen-manufacturing-facility",
        },
      ],
    },
  },
  bannerSection: {
    title: "Inside Dosteen: Manufacturing & Engineering Capabilities in UAE & Oman",
    description: "Engineering precision and certified quality behind every Dosteen building solution.",
    buttonText: "Request a Quote",
    buttonLink: "/contact-us#contact-form",
    image: "/assets/images/manufacturing/manufacturing-banner.jpg", // 1920x650, the banner size at 1920
    imageAlt: "Engineers in hard hats inspecting roller shutters at a newly built facility",
  },
  // Text from the "Inside Dosteen" content doc (two paragraphs there; kept as one block as in the design).
  operationSection: {
    title: "The Operation Behind Every Dosteen Solution",
    description:
      "Headquartered in Dubai with operations across Oman, Dosteen has delivered engineered building solutions since 1999. Our regional manufacturing and engineering expertise is backed by partnerships with leading international manufacturers. Local warehousing, on-ground engineers and responsive support teams across UAE & Oman serve every project, from specification and BIM coordination through installation, testing and post-handover support.",
    image: "/assets/images/manufacturing/operation-roll-forming-line.jpg", // 857x540, the photo size at 1920
    imageAlt: "Dosteen technicians operating a roll-forming line at the manufacturing facility",
  },
  virtualTourSection: {
    title: "Take a Virtual Tour of Dosteen",
    description: "Explore the Dosteen facility through a virtual tour",
    buttonText: "Start Virtual Tour",
    // TODO: tour URL not supplied yet; while empty the button renders without a link.
    buttonLink: "",
  },
  // Card text from the "Inside Dosteen" content doc. Cards link to the sector pages.
  buildingTypesSection: {
    title: "Built to Specification Across Every Building Type",
    description: [
      "From private villas to government facilities, Dosteen delivers engineered building solutions across residential, commercial, industrial and government projects, with custom solutions available to exact project requirements.",
      "Every system is specified against UAE & Oman compliance standards, covering fire ratings, wind load criteria, operational cycle ratings and finish requirements.",
    ],
    items: [
      {
        title: "Residential Developments",
        description:
          "Access, protection and comfort systems for villas and residential communities, from garage doors and steel gates to flood barriers, shading and pool covers.",
        image: "/assets/images/services/banner.jpg",
        imageAlt: "Modern villa with wide dark-clad garage doors and a paved driveway",
        link: "/solutions/residential-engineering-solutions",
      },
      {
        title: "Commercial Buildings",
        description:
          "Entrance, fire protection and multi-parking systems for commercial buildings, supported by docking solutions, flood barriers, tensile shades and garbage and linen chutes.",
        image: "/images/fire-rated-shutters.webp",
        imageAlt: "Two fire-rated roller shutters set into an orange commercial facade",
        link: "/solutions/commercial-engineering-solutions",
      },
      {
        title: "Industrial Facilities",
        description:
          "Docking, entrance and automated gate systems for industrial facilities, with fire protection, traffic safety, multi-parking, flood barriers and architectural shades.",
        image: "/images/spiral-doors.webp",
        imageAlt: "Row of glazed high-speed doors along an industrial facility",
        link: "/solutions/industrial-engineering-solutions",
      },
      {
        title: "Government Facilities",
        description:
          "High-security systems for government facilities, including mantrap security doors, vault doors, blast doors and glass windows, security shutters and bespoke steel gates.",
        // The design's photo, supplied at 398x252 (1x); a larger copy would be sharper on high-density screens.
        image: "/assets/images/manufacturing/government-facilities-security-doors.jpg",
        imageAlt: "Grey security doors along a high-bay secure facility hall",
        link: "/solutions/government-engineering-solutions",
      },
    ],
  },
  coordinationSection: {
    title: "Coordinated in the Model Before It Reaches Site",
    description: [
      "Dosteen’s engineering team works in Revit and AutoCAD to produce BIM-coordinated shop drawings, resolving clashes with MEP and structural models before construction begins.",
      "Every system is supported by CSI MasterFormat 2018 specifications, with UAE & Oman compliance references included as standard and custom specifications delivered within five working days.",
    ],
    image: "/assets/images/manufacturing/engineer-cad-shop-drawings.jpg", // 857x540, the photo size at 1920
    imageAlt: "Dosteen engineer reviewing sectional door shop drawings in AutoCAD at a dual-screen workstation",
    capabilities: [
      {
        label: "BIM-Coordinated Shop Drawings",
        description:
          "Installation-ready drawings coordinated with the project’s MEP and structural models before issue, delivered from LOD 200 to LOD 400.",
      },
      {
        label: "Clash Detection & Resolution",
        description:
          "Dosteen models are federated against the full project model in Navisworks or BIM 360, with all clashes resolved before construction issue.",
      },
      {
        label: "As-Built Models & COBie Data",
        description:
          "As-built models reflecting the final installed position of every system, with COBie FM data delivered at handover.",
      },
      {
        label: "CSI MasterFormat Specifications",
        description:
          "Three-part specification sections with Dubai Civil Defence, Abu Dhabi Civil Defence and ROP compliance references built in.",
      },
    ],
    processTitle: "Our Engineering Process",
    steps: [
      { title: "BEP Review", description: "LOD, file formats, milestones and naming conventions confirmed at appointment." },
      { title: "Model Build", description: "Revit families created for every system, parameterised to the required LOD." },
      { title: "Clash Detection", description: "Models federated with MEP and structural; all clashes resolved before construction issue." },
      { title: "Construction Issue", description: "Shop drawings, fixing schedules and installation sequences issued to programme milestones." },
      { title: "Handover", description: "As-built models delivered to support FM, COBie and Civil Defence record submissions." },
    ],
  },
  deliverySection: {
    title: "Delivery Proven Across UAE & Oman",
    description: [
      "Dosteen serves developers, contractors and government entities across UAE & Oman, and reaches the wider GCC through authorised distributors and direct project supply.",
      "Across data centres, museums, healthcare and education facilities, our teams deliver engineered solutions on time, on specification and fully certified.",
    ],
    buttonText: "View All Case Studies",
    buttonLink: "/case-studies",
    stats: [
      { value: "25+", label: "Years in UAE & Oman" },
      { value: "20,000+", label: "Projects Delivered" },
      { value: "20+", label: "Global Technology Partners" },
      { value: "10+", label: "Export Countries" },
      { value: "48 Hours", label: "To a Detailed Quotation" },
    ],
  },
  // Same certificate images and alt text as the Awards & Certifications page (/about/awards)
  qualitySection: {
    title: "Quality Built Into Every Stage",
    certificates: [
      {
        title: "ISO 9001",
        image: "/images/intertek-iso-9001-certificate.webp",
        imageAlt: "Intertek ISO 9001:2015 certificate – Dosteen Doors and Shutters LLC",
      },
      {
        title: "ISO 14001",
        image: "/images/intertek-iso-14001-certificate.webp",
        imageAlt: "Intertek ISO 14001:2015 certificate – Dosteen Doors and Shutters LLC",
      },
      {
        title: "ISO 45001",
        image: "/images/intertek-iso-45001-certificate.webp",
        imageAlt: "Intertek ISO 45001:2018 certificate – Dosteen Doors and Shutters LLC",
      },
      {
        title: "UL 10B",
        image: "/images/ul-10b-certificate-rolling-steel-fire-doors.webp",
        imageAlt: "UL 10B certificate of compliance – rolling steel fire doors",
      },
    ],
    buttonText: "View All Certifications",
    buttonLink: "/about/awards",
  },
  // Description from the "Inside Dosteen" content doc. Photos are the design's (540x336, the card size at 1920), from the
  // user's closer-look folder; Production Process was cropped to the photo (its export included the caption).
  closerLookSection: {
    title: "A Closer Look Inside Dosteen",
    description:
      "See the engineering teams, processes and quality checks behind every Dosteen building solution.",
    buttonText: "View More",
    buttonLink: "/gallery",
    items: [
      {
        title: "Engineering & BIM Coordination",
        image: "/assets/images/manufacturing/closer-look/engineering-bim-coordination.jpg",
        imageAlt: "Engineers reviewing a coordinated BIM model on a large display in a design office",
      },
      {
        title: "Production Process",
        image: "/assets/images/manufacturing/closer-look/production-process.jpg",
        imageAlt: "Welder fabricating steel components in the Dosteen production facility",
      },
      {
        title: "Assembly Process",
        image: "/assets/images/manufacturing/closer-look/assembly-process.jpg",
        imageAlt: "Technicians assembling an operable partition wall",
      },
      {
        title: "Quality Inspection",
        image: "/assets/images/manufacturing/closer-look/quality-inspection.jpg",
        imageAlt: "Inspectors checking a red double fire-rated door on the factory floor",
      },
      {
        title: "Regional Warehousing",
        image: "/assets/images/manufacturing/closer-look/regional-warehousing.jpg",
        imageAlt: "Yellow sectional loading doors at a regional warehouse",
      },
      {
        title: "Installation on Site",
        image: "/assets/images/manufacturing/closer-look/installation-on-site.jpg",
        imageAlt: "Technicians installing a roller shutter on site",
      },
    ],
  },
  // Rendered with the shared CtaSection (as on AMC, DoorHan and BIM); no phone line. Button labels follow the content doc
  // (the design's first button read "Request a BIM Proposal"). Phone-number button links become tel: links.
  ctaSection: {
    title: "Bring Dosteen’s Capabilities to Your Next Project",
    description:
      "Our engineering team will review your project requirements, recommend a compliant solution and provide a detailed quotation within 48 hours.",
    items: [
      { buttonText: "Request a Quote", buttonLink: "/contact-us#contact-form" },
      { buttonText: "Speak to Our Team", buttonLink: "+97142582321" },
    ],
  },
};

export type ManufacturingData = typeof manufacturingData;
