// Static content for the DoorHan page (/doorhan-by-dosteen).
export const doorHanData = {
  // From "DoorHan Main Landing Page: SEO". Same shape as the CMS seo fields, read by buildMetadata;
  // canonical and og:url come from the page path, resolved against BASE_URL (https://www.dosteen.com live).
  seo: {
    metaTitle: "DoorHan by Dosteen | Door & Access Systems in UAE & Oman",
    metaDescription:
      "Explore DoorHan by Dosteen: industrial doors, garage doors, roller shutters, docking systems and automation, supplied and installed in the UAE and Oman.",
    ogTitle: "DoorHan by Dosteen | Access Engineering Solutions",
    ogDescription:
      "DoorHan by Dosteen: industrial doors, garage doors, roller shutters, docking systems and automation for projects across the UAE and Oman.",
    ogImage: "/assets/images/doorhan/banner.jpg",
    ogImageAlt: "DoorHan industrial sectional door on a grey warehouse facade",
    twitterImage: "/assets/images/doorhan/banner.jpg",
    twitterImageAlt: "DoorHan industrial sectional door on a grey warehouse facade",
    // The FAQPage schema is built from faqSection on the page, so it always matches the visible answers.
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": "https://www.dosteen.com/doorhan-by-dosteen#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.dosteen.com/" },
        { "@type": "ListItem", position: 2, name: "DoorHan by Dosteen", item: "https://www.dosteen.com/doorhan-by-dosteen" },
      ],
    },
  },
  // Rendered with the shared FAQ section (same as BIM, CSI and garage doors). The accordion opens the 2nd item by default.
  // Copy from "DoorHan by Dosteen Main Landing Page Content"; answer 5 uses the newer wording from the SEO doc's FAQ schema.
  // Questions render as h3 (SEO heading structure).
  faqSection: {
    title: "Frequently Asked Questions",
    items: [
      {
        id: "doorhan-faq-1",
        question: "Which DoorHan products does Dosteen supply and install?",
        answer:
          "Dosteen's DoorHan portfolio covers five main categories: industrial doors, garage doors, roller shutters, docking systems and door automation. Each category includes different systems for specific access and operational requirements. Visit the relevant solution page or contact our team to discuss the product options available for your project.",
      },
      {
        id: "doorhan-faq-2",
        question: "Can DoorHan systems be customised to suit specific project requirements?",
        answer:
          "Product configurations can be selected according to opening dimensions, site conditions, and intended use, subject to the options available for each model. Depending on the system, requirements may include finishes, insulation, glazing, and automation. Dosteen can review the project details and help establish the appropriate specification through a site assessment and technical consultation.",
      },
      {
        id: "doorhan-faq-3",
        question: "Are DoorHan systems suitable for high-temperature and dusty environments?",
        answer:
          "The suitability of a DoorHan system depends on its design, configuration and operating conditions. Factors such as panel insulation, perimeter sealing, hardware selection and drive duty cycle should be considered when specifying products for environments exposed to heat and dust. Dosteen can assess these conditions and recommend a suitable configuration.",
      },
      {
        id: "doorhan-faq-4",
        question: "Does Dosteen provide maintenance and after-sales support for DoorHan products?",
        answer:
          "Dosteen provides support for DoorHan installations beyond product supply, with maintenance and service options subject to the agreed scope. Periodic checks of operating mechanisms, seals and safety components can help identify wear and maintenance needs. Contact the team to discuss service arrangements and the availability of an annual maintenance contract.",
      },
      {
        id: "doorhan-faq-5",
        question: "What standards and certifications do DoorHan products comply with?",
        answer:
          "Applicable standards depend on the product category and model. DoorHan states that its sectional doors, rapid roll-up gates and loading dock levelers are certified to EN 13241-1 (CE marking) and manufactured under an ISO 9001:2015 quality management system. Product-specific declarations, test reports and certificates should be checked against the selected system. Contact Dosteen to request the relevant technical documentation.",
      },
    ],
  },
  // Case studies shown in the "Related Case Studies" slider, in this order (project slugs from the admin).
  // The section is left out when none of the slugs resolve.
  relatedSection: {
    title: "Featured Case Studies",
    buttonText: "All Projects",
    projectSlugs: ["new-york-university-abu-dhabi", "cleveland-clinic-abu-dhabi", "dwtc-phase-1-2"],
  },
  bannerSection: {
    title: "DoorHan Access Systems for Projects Across the UAE and Oman",
    description:
      "From industrial and residential openings to loading bay operations, Dosteen brings DoorHan doors, shutters and automation systems to projects across the region.",
    buttonText: "Request a Quote",
    buttonLink: "/contact-us#contact-form",
    image: "/assets/images/doorhan/banner.jpg",
    imageAlt: "DoorHan industrial sectional door on a grey warehouse facade",
  },
  // Rendered with the About page's AboutDetails section (description is HTML).
  // titlePrefix completes the SEO h2 ("About DoorHan: Manufacturing Expertise…") without showing on screen.
  aboutSection: {
    titlePrefix: "About DoorHan:",
    title: "Manufacturing Expertise Across Doors and Automation",
    description:
      "DoorHan develops and manufactures systems for building access, vehicle entry and industrial operations. Its portfolio spans industrial and garage doors, roller shutters, docking equipment and automation technologies, serving a range of residential, commercial and industrial applications. Through its collaboration with Dosteen, these product systems are made available to projects across the UAE and Oman. The partnership connects DoorHan's product engineering and manufacturing capabilities with Dosteen's regional project knowledge, helping clients address product selection, technical specification and installation requirements through a coordinated delivery process.",
  },
  // Cards link to the DoorHan detail pages. Photos are the design's (314x375, the card size at 1920).
  // cardTitlePrefix completes each card's SEO h3 ("DoorHan Industrial Doors") without showing on screen.
  solutionsSection: {
    title: "Explore DoorHan Solutions by Dosteen",
    cardTitlePrefix: "DoorHan",
    description:
      "From high-cycle industrial doors to automated garage doors, the DoorHan range covers the openings that help facilities maintain security, efficiency and operational continuity. Explore each category to find a suitable system for your project.",
    items: [
      {
        title: "Industrial Doors",
        image: "/assets/images/doorhan/solutions/industrial-doors.jpg",
        imageAlt: "DoorHan insulated industrial sectional doors with vision windows in a warehouse",
        link: "/doorhan-by-dosteen/industrial-doors",
      },
      {
        title: "Door Automation",
        image: "/assets/images/doorhan/solutions/door-automation.jpg",
        imageAlt: "Pair of automatic glass revolving doors in a building lobby",
        link: "/doorhan-by-dosteen/automation",
      },
      {
        title: "Roller Shutters",
        image: "/assets/images/doorhan/solutions/roller-shutters.jpg",
        imageAlt: "See-through roller shutter at a shopping mall storefront",
        link: "/doorhan-by-dosteen/roller-shutters",
      },
      {
        title: "Docking Systems",
        image: "/assets/images/doorhan/solutions/docking-systems.jpg",
        imageAlt: "Blue dock leveller and sectional doors at a warehouse loading bay",
        link: "/doorhan-by-dosteen/docking-systems",
      },
      {
        title: "Garage Doors",
        image: "/assets/images/doorhan/solutions/garage-doors.jpg",
        imageAlt: "Dark grey sectional garage door on a modern villa",
        link: "/doorhan-by-dosteen/garage-doors",
      },
    ],
  },
  // Rendered with the BIM page's capabilities section.
  deliverySection: {
    title: "Manufactured by DoorHan. Delivered by Dosteen.",
    items: [
      {
        image: "/assets/images/doorhan/icons/manufacturer-engineered-quality.svg",
        imageAlt: "Gear with check mark icon",
        title: "Manufacturer-Engineered Quality",
        description:
          "Product performance begins with how individual components work together. DoorHan's manufacturing portfolio includes door panels, operating mechanisms, drives, and control systems designed for different applications. Dosteen brings these products into project specifications, helping ensure that the selected system and its components are appropriate for the intended opening and operating requirements.",
      },
      {
        image: "/assets/images/doorhan/icons/regional-conditions.svg",
        imageAlt: "Engineer with hard hat icon",
        title: "Engineered for Regional Conditions",
        description:
          "Temperature, dust exposure, and frequent operation can influence the selection of an access system. Dosteen considers site conditions, opening dimensions and usage patterns when recommending suitable configurations. Insulation, perimeter sealing, and drive selection are among the factors assessed to match the product to the facility's operating environment.",
      },
      {
        image: "/assets/images/doorhan/icons/survey-to-handover.svg",
        imageAlt: "Hand supporting a person icon",
        title: "One Partner, From Survey to Handover",
        description:
          "A successful installation requires more than selecting the right product. Dosteen coordinates the project requirements, product supply and installation process, including the setup and commissioning of relevant operating and safety components. This provides clients with a consistent point of contact from the initial assessment through to system handover, subject to the agreed project scope.",
      },
      {
        image: "/assets/images/doorhan/icons/lifecycle-support.svg",
        imageAlt: "Person within circular arrows icon",
        title: "Lifecycle Support Across the UAE and Oman",
        description:
          "Access systems require periodic attention to maintain their operating condition. Dosteen provides maintenance and service support, with options such as preventive maintenance and annual maintenance contracts subject to confirmation of the applicable scope. Inspections can cover key operating components, seals and safety devices to identify maintenance requirements.",
      },
    ],
  },
  // Rendered with the shared CtaSection. Phone-number button links become tel: links.
  ctaSection: {
    title: "Let's Find Your DoorHan Solution.",
    description:
      "Share your requirements, and our engineers will help specify a suitable DoorHan system for your facility.",
    items: [
      { buttonText: "Request a Quote", buttonLink: "/contact-us#contact-form" },
      { buttonText: "Speak to Our Team", buttonLink: "+97142582321" },
    ],
  },
};

export type DoorHanData = typeof doorHanData;
