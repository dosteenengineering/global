const relatedSolutionImages = {
  "industrial-doors": "/assets/images/doorhan/solutions/industrial-doors.jpg",
  "automation": "/assets/images/doorhan/industrial-doors/related-solutions/door-automation.jpg",
  "docking-systems": "/assets/images/doorhan/doorhan-explor-section-img/docking-system.webp",
  "roller-shutters": "/assets/images/doorhan/doorhan-explor-section-img/roller-shutter.webp",
  "garage-doors": "/assets/images/doorhan/doorhan-explor-section-img/garage-doors.webp",
};

export const doorHanDetailsData = {
  "industrial-doors": {
    name: "Industrial Doors",
    seo: {
      metaTitle: "DoorHan Industrial Doors by Dosteen | UAE & Oman",
      metaDescription: "DoorHan insulated, cold storage and high-speed industrial doors for UAE and Oman warehouses and logistics sites, supplied and maintained by Dosteen.",
      ogTitle: "DoorHan Industrial Doors by Dosteen | UAE & Oman",
      ogDescription: "DoorHan sectional, cold storage and high-speed industrial doors for warehouses and logistics facilities in the UAE and Oman, delivered by Dosteen.",
      ogImage: "/assets/images/doorhan/industrial-doors/banner.jpg",
      ogImageAlt: "White DoorHan sectional doors with full-width glazed panels on a cream building",
      twitterImage: "/assets/images/doorhan/industrial-doors/banner.jpg",
      twitterImageAlt: "White DoorHan sectional doors with full-width glazed panels on a cream building",
    },
    bannerSection: {
      title: "DoorHan Industrial Doors by Dosteen for Demanding Facilities",
      buttonText: "Request a Quote",
      buttonLink: "/contact-us#contact-form",
      image: "/assets/images/doorhan/industrial-doors/banner-img.jpg",
      imageAlt: "Row of white industrial sectional doors along a warehouse loading bay",
    },
    aboutSection: {
      title: "DoorHan Industrial Doors Engineered for Performance and Efficiency",
      description:
        "DoorHan industrial doors are designed for facilities with varied access, insulation and operational requirements. The sectional range includes insulated sandwich-panel doors, panoramic aluminium configurations, large-opening systems and ThermalPro models for temperature-controlled spaces. High-speed rolling, folding and spiral doors provide additional options for openings with frequent vehicle or pedestrian movement. Depending on the model, features include perimeter sealing, thermal-break profiles, and safety mechanisms designed to protect the door during operation. Dosteen assesses each facility's opening dimensions, traffic patterns and environmental requirements before specifying, installing and maintaining a suitable system.",
      image: "/assets/images/doorhan/industrial-doors/about/about-img.jpg",
      imageAlt: "Yellow industrial sectional door with three vision windows on a warehouse exterior",
    },
    // headingSuffix completes each SEO h3 (e.g. "Insulated Industrial Sectional Doors (ISD01)") without showing on screen.
    systemsSection: {
      title: "Industrial Door Systems for Every Operation",
      description: "Explore the different door configurations, applications and construction options to identify a system suited to your facility's operating conditions.",
      items: [
        {
          _id: "insulated-industrial-sectional-doors",
          title: "Insulated Industrial Sectional Doors",
          headingSuffix: "(ISD01)",
          image: "/assets/images/doorhan/industrial-doors/systems/system-1.jpg",
          imageAlt: "White insulated sectional door with two vision windows and wall-mounted controls",
          buttonText: "",
          idealFor: ["Warehouses", "Production workshops", "Transport terminals", "Logistics facilities"],
          model: "Model: ISD01",
          description:
            "<ul><li>Sandwich panels designed with an interrupted thermal bridge.</li><li>Perimeter sealing helps maintain internal temperature conditions.</li><li>Torsion spring mechanism balances the door leaf.</li><li>Shock-resistant panoramic sections are available as an option.</li><li>40 mm steel sandwich panels with internal stiffeners at hinge points, subject to ISD01 model confirmation.</li><li>Wind resistance up to Class 5 (EN 12424), subject to model-specific confirmation.</li></ul>",
        },
        {
          _id: "panoramic-aluminium-sectional-doors",
          title: "Panoramic Aluminium Sectional Doors",
          headingSuffix: "(ISD02)",
          image: "/assets/images/doorhan/industrial-doors/systems/system-2.jpg",
          imageAlt: "Panoramic sectional door with glazed panels and a dark aluminium frame",
          buttonText: "",
          idealFor: ["Vehicle showrooms", "Service centres", "Buildings with glazed façades"],
          model: "Model: ISD02",
          description:
            "<ul><li>Aluminium panoramic panels can cover the full door or selected sections.</li><li>Glazing options include single or double acrylic panels, subject to the selected configuration.</li><li>Aluminium profiles with thermal breaks can be combined with sandwich panels to improve insulation.</li><li>Spring-break and cable-break protection systems help prevent the door leaf from falling if a failure occurs.</li></ul>",
        },
        {
          _id: "large-opening-sectional-doors",
          title: "Large-Opening Sectional Doors",
          headingSuffix: "(ISD03)",
          image: "/assets/images/doorhan/industrial-doors/systems/system-3.jpg",
          imageAlt: "Tall sectional door installed inside a high-ceiling industrial warehouse",
          buttonText: "",
          idealFor: ["Production workshops", "Warehouses", "Hangars", "Garages for special equipment"],
          model: "Model: ISD03",
          description:
            "<ul><li>Aluminium sandwich-panel construction.</li><li>Designed for large industrial openings.</li><li>Corrosion-resistant panel options for demanding environments.</li><li>Safety catchers and electric drive automation are available, subject to model configuration.</li><li>Maximum opening dimensions should be confirmed against the selected model.</li></ul>",
        },
        {
          _id: "cold-storage-sectional-doors",
          title: "Cold Storage Sectional Doors",
          headingSuffix: "(ISD ThermalPro)",
          image: "/assets/images/doorhan/industrial-doors/systems/system-4.jpg",
          imageAlt: "White sectional door with vision windows and a built-in pedestrian door",
          buttonText: "",
          idealFor: ["Warehouse complexes with low-temperature chambers", "Food industry facilities", "Premises with refrigeration or freezing units"],
          model: "Model: ISD ThermalPro",
          description: "<ul><li>80 mm-thick panels with no cold bridge.</li><li>Thermal-break profiles and perimeter sealing help maintain temperature separation.</li><li>A perimeter heating system helps prevent the door leaf from freezing to the opening.</li><li>Spring-break and cable-break protection systems support safe operation.</li></ul>",
        },
        {
          _id: "high-speed-rolling-and-folding-doors",
          title: "High-Speed Rolling and Folding Doors",
          image: "/assets/images/doorhan/industrial-doors/systems/system-5.jpg",
          imageAlt: "Yellow high-speed roll-up door with a clear vision strip in an industrial corridor",
          buttonText: "",
          idealFor: ["Warehouses", "Logistics centres", "Controlled-temperature areas", "Facilities with high hygiene requirements"],
          model: "Models: SPEEDROLL SDI, SDO, SDF and SDA series; SPEEDFOLD SDFS and SDFB series",
          description:
            "<ul><li>SPEEDROLL SDI is designed for indoor openings and has a stated opening speed of up to 2.5 m/s.</li><li>High-speed rolling doors support frequent movement between operational areas.</li><li>SPEEDFOLD configurations provide options for openings exposed to wind and other demanding conditions.</li><li>SDFB models are intended for large internal and external openings.</li><li>Operating speeds, dimensions and wind resistance vary by model.</li></ul>",
        },
        {
          _id: "high-speed-spiral-doors",
          title: "High-Speed Spiral Doors",
          image: "/assets/images/doorhan/industrial-doors/systems/system-6.jpg",
          imageAlt: "High-speed spiral door with a white slatted curtain at an industrial facility",
          buttonText: "",
          idealFor: ["Car parks", "Industrial premises", "Warehouses", "Logistics centres"],
          model: "Model: HSSD",
          description: "<ul><li>Combines features of flexible roll-up doors and sectional door construction.</li><li>Suitable for selected interior and exterior openings.</li><li>Designed for facilities requiring frequent access.</li><li>Opening speed, insulation performance and maximum dimensions depend on the selected model.</li></ul>",
        },
      ],
    },
    advantagesSection: {
      title: "Engineered Advantages of DoorHan Industrial Doors",
      items: [
        {
          image: "/assets/images/doorhan/industrial-doors/advantages/icons/1.svg",
          imageAlt: "Thermometer icon",
          title: "Thermal Efficiency",
          description: "Insulated panels, perimeter seals and thermal-break profiles help limit heat transfer through the door. ThermalPro provides an 80 mm panel configuration for facilities with higher insulation requirements.",
        },
        {
          image: "/assets/images/doorhan/industrial-doors/advantages/icons/2.svg",
          imageAlt: "Shield with check mark icon",
          title: "Built-In Safety Systems",
          description: "Selected sectional door models include spring-break protection and cable-break safety catchers to help prevent the door leaf from falling if a component fails.",
        },
        {
          image: "/assets/images/doorhan/industrial-doors/advantages/icons/3.svg",
          imageAlt: "Wind icon",
          title: "High Wind Resistance",
          description: "Selected industrial sectional door configurations are designed and tested for demanding wind conditions. The applicable resistance class depends on the model and its specifications.",
        },
        {
          image: "/assets/images/doorhan/industrial-doors/advantages/icons/4.svg",
          imageAlt: "Hands holding an hourglass icon",
          title: "Long Service Life",
          description: "Torsion spring mechanisms and durable hardware support repeated operation in industrial environments. The cycle rating and hardware specification vary across the supplied models.",
        },
      ],
    },
    supportSection: {
      title: "Industrial Doors Supplied, Installed and Supported Locally",
      items: [
        {
          title: "Supply and Specification",
          description: "We match each door to opening dimensions, traffic frequency and insulation requirements before arranging supply.",
        },
        {
          title: "Installation and Integration",
          description: "We install the selected system, connect automation and safety devices, and test its operation before handover.",
        },
        {
          title: "Maintenance and Technical Support",
          description: "We schedule door servicing and carry out spring and safety checks to help maintain operational continuity.",
        },
      ],
    },
    relatedSection: {
      title: "Explore Related DoorHan Solutions",
      systems: [
        { id: 1, title: "Door Automation", image: relatedSolutionImages["automation"], imageAlt: "Grey automated roller shutter partly raised over a building lobby entrance", description: "", slug: "/doorhan-by-dosteen/automation" },
        { id: 2, title: "Docking Systems", image: relatedSolutionImages["docking-systems"], imageAlt: "Docking systems", description: "", slug: "/doorhan-by-dosteen/docking-systems" },
        { id: 3, title: "Roller Shutters", image: relatedSolutionImages["roller-shutters"], imageAlt: "Roller shutters", description: "", slug: "/doorhan-by-dosteen/roller-shutters" },
        { id: 4, title: "Garage Doors", image: relatedSolutionImages["garage-doors"], imageAlt: "Garage doors", description: "", slug: "/doorhan-by-dosteen/garage-doors" },
      ],
    },
    ctaSection: {
      title: "Keep Your Facility Moving.",
      description: "Doors specified for your facility's openings, traffic and daily operations.",
      items: [
        { buttonText: "Request a Quote", buttonLink: "/contact-us#contact-form" },
        { buttonText: "Speak to Our Team", buttonLink: "/contact-us" },
      ],
      phone: "+971 4 258 2321",
    },
    faqSection: {
      title: "Frequently Asked Questions",
      items: [
        {
          id: "industrial-doors-faq-1",
          question: "Where does Dosteen supply and install DoorHan industrial doors?",
          answer:
            "Dosteen supplies, installs and maintains DoorHan industrial doors across the UAE and Oman, including Dubai, Abu Dhabi, Sharjah, Al Ain and Muscat. Its solutions serve logistics centres, warehouses, manufacturing plants and cold storage facilities. Contact the team to discuss your project location and arrange a site survey or request a quotation.",
        },
        {
          id: "industrial-doors-faq-2",
          question: "Which DoorHan industrial door is right for my facility?",
          answer:
            "The right door depends on opening dimensions, traffic frequency, insulation requirements, and the type of movement through the opening. Insulated sectional doors suit warehouses and workshops, while panoramic aluminium doors suit showrooms and service centres. Large-opening systems serve hangars, ThermalPro suits cold storage, and high-speed doors support frequent traffic. Dosteen can recommend a suitable system following a site survey.",
        },
        {
          id: "industrial-doors-faq-3",
          question: "What standards do DoorHan industrial doors comply with?",
          answer:
            "DoorHan's industrial door range references EN 13241-1 for industrial and commercial doors and ISO 9001 quality management. The range information also states wind resistance up to Class 5 under EN 12424. Selected sectional models include spring-break protection and cable-break safety catchers. Applicable standards and safety features should be confirmed against the specific model and its technical documentation.",
        },
        {
          id: "industrial-doors-faq-4",
          question: "How do insulated industrial doors help reduce cooling costs?",
          answer:
            "Insulated sandwich panels, thermal-break profiles and perimeter seals help limit heat transfer through the door, supporting more stable internal temperatures and reducing the cooling load. For facilities with higher insulation requirements, ISD ThermalPro uses 80 mm-thick panels with no cold bridge and perimeter sealing. Dosteen can assess the facility's temperature requirements when recommending a suitable configuration.",
        },
        {
          id: "industrial-doors-faq-5",
          question: "When should I choose a high-speed door instead of a sectional door?",
          answer:
            "High-speed doors suit openings with frequent traffic, where faster operation can help limit air exchange between areas. Sectional doors are suitable where insulation and a more robust closure are priorities. SPEEDROLL, SPEEDFOLD and HSSD offer different options for internal and external openings. Some facilities may use both types for separate operational needs. Dosteen can recommend a configuration after assessing traffic volume, insulation and security requirements.",
        },
      ],
    },
  },
  automation: {
    name: "Automation",
    // TODO: OG image per the SEO doc (1200x630, doorhan-automation-uae-oman.jpg) once supplied.
    seo: {
      metaTitle: "DoorHan Door & Gate Automation by Dosteen | UAE & Oman",
      metaDescription: "DoorHan operators for sliding and swing gates, sectional doors and roller shutters, specified, installed and serviced by Dosteen across the UAE and Oman.",
      ogTitle: "DoorHan Automation by Dosteen | UAE & Oman",
      ogDescription: "DoorHan automation for sliding and swing gates, sectional doors and roller shutters across the UAE and Oman, supplied and serviced by Dosteen.",
      ogImage: "/assets/images/placeholder.png",
      ogImageAlt: "DoorHan automation by Dosteen",
      twitterImage: "/assets/images/placeholder.png",
      twitterImageAlt: "DoorHan automation by Dosteen",
    },
    bannerSection: {
      title: "DoorHan Automation for Doors and Gates by Dosteen",
      buttonText: "Request a Quote",
      buttonLink: "/contact-us#contact-form",
      image: "/assets/images/doorhan/automation/banner.jpg",
      imageAlt: "Large industrial folding doors partly open to a warehouse interior",
    },
    aboutSection: {
      title: "Automation, Engineered by DoorHan",
      description:
        "DoorHan's automation range brings together drive mechanisms, control units and safety accessories for different types of doors and gates. Its operators cover sliding and swing gates, domestic and industrial sectional doors, and roller shutters, with each drive type developed for its respective application. Control units, remote controls, receivers, photocells and signal lamps form part of the wider automation range. Together, these components provide the operating and safety functions required by each installation. Dosteen assesses the application and specifies, installs and services suitable systems according to the requirements of the site.",
      image: "/assets/images/doorhan/automation/about-img.jpg",
      imageAlt: "Large cream-coloured vertical doors installed inside a spacious hall",
    },
    systemsSection: {
      title: "Automation Systems Engineered for Every Application",
      description: "Each door and gate requires an operator suited to its construction, dimensions and operating frequency. Explore the available automation categories and their applications to identify the appropriate system for your property or facility.",
      items: [
        {
          _id: "domestic-sectional-door-operators",
          title: "Domestic Sectional Door Operators",
          headingPrefix: "DoorHan",
          image: "/assets/images/doorhan/automation/systems/system-1.jpg",
          imageAlt: "operator for domestic sectional doors in black",
          buttonText: "",
          idealFor: ["Villas", "Residential garages", "Small commercial premises"],
          description: '<ul><li>Operators designed for the movement of sectional <a href="/solutions/garage-doors" class="underline">garage doors</a>.</li><li>Compatibility with selected DoorHan residential sectional door systems.</li><li>Model options and permissible door dimensions to be confirmed against manufacturer data.</li></ul>',
        },
        {
          _id: "industrial-sectional-door-operators",
          title: "Industrial Sectional Door Operators",
          headingPrefix: "DoorHan",
          image: "/assets/images/doorhan/automation/systems/system-2.jpg",
          imageAlt: "industrial sectional door operator with manual chain",
          buttonText: "",
          idealFor: ["Warehouses", "Logistics centres", "Manufacturing facilities"],
          description: "<ul><li>Drive systems for industrial sectional doors, including selected ISD models.</li><li>Control units for operating the door and connecting relevant safety devices.</li><li>Operator selection based on door dimensions and operating requirements.</li></ul>",
        },
        {
          _id: "swing-gate-operators",
          title: "Swing Gate Operators",
          headingPrefix: "DoorHan",
          image: "/assets/images/doorhan/automation/systems/system-3.jpg",
          imageAlt: "linear arm operator for swing gates",
          buttonText: "",
          idealFor: ["Residential driveways", "Compound entrances", "Gated communities"],
          description: "<ul><li>Automation options for single-leaf and double-leaf swing gates.</li><li>Dedicated control units for operating the gate and connecting accessories.</li><li>Operator selection based on gate dimensions and weight.</li></ul>",
        },
        {
          _id: "sliding-gate-operators",
          title: "Sliding Gate Operators",
          headingPrefix: "DoorHan",
          image: "/assets/images/doorhan/automation/systems/system-4.jpg",
          imageAlt: "sliding gate operator with black housing",
          buttonText: "",
          idealFor: ["Villa driveways", "Commercial perimeters", "Industrial site entrances"],
          description: "<ul><li>Motorised operation for sliding entrance gates.</li><li>Drive selection according to gate weight and expected frequency of use.</li><li>Different operator models for varying gate requirements.</li></ul>",
        },
        {
          _id: "roller-shutter-automation",
          title: "Roller Shutter Automation",
          headingPrefix: "DoorHan",
          image: "/assets/images/doorhan/automation/systems/system-5.jpg",
          imageAlt: "tubular motors for roller shutter automation",
          buttonText: "",
          idealFor: ["Shopfronts", "Garages", "Warehouses", "Window shutters"],
          description: '<ul><li>Drive systems for compatible <a href="/solutions/roller-shutters" class="underline">roller shutters</a> and roller doors.</li><li>Control units for managing powered shutter operation.</li><li>Available models and operating capacities to be confirmed against manufacturer specifications.</li></ul>',
        },
      ],
    },
    advantagesSection: {
      title: "Engineered Advantages of DoorHan Automation",
      items: [
        {
          image: "/assets/images/doorhan/automation/icons/dosteen-one-compatible-platform.svg",
          imageAlt: "",
          title: "One Compatible Platform",
          description: "Drive and control options across sectional doors, swing gates, sliding gates and roller shutters.",
        },
        {
          image: "/assets/images/doorhan/automation/icons/dosteen-matched-to-every-application.svg",
          imageAlt: "",
          title: "Matched to Every Application",
          description: "Different operator categories for residential and industrial use, selected according to door or gate requirements.",
        },
        {
          image: "/assets/images/doorhan/automation/icons/dosteen-built-in-operational-safety.svg",
          imageAlt: "",
          title: "Built-In Operational Safety",
          description: "Control systems with provisions for connecting relevant safety accessories, including photocells and signal lamps.",
        },
        {
          image: "/assets/images/doorhan/automation/icons/dosteen-convenient-remote-control.svg",
          imageAlt: "",
          title: "Convenient Remote Control",
          description: "Remote controls and receivers for operating compatible automated systems, with access control integration options where supported.",
        },
      ],
    },
    supportSection: {
      title: "Specified, Installed and Maintained by Dosteen",
      items: [
        {
          title: "Supply and Specification",
          description: "DoorHan drives and control units selected according to opening dimensions, gate or door weight and operating frequency.",
        },
        {
          title: "Installation and Integration",
          description: "Installation, control setup, safety accessory connections and operational testing for the selected system.",
        },
        {
          title: "Maintenance and Technical Support",
          description: "Scheduled servicing, operator inspections and safety checks to address maintenance requirements.",
        },
      ],
    },
    relatedSection: {
      title: "Explore Related DoorHan Solutions",
      systems: [
        { id: 1, title: "Industrial Doors", image: relatedSolutionImages["industrial-doors"], imageAlt: "Industrial doors", description: "", slug: "/doorhan-by-dosteen/industrial-doors" },
        { id: 2, title: "Garage Doors", image: relatedSolutionImages["garage-doors"], imageAlt: "Garage doors", description: "", slug: "/doorhan-by-dosteen/garage-doors" },
        { id: 3, title: "Roller Shutters", image: relatedSolutionImages["roller-shutters"], imageAlt: "Roller shutters", description: "", slug: "/doorhan-by-dosteen/roller-shutters" },
        { id: 4, title: "Docking Systems", image: relatedSolutionImages["docking-systems"], imageAlt: "Docking systems", description: "", slug: "/doorhan-by-dosteen/docking-systems" },
      ],
    },
    ctaSection: {
      title: "Transform Your Entrance with Automation.",
      description: "Convenience, security and control, specified for your property.",
      items: [
        { buttonText: "Request a Quote", buttonLink: "/contact-us#contact-form" },
        { buttonText: "Speak to Our Team", buttonLink: "/contact-us" },
      ],
      phone: "+971 4 258 2321",
    },
    faqSection: {
      title: "Frequently Asked Questions",
      items: [
        {
          id: "automation-faq-1",
          question: "Where does Dosteen supply and install DoorHan automation systems?",
          answer:
            "Dosteen supplies, installs and maintains DoorHan automation systems across the UAE and Oman. Applications include automated entrances for villas, gated communities, commercial properties and industrial facilities. Service locations include Dubai, Abu Dhabi, Sharjah, Al Ain and Muscat, subject to confirmation of the complete service area. Contact our team to arrange a site assessment or request a quotation.",
        },
        {
          id: "automation-faq-2",
          question: "Which DoorHan operator is right for my gate or door?",
          answer:
            "The appropriate operator depends on the door or gate construction, its weight and dimensions, and how frequently it operates. Sliding and swing gate operators serve different driveway and perimeter configurations, while domestic and industrial sectional door operators address residential and larger facility openings. Roller shutter drives are intended for compatible shutter systems. Dosteen can assess the opening before recommending a drive.",
        },
        {
          id: "automation-faq-3",
          question: "Can existing gates and doors be automated?",
          answer:
            "Existing gates and doors can often be automated if their structure and operating conditions are suitable. The assessment considers the weight of the system, hinge or track condition, available mounting space, and electrical supply. Structural damage or movement issues may need attention before an operator is installed. Dosteen can determine suitability during a site survey.",
        },
        {
          id: "automation-faq-4",
          question: "Are DoorHan operators suitable for high temperatures and dusty conditions?",
          answer:
            "Operator suitability for hot and dusty environments depends on the selected model, its operating limits and the conditions at the installation site. Drive selection, enclosure protection, and maintenance requirements should be considered before installation. Dosteen can review the site's exposure and expected usage when recommending an automation system.",
        },
        {
          id: "automation-faq-5",
          question: "What happens to an automated gate or door during a power failure?",
          answer:
            "The available manual operation and backup options depend on the operator model. Certain systems may include a manual release mechanism, while battery backup may be available for selected configurations. Users should understand the correct release procedure during handover. Dosteen can review backup requirements and confirm the available options during system specification.",
        },
      ],
    },
  },
  "roller-shutters": {
    name: "Roller Shutters",
    // TODO: OG image once supplied (none specified in the SEO doc).
    seo: {
      metaTitle: "DoorHan Roller Shutters by Dosteen | UAE & Oman",
      metaDescription: "DoorHan industrial rolling gates, street, showcase and window roller shutters for UAE and Oman projects, supplied, installed and maintained by Dosteen.",
      ogTitle: "DoorHan Roller Shutters by Dosteen | Security & Insulation",
      ogDescription: "DoorHan roller shutters for warehouses, shopfronts, garages and villas across the UAE and Oman, delivered by Dosteen.",
      ogImage: "/assets/images/placeholder.png",
      ogImageAlt: "DoorHan roller shutters by Dosteen",
      twitterImage: "/assets/images/placeholder.png",
      twitterImageAlt: "DoorHan roller shutters by Dosteen",
    },
    bannerSection: {
      title: "Built to Protect: DoorHan Roller Shutters by Dosteen",
      buttonText: "Request a Quote",
      buttonLink: "/contact-us#contact-form",
      image: "/assets/images/doorhan/roller-shutter/banner.jpg",
      imageAlt: "Dark horizontal roller shutters installed across commercial storefronts in a modern shopping mall.",
    },
    aboutSection: {
      title: "DoorHan Roller Shutters Engineered for Security and Durability",
      description:
        "DoorHan roller shutters are configured as complete systems, bringing together shutter profiles, guide rails, boxes and drive units to suit different opening requirements. The range includes galvanised steel profiles for industrial applications, aluminium profiles for a range of entrance types, and insulated or perforated options for specific thermal, acoustic and visibility needs. Depending on the selected system, shutters can be operated manually or through electric drives. Dosteen assesses each opening and its intended use before recommending a suitable configuration, then manages installation, commissioning and ongoing maintenance.",
      image: "/assets/images/doorhan/roller-shutter/about-img.jpg",
      imageAlt: "Dark grey roller shutter on a villa garage entrance",
    },
    systemsSection: {
      title: "Roller Shutter Systems Engineered for Every Application",
      description: "Compare the available shutter types, profile options and operating methods to find a system suited to your opening and its intended use.",
      items: [
        // {
        //   _id: "industrial-rolling-gates",
        //   title: "Industrial Rolling Gates",
        //   headingPrefix: "DoorHan",
        //   image: "/assets/images/placeholder.png",
        //   imageAlt: "Industrial rolling gate",
        //   buttonText: "",
        //   idealFor: ["Warehouses", "Industrial facilities", "Garages", "Malls"],
        //   description: "<ul><li>Cold-rolled galvanised steel profiles.</li><li>Profile thickness: 0.8 mm for internal-drive models and 0.9 mm for shaft-drive models.</li><li>Burglary resistance classes P4–P5.</li><li>Internal-drive models cover openings up to 20 m².</li><li>Shaft-drive models cover openings up to 50 m² and 11.8 m wide.</li></ul>",
        // },
        {
          _id: "street-and-garage-shutters",
          title: "Street and Garage Shutters",
          image: "/assets/images/doorhan/roller-shutter/systems/system-1.jpg",
          imageAlt: "Row of grey roller shutters along a covered parking area",
          buttonText: "",
          idealFor: ["Garages", "Trade pavilions", "Warehouses", "Residential and commercial entrances"],
          description: "<ul><li>RHE84M profile for openings where thermal insulation is not required.</li><li>Reinforcement configurations may be available for selected profiles, subject to technical confirmation.</li></ul>",
        },
        {
          _id: "insulated-and-perforated-showcase-shutters",
          title: "Insulated and Perforated Showcase Shutters",
          image: "/assets/images/doorhan/roller-shutter/systems/system-2.jpg",
          imageAlt: "Silver roller shutter closing an opening in a marble-floored lobby",
          buttonText: "",
          idealFor: ["Mall shopfronts", "Large window façades"],
          description: "<ul><li>RH58N profile provides thermal and acoustic insulation.</li><li>RH58PN perforated profile allows shop displays to remain visible when the shutter is closed.</li></ul>",
        },
        {
          _id: "security-showcase-and-counter-shutters",
          title: "Security Showcase and Counter Shutters",
          image: "/assets/images/doorhan/roller-shutter/systems/system-3.jpg",
          imageAlt: "Grey security roller shutters on a service counter",
          buttonText: "",
          idealFor: ["Jewellery stores", "Antique stores", "Protected shopfronts"],
          description: "<ul><li>Extruded aluminium profile options include RHE56M and RHE58M.</li><li>RHS52 steel profile offers burglary resistance class P4 and has a thickness of 0.7 mm.</li><li>RHS52 can be operated by crank, spring-inertia mechanism, belt or cord, with an optional automatic drive.</li></ul>",
        },
        {
          _id: "window-shutters",
          title: "Window Shutters",
          image: "/assets/images/doorhan/roller-shutter/systems/system-4.jpg",
          imageAlt: "Bronze-toned window roller shutter in a recessed wall opening",
          buttonText: "",
          idealFor: ["Villas", "Small commercial windows"],
          description: "<ul><li>RH41N and RH45N profiles are designed for energy-saving applications in low-wind locations.</li><li>RH45PN allows partial light entry when slightly open.</li><li>RHE45M provides a burglary-resistant profile option.</li></ul>",
        },
      ],
    },
    advantagesSection: {
      title: "Engineered Advantages of DoorHan Roller Shutters",
      items: [
        {
          image: "/assets/images/doorhan/roller-shutter/icons/dosteen-high-burglary-resistance.svg",
          imageAlt: "",
          title: "High Burglary Resistance",
          description: "Selected shutter profiles offer specified burglary resistance classes, supporting security requirements for industrial openings and high-value retail premises.",
        },
        {
          image: "/assets/images/doorhan/roller-shutter/icons/dosteen-thermal-acoustic-insulation.svg",
          imageAlt: "",
          title: "Thermal and Acoustic Insulation",
          description: "Insulated profile options help address heat transfer and external noise where these considerations are important to the building.",
        },
        {
          image: "/assets/images/doorhan/roller-shutter/icons/dosteen-large-span-capability.svg",
          imageAlt: "",
          title: "Large-Span Capability",
          description: "Selected industrial rolling gate configurations can accommodate openings up to 50 m² and 11.8 metres wide, subject to system selection.",
        },
        {
          image: "/assets/images/doorhan/roller-shutter/icons/dosteen-flexible-operation.svg",
          imageAlt: "",
          title: "Flexible Operation",
          description: "Choose from manual operating methods or electric drives, depending on the shutter type, opening dimensions and frequency of use.",
        },
      ],
    },
    supportSection: {
      title: "Roller Shutters Supplied, Installed and Supported Locally",
      items: [
        {
          title: "Product Supply and Specification",
          description: "We match DoorHan shutter configurations to opening dimensions, security requirements and intended operating conditions.",
        },
        {
          title: "Installation and Integration",
          description: "Our team installs the selected system, completes operational checks and manages handover following commissioning.",
        },
        {
          title: "Maintenance and Technical Support",
          description: "We carry out preventive maintenance and technical checks to help identify wear and keep shutter systems operating as intended.",
        },
      ],
    },
    relatedSection: {
      title: "Explore Related DoorHan Solutions",
      systems: [
        { id: 1, title: "Door Automation", image: relatedSolutionImages["automation"], imageAlt: "Door automation", description: "", slug: "/doorhan-by-dosteen/automation" },
        { id: 2, title: "Industrial Doors", image: relatedSolutionImages["industrial-doors"], imageAlt: "Industrial doors", description: "", slug: "/doorhan-by-dosteen/industrial-doors" },
        { id: 3, title: "Garage Doors", image: relatedSolutionImages["garage-doors"], imageAlt: "Garage doors", description: "", slug: "/doorhan-by-dosteen/garage-doors" },
        { id: 4, title: "Docking Systems", image: relatedSolutionImages["docking-systems"], imageAlt: "Docking systems", description: "", slug: "/doorhan-by-dosteen/docking-systems" },
      ],
    },
    ctaSection: {
      title: "Your Openings Deserve Better Protection.",
      description: "Security, insulation and control, specified for every application.",
      items: [
        { buttonText: "Request a Quote", buttonLink: "/contact-us#contact-form" },
        { buttonText: "Speak to Our Team", buttonLink: "/contact-us" },
      ],
      phone: "+971 4 258 2321",
    },
    faqSection: {
      title: "Frequently Asked Questions",
      items: [
        {
          id: "roller-shutters-faq-1",
          question: "Where does Dosteen supply and install DoorHan roller shutters?",
          answer:
            "Dosteen supplies, installs and maintains DoorHan roller shutter systems across the UAE and Oman, including Dubai, Abu Dhabi, Sharjah, Al Ain and Muscat. Projects include warehouses, retail and mall shopfronts, commercial buildings and residential villas. Contact our team to discuss your location and arrange a site assessment or request a quotation.",
        },
        {
          id: "roller-shutters-faq-2",
          question: "Which DoorHan roller shutter system is right for my property?",
          answer:
            "The right system depends on the opening type, required security level and operating environment. Industrial rolling gates suit warehouses, while street and garage shutters serve external entrances. Insulated or perforated profiles are available for shopfronts, security profiles for high-value retail, and window shutters for villas. Dosteen can recommend a suitable configuration following a site assessment.",
        },
        {
          id: "roller-shutters-faq-3",
          question: "What burglary resistance classes do DoorHan roller shutters offer?",
          answer:
            "The specified industrial rolling gate options include burglary resistance classes P4–P5, while the RHS52 steel profile is listed as class P4. These classifications help compare the tested resistance of different shutter profiles. For openings with higher security requirements, discuss the relevant industrial or security showcase options with Dosteen so the system can be selected against your project requirements.",
        },
        {
          id: "roller-shutters-faq-4",
          question: "How large an opening can a DoorHan roller shutter cover?",
          answer: "The stated limits are up to 20 m² for internal-drive industrial gates and up to 50 m², with a maximum width of 11.8 metres, for shaft-drive models. Actual suitability depends on the selected system and profile. Dosteen can review your opening dimensions during a site survey and confirm the appropriate configuration.",
        },
        {
          id: "roller-shutters-faq-5",
          question: "Can DoorHan roller shutters be operated automatically?",
          answer:
            "Yes. Electric drives are available for selected DoorHan roller shutter systems. Depending on the system, manual options can include crank, spring-inertia, belt or cord operation. The appropriate method depends on the shutter type, opening dimensions and frequency of use. Discuss your operating requirements with Dosteen to identify a suitable drive and confirm any control-system integration.",
        },
      ],
    },
  },
  "docking-systems": {
    name: "Docking Systems",
    // TODO: OG image once supplied (none specified in the SEO doc).
    seo: {
      metaTitle: "DoorHan Docking Systems by Dosteen | UAE & Oman",
      metaDescription: "DoorHan dock levellers, dock shelters, dock houses and mobile ramps for UAE and Oman loading bays, supplied, installed and maintained by Dosteen.",
      ogTitle: "DoorHan Docking Systems by Dosteen | Loading Bay Equipment",
      ogDescription: "DoorHan loading bay equipment for warehouses, cold storage and distribution centres across the UAE and Oman, delivered by Dosteen.",
      ogImage: "/assets/images/doorhan/docking-systems.webp",
      ogImageAlt: "DoorHan docking systems by Dosteen",
      twitterImage: "/assets/images/placeholder.png",
      twitterImageAlt: "DoorHan docking systems by Dosteen",
    },
    bannerSection: {
      title: "Built to Perform: DoorHan Docking Systems by Dosteen",
      buttonText: "Request a Quote",
      buttonLink: "/contact-us#contact-form",
      image: "/assets/images/doorhan/docking-systems.webp",
      imageAlt: "DoorHan docking systems by Dosteen",
    },
    aboutSection: {
      title: "DoorHan Docking Systems Engineered for Efficient Loading",
      description:
        "DoorHan docking systems bring together equipment that helps loading bays operate safely and efficiently while managing the space between a building and a vehicle. Dock levellers bridge the height difference between the loading bay and truck bed, while dock shelters enclose the opening around the vehicle. Dock houses provide an external loading structure for facilities where internal space is limited, and mobile ramps support loading operations at sites without fixed docks. Dosteen assesses each facility’s layout, vehicle requirements and operational needs before recommending a suitable configuration, then manages its installation, commissioning and ongoing maintenance.",
      image: "/assets/images/doorhan/docking-systems/about.jpg",
      imageAlt: "Warehouse loading bays with roller shutters and blue dock levellers",
    },
    systemsSection: {
      title: "Docking Systems Engineered for Every Loading Bay",
      description: "Explore the equipment options and their functions to identify a loading bay configuration suited to your facility, vehicles and daily operations.",
      items: [
        {
          _id: "dock-levellers",
          title: "Dock Levellers",
          headingPrefix: "DoorHan",
          image: "/assets/images/doorhan/docking-systems/systems/system-1.jpg",
          imageAlt: "Blue dock leveller with a raised checker-plate platform",
          buttonText: "",
          idealFor: ["Warehouses", "Distribution centres", "Cold storage facilities", "Manufacturing plants"],
          description:
            "<ul><li>Designed to bridge the height difference and gap between the loading bay and truck bed.</li><li>Available in swing-lip and telescopic-lip configurations, subject to model selection.</li><li>Hydraulic operation is available on selected models.</li><li>Safety features and operating controls depend on the selected configuration.</li></ul>",
        },
        {
          _id: "dock-shelters",
          title: "Dock Shelters",
          headingPrefix: "DoorHan",
          image: "/assets/images/doorhan/docking-systems/systems/system-2.jpg",
          imageAlt: "Black dock shelter surrounding a sectional door at a loading bay",
          buttonText: "",
          idealFor: ["Temperature-controlled warehouses", "Food and pharmaceutical logistics", "High-traffic bays"],
          description:
            "<ul><li>Enclose the space between the vehicle and the building during loading operations.</li><li>Help limit the entry of dust and insects through the loading bay opening.</li><li>Support temperature management by reducing exposure to outside conditions.</li><li>Shelter configurations can be selected to suit different loading bay requirements.</li></ul>",
        },
        {
          _id: "dock-houses",
          title: "Dock Houses",
          headingPrefix: "DoorHan",
          image: "/assets/images/doorhan/docking-systems/systems/system-3.jpg",
          imageAlt: "DoorHan dock house with white side panels and steel supports",
          buttonText: "",
          idealFor: ["Existing buildings and facilities with limited internal floor space"],
          description:
            "<ul><li>Provide an external loading structure positioned beyond the building line.</li><li>Can help create additional loading facilities where internal space is restricted.</li><li>Suitable for consideration in existing facility upgrades and retrofit projects.</li><li>The configuration of the leveller, shelter, and door depends on the selected system.</li></ul>",
        },
        {
          _id: "mobile-ramps",
          title: "Mobile Ramps",
          headingPrefix: "DoorHan",
          image: "/assets/images/doorhan/docking-systems/systems/system-4.jpg",
          imageAlt: "Mobile loading ramp with side rails and an anti-slip deck",
          buttonText: "",
          idealFor: ["Facilities without a fixed loading dock", "Temporary sites", "Ground-level loading"],
          description:
            "<ul><li>Provide forklift access between ground level and a truck bed.</li><li>Can be moved between loading points as operational requirements change.</li><li>Height adjustment options may be available, depending on the model.</li><li>Load capacity and vehicle compatibility must be checked against the selected ramp specifications.</li></ul>",
        },
      ],
    },
    advantagesSection: {
      title: "Engineered Advantages of DoorHan Docking Systems",
      items: [
        {
          image: "/assets/images/doorhan/docking-systems/icons/dosteen-safer-loading-operations.svg",
          imageAlt: "",
          title: "Safer Loading Operations",
          description: "Docking equipment helps create a more controlled connection between the loading bay and vehicle, supporting the movement of goods during loading and unloading.",
        },
        {
          image: "/assets/images/doorhan/docking-systems/icons/dosteen-energy-climate-control.svg",
          imageAlt: "",
          title: "Energy and Climate Control",
          description: "Dock shelters help enclose the space around docked vehicles, limiting exposure to outside conditions and supporting temperature-controlled operations.",
        },
        {
          image: "/assets/images/doorhan/docking-systems/icons/dosteen-faster-vehicle-turnaround.svg",
          imageAlt: "",
          title: "Faster Vehicle Turnaround",
          description: "Equipment suited to the facility and its vehicle movements helps streamline the transfer of goods between trucks and warehouse spaces.",
        },
        {
          image: "/assets/images/doorhan/docking-systems/icons/dosteen-flexible-bay-configuration.svg",
          imageAlt: "",
          title: "Flexible Bay Configuration",
          description: "Different equipment types allow loading areas to be configured around building layouts, available space and operational requirements.",
        },
      ],
    },
    supportSection: {
      title: "Docking Systems Supplied, Installed and Supported Locally",
      items: [
        {
          title: "Equipment Supply and Specification",
          description: "We select DoorHan docking equipment according to vehicle types, dock height and facility traffic requirements.",
        },
        {
          title: "Installation and Commissioning",
          description: "We coordinate equipment installation, system alignment and operational checks before completing the project handover.",
        },
        {
          title: "Maintenance and Technical Support",
          description: "We provide preventive maintenance and technical assistance to help maintain equipment condition and operational continuity.",
        },
      ],
    },
    relatedSection: {
      title: "Explore Related DoorHan Solutions",
      systems: [
        { id: 1, title: "Industrial Doors", image: relatedSolutionImages["industrial-doors"], imageAlt: "Industrial doors", description: "", slug: "/doorhan-by-dosteen/industrial-doors" },
        { id: 2, title: "Door Automation", image: relatedSolutionImages["automation"], imageAlt: "Door automation", description: "", slug: "/doorhan-by-dosteen/automation" },
        { id: 3, title: "Roller Shutters", image: relatedSolutionImages["roller-shutters"], imageAlt: "Roller shutters", description: "", slug: "/doorhan-by-dosteen/roller-shutters" },
        { id: 4, title: "Garage Doors", image: relatedSolutionImages["garage-doors"], imageAlt: "Garage doors", description: "", slug: "/doorhan-by-dosteen/garage-doors" },
      ],
    },
    ctaSection: {
      title: "Let’s Build a Faster Loading Bay.",
      description: "Our engineers will recommend the right DoorHan docking system.",
      items: [
        { buttonText: "Request a Quote", buttonLink: "/contact-us#contact-form" },
        { buttonText: "Speak to Our Team", buttonLink: "/contact-us" },
      ],
      phone: "+971 4 258 2321",
    },
    faqSection: {
      title: "Frequently Asked Questions",
      items: [
        {
          id: "docking-systems-faq-1",
          question: "Where does Dosteen supply and install DoorHan docking systems?",
          answer:
            "Dosteen supplies, installs and maintains DoorHan docking systems across the UAE and Oman, including Dubai, Abu Dhabi, Sharjah, Al Ain and Muscat. Its projects serve logistics hubs, distribution centres, cold storage facilities and manufacturing plants. Contact the team to discuss your facility location and arrange a bay assessment or request a quotation.",
        },
        {
          id: "docking-systems-faq-2",
          question: "Which docking equipment does my loading bay need?",
          answer:
            "The right combination depends on vehicle types, dock height, traffic volume and climate-control requirements. Dock levellers bridge the gap to the truck, dock shelters enclose the opening, dock houses provide an external loading structure, and mobile ramps support sites without fixed docks. Dosteen can recommend a suitable configuration after assessing your loading bay.",
        },
        {
          id: "docking-systems-faq-3",
          question: "What is the difference between swing-lip and telescopic-lip dock levellers?",
          answer:
            "Both configurations provide a bridge between the loading bay and truck bed, but differ in how the lip reaches the vehicle. A swing lip folds out towards the truck, while a telescopic lip extends forward to provide adjustable reach. The appropriate option depends on vehicle positioning and fleet requirements. Dosteen can assess your vehicle profile to help specify the suitable type.",
        },
        {
          id: "docking-systems-faq-4",
          question: "Can a dock house be added to an existing building?",
          answer:
            "Yes, a dock house can be considered for an existing facility because its structure is positioned outside the building line. This can help add loading capacity where internal floor space is limited. Suitability depends on the building façade, available ground area, and loading requirements. Dosteen can assess these conditions during a site survey before recommending a configuration.",
        },
        {
          id: "docking-systems-faq-5",
          question: "When is a mobile ramp a better choice than a fixed dock leveller?",
          answer:
            "A mobile ramp is worth considering when a facility has no raised loading dock, handles temporary loading operations or needs access at different loading points. Selection depends on the required load capacity, height adjustment range, and forklift type. For facilities with high and continuous loading volumes, a fixed dock leveller may be more suitable. Dosteen can help assess the operational requirements.",
        },
      ],
    },
  },
  "garage-doors": {
    name: "Garage Doors",
    // TODO: OG image once supplied (none specified in the SEO doc).
    seo: {
      metaTitle: "DoorHan Garage Doors by Dosteen | UAE & Oman",
      metaDescription: "DoorHan insulated and single-layer sectional garage doors for villas in the UAE and Oman, supplied, installed and maintained by Dosteen.",
      ogTitle: "DoorHan Garage Doors by Dosteen | Made for Villa Living",
      ogDescription: "DoorHan sectional garage doors with ceiling opener options for villas and residential communities across the UAE and Oman, delivered by Dosteen.",
      ogImage: "/assets/images/placeholder.png",
      ogImageAlt: "DoorHan garage doors by Dosteen",
      twitterImage: "/assets/images/placeholder.png",
      twitterImageAlt: "DoorHan garage doors by Dosteen",
    },
    bannerSection: {
      title: "DoorHan Garage Doors by Dosteen, Made for Villa Living",
      buttonText: "Request a Quote",
      buttonLink: "/contact-us#contact-form",
      image: "/assets/images/doorhan/garage-doors/banner-img.jpg",
      imageAlt: "Two white sectional garage doors on a modern villa",
    },
    aboutSection: {
      title: "DoorHan Garage Doors Designed for Security and Comfort",
      description:
        "DoorHan sectional garage doors are designed for residential openings, with options to suit different insulation and operating requirements. The RSD02 uses 40 mm polyurethane sandwich panels, EPDM perimeter seals and a torsion spring mechanism for balanced operation. Its safety features include pinch-resistant panel joints, while the RSD02-SLP provides a single-layer panel option for garages where insulation is not required. Doors can be manufactured to the opening dimensions and finished in a choice of RAL colours and surface textures. DoorHan ceiling openers are available for automated operation. Dosteen manages product selection, installation and ongoing maintenance.",
      image: "/assets/images/doorhan/garage-doors/about-img.jpg",
      imageAlt: "White sectional garage door partly open above a paved driveway",
    },
    systemsSection: {
      title: "DoorHan Sectional Garage Doors for Every Villa",
      description: "Compare the construction, insulation and operating features of both models to choose a garage door that suits your home and its requirements.",
      items: [
        {
          _id: "rsd02-insulated-sectional-garage-door",
          title: "RSD02 – Insulated Sectional Garage Door",
          headingPrefix: "DoorHan",
          image: "/assets/images/doorhan/garage-doors/systems/system-1.jpg",
          imageAlt: "Inside view of an RSD02 insulated sectional garage door with side tracks",
          buttonText: "",
          idealFor: ["Villas and residential garages where thermal insulation and comfortable daily operation are priorities, with manual or automated operation"],
          description:
            "<ul><li>40 mm polyurethane sandwich panels with a thermal break.</li><li>EPDM seals along the top, bottom and side tracks.</li><li>Torsion spring mechanism rated for over 25,000 operating cycles.</li><li>Pinch-resistant panel joints designed in line with EN 12604.</li><li>Compatible with DoorHan SE-800PRO and Sectional-1200 ceiling openers.</li></ul>",
        },
        {
          _id: "rsd02-slp-single-layer-panel-garage-door",
          title: "RSD02-SLP – Single-Layer Panel Garage Door",
          headingPrefix: "DoorHan",
          image: "/assets/images/doorhan/garage-doors/systems/system-2.jpg",
          imageAlt: "single-layer sectional garage door, closed",
          buttonText: "",
          idealFor: ["Detached garages", "Storage areas", "Openings where thermal insulation is not required"],
          description: "<ul><li>Single-layer panels for a simpler door construction.</li><li>Torsion spring mechanism for balanced operation.</li><li>Pinch-resistant panel geometry, subject to model confirmation.</li><li>Automation options with DoorHan ceiling openers, subject to compatibility confirmation.</li></ul>",
        },
        {
          _id: "common-to-both-models",
          title: "Common to Both Models",
          headingPrefix: "Features",
          image: "/assets/images/doorhan/garage-doors/systems/system-3.jpg",
          imageAlt: "White sectional garage door in an arched stone entrance",
          buttonText: "",
          description: "<ul><li>Manufactured to suit the dimensions of the garage opening.</li><li>Available in a range of RAL colours and surface finishes, subject to selection.</li><li>Manual or automated operation options, depending on model compatibility.</li></ul>",
        },
      ],
    },
    advantagesSection: {
      title: "Engineered Advantages of DoorHan Garage Doors",
      items: [
        {
          image: "/assets/images/doorhan/garage-doors/icons/dosteen-thermal-comfort.svg",
          imageAlt: "",
          title: "Thermal Comfort",
          description: "The RSD02 combines 40 mm insulated polyurethane panels with EPDM seals to help limit heat transfer and reduce the entry of dust and outside air.",
        },
        {
          image: "/assets/images/doorhan/garage-doors/icons/dosteen-built-in-safety.svg",
          imageAlt: "",
          title: "Built-In Safety",
          description: "Pinch-resistant panel joints help reduce the risk of finger entrapment. Door safety features and applicable standards depend on the selected model.",
        },
        {
          image: "/assets/images/doorhan/garage-doors/icons/dosteen-coastal-ready-finish.svg",
          imageAlt: "",
          title: "Coastal-Ready Finish",
          description: "Multi-stage anti-corrosion treatment and polyester powder coating help protect door components in coastal and high-humidity environments.",
        },
        {
          image: "/assets/images/doorhan/garage-doors/icons/dosteen-smart-automation.svg",
          imageAlt: "",
          title: "Smart Automation",
          description: "Compatible DoorHan ceiling openers provide automated operation, with encrypted rolling-code technology and smartphone control where supported by the selected configuration.",
        },
      ],
    },
    supportSection: {
      title: "Garage Doors Supplied, Installed and Supported Locally",
      items: [
        {
          title: "Supply and Specification",
          description: "We match each garage door to the opening dimensions, available headroom, preferred colour and finish.",
        },
        {
          title: "Installation and Automation",
          description: "We install the selected door, configure its opener and complete operational checks before showing you how to use it.",
        },
        {
          title: "Maintenance and Technical Support",
          description: "We carry out scheduled servicing and inspect springs, seals and safety components to help maintain reliable operation.",
        },
      ],
    },
    relatedSection: {
      title: "Explore Related DoorHan Solutions",
      systems: [
        { id: 1, title: "Door Automation", image: relatedSolutionImages["automation"], imageAlt: "Door automation", description: "", slug: "/doorhan-by-dosteen/automation" },
        { id: 2, title: "Roller Shutters", image: relatedSolutionImages["roller-shutters"], imageAlt: "Roller shutters", description: "", slug: "/doorhan-by-dosteen/roller-shutters" },
        { id: 3, title: "Industrial Doors", image: relatedSolutionImages["industrial-doors"], imageAlt: "Industrial doors", description: "", slug: "/doorhan-by-dosteen/industrial-doors" },
        { id: 4, title: "Docking Systems", image: relatedSolutionImages["docking-systems"], imageAlt: "Docking systems", description: "", slug: "/doorhan-by-dosteen/docking-systems" },
      ],
    },
    ctaSection: {
      title: "Let’s Find the Right Garage Door for Your Villa.",
      description: "Insulated, secure and automated doors, made to fit your villa.",
      items: [
        { buttonText: "Request a Quote", buttonLink: "/contact-us#contact-form" },
        { buttonText: "Speak to Our Team", buttonLink: "/contact-us" },
      ],
      phone: "+971 4 258 2321",
    },
    faqSection: {
      title: "Frequently Asked Questions",
      items: [
        {
          id: "garage-doors-faq-1",
          question: "Where does Dosteen supply and install DoorHan garage doors?",
          answer:
            "Dosteen supplies, installs and maintains DoorHan garage doors across the UAE and Oman, including Dubai, Abu Dhabi, Sharjah, Al Ain and Muscat. Its solutions are suitable for private villas, residential communities and selected small commercial premises. Contact the team to discuss your property and arrange a site survey or request a quotation.",
        },
        {
          id: "garage-doors-faq-2",
          question: "What is the difference between the RSD02 and RSD02-SLP garage doors?",
          answer:
            "The RSD02 uses 40 mm insulated polyurethane sandwich panels with a thermal break, making it suitable for garages where insulation is important. The RSD02-SLP uses single-layer panels for detached garages and storage areas where insulation is not required. Both use a torsion spring mechanism and can be made to suit the opening dimensions. Dosteen can help you choose after a site survey.",
        },
        {
          id: "garage-doors-faq-3",
          question: "Can a DoorHan garage door be automated and controlled from a smartphone?",
          answer:
            "Yes. The RSD02 is compatible with DoorHan SE-800PRO and Sectional-1200 ceiling openers, which support encrypted rolling-code operation and smartphone control. Existing manual doors may also be suitable for automation, depending on their condition and model compatibility. Dosteen can assess the door, configure the opener where suitable and explain its operation during handover.",
        },
        {
          id: "garage-doors-faq-4",
          question: "Are DoorHan garage doors safe for homes with children?",
          answer:
            "DoorHan sectional garage doors feature pinch-resistant panel joint geometry designed to reduce the risk of finger entrapment. The applicable safety standards and protective features should be confirmed for the selected model. Additional devices, such as photocells, may also be available for automated systems. Regular inspection and maintenance help keep the door and its safety components in proper working condition.",
        },
        {
          id: "garage-doors-faq-5",
          question: "Are DoorHan garage doors suitable for coastal and hot climates?",
          answer:
            "DoorHan garage door components feature multi-stage anti-corrosion treatment and polyester powder coating for coastal and high-humidity conditions. The RSD02 also uses insulated panels and EPDM perimeter seals to help limit heat transfer, dust and wind-driven rain. Dosteen can assess the property's exposure and recommend a suitable door configuration and finish.",
        },
      ],
    },
  },
};

export type DoorHanDetailsSlug = keyof typeof doorHanDetailsData;
export type DoorHanDetailsData = (typeof doorHanDetailsData)[DoorHanDetailsSlug];
