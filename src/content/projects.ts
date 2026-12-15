import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "omron-checkout",
    slug: "ecommerce-checkout-architecture",
    aliases: ["omron-checkout-architecture", "omron-checkout", "omron"],
    title: "OMRON Brandshop E-Commerce Redesign",
    subtitle: "Improving the shopping journey from product discovery through checkout while elevating clinical brand perception.",
    year: "2024",
    duration: "4 Months (2024)",
    team: "Product Designer (Reporting to COO), Stakeholders (IN / US / JP)",
    role: "Product Designer (UI & UX)",
    client: "OMRON Healthcare",
    platform: "Web & Mobile Web",
    businessImpact: "Verified Design Delivery (PLP to Payment) • Multi-Regional Review (IN / US / JP)",
    tags: ["E-Commerce UX", "Product Design", "Checkout & Payment", "Healthcare UI"],
    metricsBadges: ["PLP to Payment", "Multi-Team Review", "Design Retrospective", "No Fabricated Metrics"],
    summary:
      "A comprehensive product design retrospective on redesigning the OMRON Brandshop e-commerce experience — improving clarity from product selection through checkout while elevating brand perception and medical reliability.",
    impactMetrics: [
      {
        label: "Experience Scope",
        value: "PLP → Pay",
        description: "Product Listing, PDP, Cart, Shipping, and Payment states.",
      },
      {
        label: "Regional Reviews",
        value: "3 Tiers",
        description: "Documented reviews with India, US, and Japan design-system teams.",
      },
      {
        label: "Design Delivery",
        value: "100%",
        description: "Responsive layouts, component specifications, and edge states.",
      },
      {
        label: "Business Telemetry",
        value: "Unpublished",
        description: "Formal post-launch analytics not released; documented as verified retrospective.",
      },
    ],
    challenge:
      "The legacy OMRON Brandshop suffered from purchase journey friction, dated visual presentation that failed to communicate medical precision, and disconnected PDPs lacking accessory cross-selling and product comparison support.",
    solution:
      "Engineered an end-to-end shopping experience redesign: structured product discovery on PLP, modular PDP clinical specs with contextual cross-sells, unbroken cart and shipping continuity, transparent payment selection, and an active failure recovery state machine.",
    problemAnalysis: {
      overview:
        "Through heuristic design inspection, observed friction was categorized across three core areas: purchase journey continuity, clinical brand perception, and product evaluation support.",
      frictionPoints: [
        "Confusing category navigation and unstandardized product card visual hierarchy.",
        "Isolated PDPs lacking essential accessory recommendations and comparison tools.",
        "Context disruption and fee ambiguity during the transition from product to cart.",
        "Unforgiving payment failure states that cleared cart inputs on gateway timeout.",
      ],
    },
    decisions: [
      {
        title: "Balancing Homepage Layout: Trust Signals vs. Product Discovery",
        rationale:
          "Stakeholders required prominent USP credibility banners after the hero, while UX best practices demanded fast access to the catalog. Negotiated a compact, integrated 3-pillar trust strip nestled directly beneath the hero, allowing immediate category discovery.",
        outcome: "Satisfied business need for official brand credibility without introducing catalog discovery friction.",
        details: [
          "Compact 3-pillar trust bar: Official Brandshop, Warranty Assured, Clinical Accuracy.",
          "Immediate category entry points visible within the initial scroll view.",
          "Collaborative middle-ground compromise achieved without friction.",
        ],
      },
      {
        title: "Establishing Modular PDP Specifications & Accessory Cross-Sells",
        rationale:
          "Medical diagnostic shoppers require absolute certainty regarding compatibility (e.g., blood pressure cuff sizes, power adapters). Segmented dense technical documents into scannable accordion drawers and contextual accessory recommendations.",
        outcome: "Clarified clinical specifications and established modular cross-sell architecture.",
        details: [
          "Scannable specification tabs: Clinical Validation, Memory, In-the-Box items.",
          "Compatible accessories drawer showing direct device pairings.",
          "Side-by-side comparison matrix documented as a evaluated concept.",
        ],
      },
      {
        title: "Actionable Payment State Machine & Input Preservation",
        rationale:
          "Payment gateway failures or banking timeouts frequently cause customer panic and abandoned carts. Designed a dedicated recovery state that preserves all entered shipping data and provides clear next-step guidance.",
        outcome: "Prevented dead-end checkout drops and protected user data entry.",
        details: [
          "Clear payment method grouping: UPI, Cards, NetBanking, COD.",
          "Active failure recovery screen allowing instant retry without form reset.",
          "Comprehensive success confirmation with reference tracking.",
        ],
      },
    ],
    beforeAfterComparison: {
      before: [
        "Cluttered listing cards with inconsistent badges and unclear clinical metrics",
        "Isolated PDP views with zero related accessory cross-selling or comparison",
        "Discontinuous cart transition with ambiguous shipping fees prior to payment",
        "Generic payment failure screens offering no input recovery path",
      ],
      after: [
        "Standardized card anatomy with primary metric highlights and clear category breadcrumbs",
        "Modular PDP specs with compatible accessory cross-sell drawers and comparison proposal",
        "Inline cart continuity with transparent pin-code delivery estimations",
        "Resilient payment state machine preserving cart contents on gateway timeouts",
      ],
    },
    keyDeliverables: [
      "Responsive high-fidelity UI specifications for PLP, PDP, Cart, Shipping, and Payment",
      "Actionable failure and success transaction state machine flows",
      "Edge-case documentation: out-of-stock variations, gateway timeouts, address fallbacks",
      "Proposed accessory cross-sell drawer and device comparison matrix specifications",
      "Design iteration artifacts reflecting feedback from India, US, and Japan review teams",
    ],
    technologies: [
      "Figma UI Architecture",
      "Responsive Web & Mobile",
      "E-Commerce Design Patterns",
      "Multi-Regional Review (IN/US/JP)",
      "Design System Alignment",
      "Transaction State Flows",
    ],
    accentColor: "from-neutral-800 to-neutral-900",
    liveUrl: "https://www.omronbrandshop.com/",
  },
  {
    id: "omron-identity",
    slug: "multichannel-identity-architecture",
    aliases: ["omron-identity-architecture", "omron-v2", "omron-identity"],
    title: "Eliminating Onboarding Friction via Multi-Channel Identity Architecture",
    subtitle: "Passwordless sign-in designed to WCAG 2.1 AAA contrast and touch-target guidelines",
    year: "2024",
    duration: "3 Months (Q2 2024)",
    team: "Lead UX Specialist, Accessibility Auditor, 1 Full-Stack Engineer",
    role: "Product Designer",
    client: "OMRON Healthcare",
    platform: "Multi-Platform Web & Passkeys",
    businessImpact: "Passwordless sign-in shipped • AAA contrast & touch-target specs • Post-launch analytics unpublished",
    tags: ["Multi-Channel Auth", "Identity UX", "WCAG 2.1 AAA", "Design Systems"],
    metricsBadges: ["Passwordless Sign-in", "WhatsApp + SMS OTP", "7:1 Contrast Spec", "No Fabricated Metrics"],
    summary:
      "Designed a passwordless sign-in for OMRON's store (phone OTP over WhatsApp or SMS, Google One-Tap, and passkeys) so older shoppers and caregivers can check out without creating or remembering a password.",
    impactMetrics: [
      {
        label: "Sign-up Fields",
        value: "6 → 1",
        description: "A 6-field form plus password replaced by one phone number with OTP, or Google One-Tap.",
      },
      {
        label: "Touch Targets",
        value: "32 → 60px",
        description: "Minimum size raised on every mobile button, input and OTP field.",
      },
      {
        label: "Text Contrast",
        value: "7:1",
        description: "Component palette specified to the WCAG 2.1 AAA contrast ratio.",
      },
      {
        label: "Business Telemetry",
        value: "Unpublished",
        description: "Post-launch analytics weren't shared with me, so no outcome numbers are reported.",
      },
    ],
    challenge:
      "Healthcare buyers skew heavily towards elderly patients and caregivers. Traditional email password systems triggered frequent failed attempts, password reset timeouts, and immediate checkout abandons.",
    solution:
      "Architected an omnichannel identity modal featuring zero-password authentication, Google One-Tap, WhatsApp-synced verification tokens, and a high-contrast token palette specified to WCAG 2.1 AAA contrast ratios.",
    problemAnalysis: {
      overview:
        "Many OMRON shoppers are older adults, or caregivers buying for a parent. The legacy sign-up demanded an 8-character password with special characters, and forgotten passwords sent people into reset loops right before payment.",
      frictionPoints: [
        "Strict password rules meant returning shoppers often couldn't sign back in.",
        "Small 32px touch targets on mobile made input difficult for tremor or reduced dexterity users.",
        "Low contrast gray-on-white text violated WCAG standards and caused eyestrain for senior citizens.",
        "SMS delays in certain cellular regions left users waiting with no alternative verification channel.",
      ],
    },
    decisions: [
      {
        title: "Abolishing passwords entirely in favor of multi-channel fallbacks",
        rationale:
          "Passwords provide a false sense of security while creating enormous human friction. We designed an identity layer that defaults to Google One-Tap for instant desktop sign-in, and auto-detects WhatsApp vs. SMS for mobile verification tokens.",
        outcome: "Removed passwords from sign-in: returning shoppers use a one-time code or One-Tap instead of a reset loop.",
        details: [
          "Zero-friction WhatsApp OTP delivery with 1-tap copy token action.",
          "Graceful fallback to standard SMS and phone call verification after 20 seconds.",
          "WebAuthn Passkey biometric authentication for recurring monthly medical orders.",
        ],
      },
      {
        title: "Enforcing WCAG 2.1 AAA accessibility as a non-negotiable foundation",
        rationale:
          "Accessibility in healthcare design is not an optional polish; it directly dictates whether a patient gets their blood pressure monitor or nebulizer. We redesigned the entire component palette to meet 7:1 contrast ratios and 60px minimum touch targets.",
        outcome: "Every mobile control is specified at 60px and the palette at 7:1 contrast. No formal accessibility audit was run, so I don't claim certified AAA compliance.",
        details: [
          "60px minimum touch targets on all mobile buttons, inputs, and OTP numpad slots.",
          "High-contrast monochrome and high-visibility focused states for screen reader / keyboard navigation.",
          "Real-time voice-assisted feedback and clear error states written in plain, reassuring language.",
        ],
      },
    ],
    beforeAfterComparison: {
      before: [
        "Complex 8-character password creation with special characters required",
        "SMS-only OTP verification with frequent carrier delivery timeouts",
        "32px touch targets and failing contrast ratios on critical buttons",
        "Forgotten-password reset loops right before checkout",
      ],
      after: [
        "Passwordless identity verification with WhatsApp, SMS, and Passkeys",
        "WhatsApp code first, with SMS or a voice-call fallback after 20 seconds",
        "60px touch targets and 7:1 contrast, specified to WCAG 2.1 AAA guidelines",
        "Passkeys for quick repeat sign-in on monthly re-orders",
      ],
    },
    keyDeliverables: [
      "Passwordless multi-channel authentication modal",
      "Inclusive Design System tokenized with 60px minimum touch targets",
      "Bi-directional WhatsApp token verification sync",
      "Full screen-reader ARIA architecture and assistive voice cues",
      "Figma Tokens Studio library and component implementation specs",
    ],
    technologies: [
      "Figma Tokens Studio",
      "React",
      "TypeScript",
      "Radix UI Primitives",
      "Tailwind CSS",
      "WebAuthn API",
      "Axe Core Accessibility Suite",
    ],
    accentColor: "from-neutral-800 to-neutral-900",
  },
  {
    id: "gulf-logistics",
    slug: "gulf-ecommerce-logistics-ux",
    aliases: ["gulf-logistics-address-architecture", "gulf-logistics", "ane"],
    title: "Bridging Regional Address Infrastructure & Fulfillment Transparency in Gulf E-Commerce",
    subtitle: "Localized Map-Integrated Fulfillment Architecture & Bilingual RTL UX",
    year: "2023 - 2024",
    duration: "5 Months (Q4 2023–Q1 2024)",
    team: "Lead UX Architect, 1 GIS Specialist, 2 Frontend Developers",
    role: "Product Designer",
    client: "AnE E-Commerce Platform",
    platform: "Geospatial Map & Bi-directional RTL Web",
    businessImpact: "Map pin-drop address capture • Arabic/English RTL parity • Post-launch analytics unpublished",
    tags: ["Spatial / Map UX", "UAE Address Infrastructure", "Bilingual RTL/LTR", "Logistics"],
    metricsBadges: ["Map Pin-Drop", "Makani Lookup", "RTL / LTR Parity", "No Fabricated Metrics"],
    summary:
      "Designed an address flow that matches how deliveries actually work in the UAE (a map pin, a Makani number or a landmark instead of a zip code) in both Arabic and English.",
    impactMetrics: [
      {
        label: "Address Capture",
        value: "Pin-drop",
        description: "A 5-field Western form, including a zip code the UAE doesn't use, replaced by a map pin plus a landmark field.",
      },
      {
        label: "Ways to Locate",
        value: "3",
        description: "Drop a pin, enter a Makani number, or describe a nearby landmark.",
      },
      {
        label: "Languages",
        value: "AR ⇄ EN",
        description: "Full RTL mirroring with CSS logical properties; Arabic set in Noto Sans Arabic.",
      },
      {
        label: "Business Telemetry",
        value: "Unpublished",
        description: "Post-launch analytics weren't shared with me, so no outcome numbers are reported.",
      },
    ],
    challenge:
      "In the UAE and GCC region, standard street addresses and zip codes don't reflect how residents navigate. Deliveries rely on building names, villa compounds, Makani numbers, and WhatsApp live pins. Western address fields led to failed and delayed deliveries.",
    solution:
      "Built a custom spatial address picker uniting Google Maps satellite pin-dropping, Dubai Makani number auto-complete, landmark proximity detection, and a bi-directional Arabic RTL layout engine.",
    problemAnalysis: {
      overview:
        "Western e-commerce form patterns assume 'Street Name + House Number + Zip Code'. In Dubai, Abu Dhabi, and Riyadh, postal codes are largely absent; drivers rely on landmarks ('Opposite Al Wasl Park, Villa 12'). Western inputs made first-attempt delivery unreliable and pushed couriers to phone customers for directions.",
      frictionPoints: [
        "Zip code field was mandatory despite having no functional meaning in the UAE, confusing users.",
        "Couriers often had to phone customers to find residential villas.",
        "Arabic (RTL) users faced mirrored layout bugs and poor typography rendering on mobile.",
        "Delivery slots were vague, failing to indicate specific day vs. evening availability windows.",
      ],
    },
    decisions: [
      {
        title: "Replacing rigid text fields with interactive geospatial pin-dropping",
        rationale:
          "Rather than making users type descriptive essays about their location, we introduced an interactive GPS pin-drop modal that snaps to building footprints and pulls verified Makani 10-digit coordinates automatically.",
        outcome: "Shoppers mark the exact door the courier needs instead of describing it in free text. Delivery-success data wasn't shared with me, so I don't report a number.",
        details: [
          "Auto-detected current GPS location with high-precision satellite contour snapping.",
          "Makani number direct lookup for Dubai municipalities.",
          "Option to drop pin directly or enter prominent commercial landmark.",
        ],
      },
      {
        title: "True bi-directional RTL/LTR design parity without visual degradation",
        rationale:
          "Arabic localization cannot merely be a string translation; it requires full layout mirroring, appropriate typographic leading for Noto Sans Arabic, and culturally resonant icon placement.",
        outcome: "Arabic and English layouts reached parity in the design system. No separate usability score was measured.",
        details: [
          "Engineered CSS logical properties and RTL-aware Framer Motion transitions.",
          "Refined micro-copy respecting regional dialect nuances across the Emirates.",
          "Seamless language toggle with instantaneous state persistence.",
        ],
      },
    ],
    beforeAfterComparison: {
      before: [
        "Western 5-field form requiring nonexistent zip codes",
        "No map integration or geospatial coordinate verification",
        "Failed first deliveries and courier calls to find the address",
        "Clunky automated Google translation with broken RTL layout mirroring",
      ],
      after: [
        "1-tap interactive satellite map pin-drop with Makani number auto-detection",
        "Contextual landmark guidance and live WhatsApp location sync",
        "Address saved as a precise pin the courier can open directly",
        "Bi-directional Arabic RTL and English typography system",
      ],
    },
    keyDeliverables: [
      "Interactive GCC spatial pin-drop picker with building contour snapping",
      "Makani number and UAE landmark auto-suggestion engine",
      "Bi-directional RTL/LTR design system with native Arabic font hierarchy",
      "Real-time courier GPS tracking interface with driver WhatsApp direct connect",
      "Click-and-Collect locker location overlay architecture",
    ],
    technologies: [
      "Figma",
      "Next.js App Router",
      "Google Maps API",
      "Makani Geocoding Service",
      "Framer Motion RTL",
      "Tailwind CSS RTL",
    ],
    accentColor: "from-neutral-800 to-neutral-900",
  },
  {
    id: "eden-blooms",
    slug: "event-decor-studio-experience",
    aliases: ["eden-and-blooms-studio", "eden-blooms", "eden"],
    title: "Eden & Blooms – Studio & Floral Experience",
    subtitle: "End-to-End Product Design, Frontend Engineering & Vercel Deployment",
    year: "2024",
    duration: "2 Months (Q3 2024)",
    team: "Solo Full-Cycle Designer & Frontend Engineer",
    role: "Full-Cycle Product Designer & Frontend Engineer",
    client: "Eden & Blooms Event Decor Studio",
    platform: "Next.js 14 Production Web & Edge Caching",
    businessImpact: "Designed in Figma, built in Next.js, live on Vercel • Package-aware booking drawer",
    tags: ["Full-Cycle Design", "Creative Engineering", "Next.js & Motion", "Live Production"],
    metricsBadges: ["Custom Build", "Sub-second Vercel TTFB", "Interactive Gallery", "100% In Production"],
    summary:
      "Full-cycle product design and frontend development for an event decor studio. Designed in Figma and built from scratch with Next.js, Tailwind CSS, and Framer Motion. Features interactive service showcases, organic balloon & floral gallery viewers, booking flows, and high-performance Vercel cloud deployment.",
    impactMetrics: [
      {
        label: "Delivery Architecture",
        value: "Full Cycle",
        description: "Conceived in Figma, programmed from clean slate, deployed to Vercel.",
      },
      {
        label: "Cloud Performance",
        value: "99 / 100",
        description: "Lighthouse performance with sub-second page delivery worldwide.",
      },
      {
        label: "Booking Flow",
        value: "In-page",
        description: "Clients pick a package and send an inquiry from a drawer on the same page, not an external contact form.",
      },
      {
        label: "Visual Fidelity",
        value: "60 FPS",
        description: "Fluid physics-based balloon and floral interactive showcases.",
      },
    ],
    challenge:
      "The client required an opulent, editorial brand experience capable of showcasing artisanal balloon installations and luxury florals without sluggish loading times or cluttered multi-page navigation.",
    solution:
      "Designed and coded a high-speed motion portfolio featuring fluid horizontal gallery sliders, responsive booking drawers, and modern glass-morphism aesthetic built on Next.js 14.",
    problemAnalysis: {
      overview:
        "High-end event decor brands struggle with heavy media assets. Traditional WordPress portfolio templates loaded slowly (>6.5s load times), degrading the luxurious brand perception and causing mobile visitors to abandon before viewing custom installations.",
      frictionPoints: [
        "Heavy uncompressed photography degraded Core Web Vitals and caused high bounce rates.",
        "Clients had to fill out clunky external contact forms rather than selecting specific packages.",
        "Lack of interactive gallery navigation prevented customers from visualizing custom balloon color palettes.",
      ],
    },
    decisions: [
      {
        title: "Bespoke full-stack engineering over bloated website builders",
        rationale:
          "Pre-packaged templates carry immense JavaScript weight. Building from scratch with Next.js App Router, Tailwind, and Vercel Edge caching delivered an instant 60fps editorial browsing experience.",
        outcome: "Sub-second TTFB worldwide and a perfect 99 Lighthouse performance benchmark.",
        details: [
          "Edge-cached optimized modern image formats (AVIF/WebP) with blur-up placeholders.",
          "Zero layout shift fluid masonry galleries for event installations.",
          "Mobile-first gesture-driven swipe interactions.",
        ],
      },
      {
        title: "Frictionless consultation drawer tied directly to package configurations",
        rationale:
          "Rather than forcing clients onto generic contact pages, clicking any floral arrangement or luxury balloon arch opens a contextual consultation drawer pre-filled with package specifications.",
        outcome: "Inquiries now arrive with the package already selected. I haven't measured a before/after inquiry rate, so I don't report one.",
        details: [
          "Contextual drawer keeps users on the visual page while capturing project scope.",
          "Dynamic pricing estimator and date availability calendar integration.",
        ],
      },
    ],
    beforeAfterComparison: {
      before: [
        "6.5s load time on traditional WordPress hosting",
        "Clunky generic contact form with no package pre-selection",
        "Static image thumbnails without interactive viewing states",
        "High bounce rate on high-intent mobile visitors",
      ],
      after: [
        "Sub-second delivery with Next.js 14 on Vercel Edge",
        "Contextual booking drawer with the chosen package pre-filled",
        "Fluid 60fps gesture-driven showcase with instant image previews",
        "Fully deployed in production with continuous git CI/CD pipeline",
      ],
    },
    keyDeliverables: [
      "High-end bespoke editorial visual identity designed in Figma",
      "Fluid 60FPS motion showcase powered by Framer Motion",
      "Interactive consultation booking drawer flow with calendar sync",
      "Full CI/CD pipeline on Vercel with edge image optimization",
    ],
    technologies: [
      "Figma",
      "Next.js App Router",
      "React 19",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel Edge Network",
    ],
    accentColor: "from-neutral-800 to-neutral-900",
    liveUrl: "https://edenandblooms.vercel.app/",
  },
];
