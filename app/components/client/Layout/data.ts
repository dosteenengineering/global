export const footerData = {
  logo: {
    src: "/assets/logos/logo-primary-full.png",
    alt: "Dosteen – Engineering Peace of Mind",
  },
  contact: {
    email2: "info.mct@dosteen.com",
    email: "Info.dxb@dosteen.com",
    phone2: "+968 24 876 600",
    phone: "+971 4 2582321",
  },
  socials: [
    { name: "instagram", href: "https://www.instagram.com/dosteen.engineering/", icon: "/assets/icons/footer/social/instagram.svg" },
    { name: "facebook", href: "https://www.facebook.com/dosteen.engineering", icon: "/assets/icons/footer/social/facebook.svg" },
    { name: "linkedin", href: "https://www.linkedin.com/company/dosteen-engineering/", icon: "/assets/icons/footer/social/linkedin.svg" },
    // { name: "youtube", href: "#", icon: "/assets/icons/footer/social/youtube.svg" },
  ],
  // Static footer column for the DoorHan detail pages (the industry columns come from the CMS).
  doorhanColumn: {
    title: "DoorHan by Dosteen",
    links: [
      { label: "INDUSTRIAL DOORS", href: "/doorhan-by-dosteen/industrial-doors" },
      { label: "DOOR AUTOMATION", href: "/doorhan-by-dosteen/automation" },
      { label: "ROLLER SHUTTERS", href: "/doorhan-by-dosteen/roller-shutters" },
      { label: "DOCKING SYSTEMS", href: "/doorhan-by-dosteen/docking-systems" },
      { label: "GARAGE DOORS", href: "/doorhan-by-dosteen/garage-doors" },
    ],
  },
  navColumns: [
    {
      title: "Quick Links",
      links: [
        { label: "Sitemap", href: "/sitemap" },
        { label: "About Us", href: "/about" },
        { label: "Csi Specifications", href: "/csi-specifications" },
        { label: "Case Studies", href: "/case-studies" },
        { label: "BIM", href: "/bim-capabilities" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact-us" },
        { label: "Request a Quote", href: "/contact-us#contact-form" },
        // { label: "Careers", href: "#" },
      ],
    },
    {
      title: "Residential Solutions",
      links: [
        { label: "Garage Solutions", href: "/solutions/residential-developments/garage-solutions" },
        { label: "Architectural Shades", href: "/solutions/residential-developments/architectural-shades" },
        { label: "Shutters", href: "/solutions/residential-developments/shutters" },
        { label: "Flood Barriers", href: "/solutions/residential-developments/flood-barriers" },
        { label: "Garbage & Linen Chutes", href: "/solutions/residential-developments/garbage-and-linen-chutes" },
        { label: "Multi Parking Solutions", href: "/solutions/residential-developments/multi-level-parking" },
        { label: "Bespoke Steel gates", href: "/solutions/residential-developments/bespoke-steel-gates" },
        { label: "Fly Mesh & Insect Screens", href: "/solutions/residential-developments/fly-mesh-and-insect-screens" },
        { label: "Retractable Pool Covers", href: "/solutions/residential-developments/retractable-pool-covers" },
      ],
    },
    {
      title: "Industrial & Commercial Solutions",
      links: [
        { label: "Docking Solutions", href: "/solutions/commercial-developments/docking-solutions" },
        { label: "Sectional Overhead Doors", href: "/solutions/commercial-developments/sectional-overhead-doors" },
        { label: "Garbage & Linen Chutes", href: "/solutions/commercial-developments/garbage-and-linen-chutes" },
        { label: "Architectural Tensile Shades", href: "/solutions/commercial-developments/architectural-tensile-shades" },
        { label: "Entrance Systems", href: "/solutions/commercial-developments/entrance-systems" },
        { label: "Fire Protection", href: "/solutions/commercial-developments/fire-protection" },
        { label: "Flood Protection", href: "/solutions/commercial-developments/flood-protection" },
        { label: "Gate Systems", href: "/solutions/commercial-developments/gate-systems" },
        { label: "Forced Entry Solutions", href: "/solutions/commercial-developments/forced-entry-solutions" },
        { label: "Operable Partitions", href: "/solutions/commercial-developments/operable-partitions" },
        { label: "Traffic Safety Solutions", href: "/solutions/commercial-developments/traffic-safety-solutions" },
        { label: "Multi-Parking Solutions", href: "/solutions/commercial-developments/multi-level-parking" },
        { label: "Emergency Lighting Systems", href: "/solutions/commercial-developments/emergency-lighting-systems" },
        { label: "Space Frame Structures", href: "/solutions/commercial-developments/space-frame-structures" },
      ],
    },
  ],
  solutionTypes: ["Garage Solutions", "Architectural Shades", "Shutters", "Flood Barriers", "Docking Solutions", "Entrance Systems", "Fire Protection", "Gate Systems", "AMC", "Other"],
  certifications: [
    { src: "/assets/icons/footer/iso/f1.svg", alt: "TÜV NORD ISO 9001" },
    { src: "/assets/icons/footer/iso/f2.svg", alt: "TÜV NORD ISO 14001" },
    { src: "/assets/icons/footer/iso/f3.svg", alt: "TÜV NORD ISO 45001" },
    { src: "/assets/icons/footer/iso/f4.svg", alt: "Intertek 318" },
  ],
  bottomLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-conditions" },
    { label: "Sitemap", href: "/sitemap" },
  ],
};

export type FooterData = typeof footerData;


// Static pages listed after the industry pages in the SOLUTIONS menu (desktop dropdown and full-screen menu).
export const extraSolutionLinks = [{ label: "DoorHan Solutions", href: "/doorhan-by-dosteen" }];

export const navItems = [
  {
    label: "ABOUT US",
    hasDropdown: true,
    href: "#",
    subItems: [
      { label: "Company Overview", href: "/about-us" },
      { label: "Partners & Clients", href: "/about/partners" },
      { label: "Awards & Certifications", href: "/about/awards" },
      // From the Inside Dosteen SEO doc: "Our Facilities" under About Us (desktop dropdown and full-screen menu).
      { label: "Our Facilities", href: "/inside-dosteen-manufacturing-facility" },
      { label: "FAQs", href: "/about/faq" },
    ],
  },
  //   {
  //     label: "SERVICES",
  //     hasDropdown: true,
  //     href: "#",
  //     subItems: [
  //       { label: "AMC", href: "#" },
  //       { label: "Instant Call Service", href: "#" },
  //       { label: "Export", href: "#" },
  //     ],
  //   },
  {
    label: "SOLUTIONS",
    hasDropdown: true,
    href: "#",
    subItems: [
      { label: "Overview", href: "/solutions" },
      { label: "Residential Solutions", href: "/solutions/residential-developments" },
      { label: "Industrial & Commercial Solution", href: "/solutions/commercial-buildings" },
    ],
  },
  // From the AMC SEO doc: "AMC Services" in the main navbar.
  { label: "AMC SERVICES", hasDropdown: false, href: "/amc-services" },
  { label: "RESOURCE HUB", hasDropdown: false, href: "/resource" },
  { label: "CASE STUDIES", hasDropdown: false, href: "/case-studies" },
  { label: "PARTNER WITH US", hasDropdown: false, href: "/vendor-registration", newTab: true },
];

 export const menuItems = [
    { label: "BIM Capabilities", href: "/bim-capabilities" },
    { label: "CSI Specifications", href: "/csi-specifications" },
    { label: "Resources", href: "/resource" },
    { label: "Blog", href: "/blog" },
    { label: "Gallery", href: "/gallery" },
  ];
