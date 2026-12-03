/**
 * ============================================================================
 * PORTFOLIO CENTRAL DATA CONFIGURATION
 * ============================================================================
 * Manage all repeatable website content from this single file.
 *
 * HOW TO EDIT:
 * 1. Replace placeholder text enclosed in [brackets] with your real details.
 * 2. Replace local image files inside assets/images/ or update the paths below.
 * 3. Add, edit, or remove objects inside any array (projects, education, etc.).
 * 4. Optional URLs (such as Behance, Figma, or social profiles): leave as ""
 *    if unavailable — buttons and links without URLs are automatically hidden
 *    or shown as unconfigured so the site never has broken links.
 * ============================================================================
 */

const portfolioData = {
  /**
   * --------------------------------------------------------------------------
   * PROFILE & BRANDING
   * --------------------------------------------------------------------------
   */
  profile: {
    // Replace with your name or brand mark shown in the navbar, footer, and metadata
    name: "Fady Amir ",
    brandMark: "FA",
    roleLabel: "UI/UX DESIGNER",
    heroHeadline: "Designing Digital Experiences That Make a Difference.",
    heroIntro:
      "Crafting intuitive interfaces, scalable design systems, and research-informed digital products built around clarity, usability, and measurable purpose.",
    heroImage: "assets/images/profile.png",
    heroImageAlt: "Portrait of Fady Amir, UI/UX Designer",

    aboutImage: "assets/images/about.png",
    aboutImageAlt: "Workspace and design craft preview for Fady Amir",
    aboutIntro:
      "I design clean and user-friendly iOS app interfaces that help startups turn their ideas into simple and easy-to-use mobile experiences.",
    designPhilosophy:
      "Every interface should reduce cognitive load and communicate hierarchy effortlessly. Good design balances aesthetic precision with clear functional intent, ensuring users accomplish their goals without friction.",
    designApproach:
      "From discovery and user flows through wireframing, interactive prototyping, and component-driven design systems, each stage is structured to align user needs with product clarity and engineering feasibility.",
    cvPath: "assets/files/cv.pdf",
    cvFileName: "UI-UX-Designer-CV.pdf",
    copyrightYear: new Date().getFullYear()
  },

  /**
   * --------------------------------------------------------------------------
   * STATISTICS CARDS (About Section)
   * --------------------------------------------------------------------------
   * Keep value at 0 as a placeholder until you add your real numbers.
   * When value > 0, the counter animates smoothly from 0 to your target number.
   */
  statistics: [
    {
      label: "Projects Completed",
      value: 2,
      suffix: "+",
      placeholderNote: "Update value in data.js"
    },
    {
      label: "Years of Experience",
      value: 1,
      suffix: "+",
      placeholderNote: "Update value in data.js"
    },
    {
      label: "Design Systems Built",
      value: 0,
      suffix: "",
      placeholderNote: "Update value in data.js"
    },
    {
      label: "Client Collaborations",
      value: 0,
      suffix: "+",
      placeholderNote: "Update value in data.js"
    }
  ],

  /**
   * --------------------------------------------------------------------------
   * EDUCATION TIMELINE
   * --------------------------------------------------------------------------
   * Add or remove education entries below.
   * Set logo to "" if you prefer to display the default graduation icon.
   */
  education: [
    {
      institution: "Mansoura Universty",
      degree: "very good ",
      major: "[Faculty of Computer Science, IT department ]",
      startDate: "2023",
      endDate: "2027",
      description:
        "Throughout my university journey as an Information Technology student, I have developed a strong foundation in programming, problem-solving, database management, networking, and software development. I have worked on various academic projects that enhanced my technical skills, creativity, and ability to work collaboratively. This journey has helped me grow both academically and personally, preparing me to face real-world challenges and continuously explore new technologies.",
      logo: "assets/images/education/institution-1.png"
    },
    {
      institution: "National telecommunications institute (NTI)",
      degree: "very good",
      major: "UI/UX designing ",
      startDate: "10/206",
      endDate: "12/26",
      description:
        "During my UI/UX Design course, I learned the fundamentals of user interface and user experience design, focusing on creating user-friendly, visually appealing, and functional digital experiences. I gained practical experience in wireframing, prototyping, user research, and designing interfaces using Figma. This course helped me develop my creativity, design thinking, and understanding of user-centered design principles.",
      logo: "assets/images/education/logo.png"
    }
  ],

  /**
   * --------------------------------------------------------------------------
   * SKILLS (Categorized Bento Grid)
   * --------------------------------------------------------------------------
   * Supported icon keys:
   * "layout", "compass", "search", "wireframe", "prototype", "flow",
   * "figma", "figjam", "xd", "photoshop", "illustrator",
   * "puzzle", "message", "sparkles", "target"
   */
  skills: {
    designSkills: {
      title: "Design Skills",
      subtitle: "Core interface and experience architecture capabilities",
      items: [
        { name: "UI Design", icon: "layout" },
        { name: "UX Design", icon: "compass" },
        { name: "User Research", icon: "search" },
        { name: "Wireframing", icon: "wireframe" },
        { name: "Prototyping", icon: "prototype" },
        { name: "User Flows", icon: "flow" }
      ]
    },
    designTools: {
      title: "Design Tools",
      subtitle: "Primary software stack for exploration and handoff",
      items: [
        { name: "Figma", icon: "figma" },
        { name: "FigJam", icon: "figjam" },
        { name: "Adobe XD", icon: "xd" },
        { name: "Photoshop", icon: "photoshop" },
        { name: "Illustrator", icon: "illustrator" }
      ]
    },
    professionalSkills: {
      title: "Professional Skills",
      subtitle: "Collaboration and execution habits across product teams",
      items: [
        { name: "Problem-Solving", icon: "puzzle" },
        { name: "Communication", icon: "message" },
        { name: "Creativity", icon: "sparkles" },
        { name: "Attention to Detail", icon: "target" }
      ]
    }
  },

  /**
   * --------------------------------------------------------------------------
   * PROJECTS & CASE STUDIES
   * --------------------------------------------------------------------------
   * Each project gets a unique case study URL:
   *   project-details.html?project=<slug>
   *
   * Optional case-study fields (overview, problemStatement, goals, userResearch,
   * userPersonas, userFlows, wireframes, designProcess, finalDesigns, results,
   * gallery, behanceUrl, figmaUrl):
   * Leave any field as "" / [] / null if unavailable — empty sections are
   * automatically omitted from the case study page.
   */
  projects: [
    {
      slug: "project-case-study-01",
      title: "[Project Title 01 — Web Application]",
      category: "Web App",
      shortDescription:
        "[Editable Placeholder: Concise one-to-two sentence summary of the product, target users, and UI/UX focus.]",
      previewImage: "assets/images/projects/project-1.png",
      previewAlt: "Preview screen for [Project Title 01]",
      behanceUrl: "",
      figmaUrl: "",
      meta: {
        role: "[Role — e.g., Lead UI/UX Designer]",
        timeline: "[Timeline]",
        tools: ["Figma", "FigJam"]
      },
      overview:
        "[Editable Placeholder: Provide an overview of the product context, scope, and your responsibilities.]",
      problemStatement:
        "[Editable Placeholder: Describe the core usability or workflow problem this project addressed.]",
      goals: [
        "[Editable Goal 01: Clarify primary user task flows]",
        "[Editable Goal 02: Establish a reusable component structure]",
        "[Editable Goal 03: Improve visual hierarchy and accessibility]"
      ],
      userResearch:
        "[Editable Placeholder: Document genuine research methods used (interviews, usability sessions, heuristic review) once available.]",
      userPersonas: [
        {
          name: "[Persona Placeholder]",
          role: "[User Segment]",
          summary: "[Editable Placeholder: Key goals, context, and pain points observed during discovery.]"
        }
      ],
      userFlows:
        "[Editable Placeholder: Outline the core end-to-end user journey and decision points designed for this product.]",
      wireframes:
        "[Editable Placeholder: Describe low-fidelity exploration and structural layout iterations before visual styling.]",
      designProcess: [
        {
          phase: "01. Discovery & Framing",
          detail: "[Editable Placeholder: Scope alignment, requirements review, and information architecture.]"
        },
        {
          phase: "02. Wireframing & Flows",
          detail: "[Editable Placeholder: Low-fidelity structures and core user flow validation.]"
        },
        {
          phase: "03. Visual Design & Prototyping",
          detail: "[Editable Placeholder: High-fidelity UI system, responsive states, and interactive prototype.]"
        }
      ],
      finalDesigns:
        "[Editable Placeholder: Summarize key UI decisions, typography, grid discipline, and component states in the final interface.]",
      results: "",
      gallery: [
        {
          src: "assets/images/projects/project-1-detail-1.png",
          alt: "[Project Title 01] wireframe and flow screen",
          caption: "[Caption Placeholder 01 — Replace with real screen caption]"
        },
        {
          src: "assets/images/projects/project-1-detail-2.png",
          alt: "[Project Title 01] final interface screen",
          caption: "[Caption Placeholder 02 — Replace with real screen caption]"
        }
      ]
    },
    {
      slug: "project-case-study",
      title: "TOURQU — Mobile Experience",
      category: "Mobile App",
      shortDescription:
        "A Responsive APP for maintaining and modifing your car that what every thing needs ",
      previewImage: "assets/images/projects/project-2.png",
      previewAlt: "Preview screen for TOURQU",
      behanceUrl: "",
      figmaUrl: "https://www.figma.com/design/SItAxjN3GynFCGtvbN3sY7/Fady-personal?node-id=287-70&t=QqDZW5aqRlTNSH2L-1",
      meta: {
        role: "[UX resarcher , UI designer , Product Designer]",
        timeline: "[1 month ]",
        tools: ["Figma", "Illustrator"]
      },
      overview:
        "[Editable Placeholder: Introduce the mobile product purpose, platform constraints, and design focus.]",
      problemStatement:
        "[Editable Placeholder: State the friction points users encountered in the existing or conceptual mobile experience.]",
      goals: [
        "[Editable Goal 01: Streamline mobile onboarding and navigation]",
        "[Editable Goal 02: Optimize touch targets and thumb-zone ergonomics]"
      ],
      userResearch: "",
      userPersonas: [],
      userFlows:
        "[Editable Placeholder: Summarize primary mobile navigation paths and task completion steps.]",
      wireframes:
        "[Editable Placeholder: Note screen-by-screen wireframe iterations and responsive breakpoint checks.]",
      designProcess: [
        {
          phase: "01. Audit & Flows",
          detail: "[Editable Placeholder: Screen inventory and mobile task flow simplification.]"
        },
        {
          phase: "02. Interactive Prototype",
          detail: "[Editable Placeholder: Clickable mobile flows and micro-interaction timing.]"
        }
      ],
      finalDesigns:
        "[Editable Placeholder: Describe the visual language, dark/light contrast decisions, and native pattern alignment.]",
      results: "",
      gallery: [
        {
          src: "assets/images/projects/project-2-detail-1.png",
          alt: "[Project Title 02] mobile screens overview",
          caption: "[Caption Placeholder 01 — Replace with real mobile screen caption]"
        },
        {
          src: "assets/images/projects/project-2-detail-2.png",
          alt: "[Project Title 02] interactive detail view",
          caption: "[Caption Placeholder 02 — Replace with real mobile screen caption]"
        }
      ]
    },
    {
      slug: "project-case-study-03",
      title: "[Project Title 03 — Design System]",
      category: "Design System",
      shortDescription:
        "[Editable Placeholder: Component library, design tokens, and documentation built for cross-product consistency.]",
      previewImage: "assets/images/projects/project-3.png",
      previewAlt: "Preview screen for [Project Title 03]",
      behanceUrl: "",
      figmaUrl: "",
      meta: {
        role: "[Role — e.g., UI Systems Designer]",
        timeline: "[Timeline]",
        tools: ["Figma", "FigJam"]
      },
      overview:
        "[Editable Placeholder: Explain the product ecosystem need for standardized tokens, components, and usage guidelines.]",
      problemStatement:
        "[Editable Placeholder: Detail visual inconsistencies, duplicated UI patterns, or handoff friction prior to the system.]",
      goals: [
        "[Editable Goal 01: Define semantic color, typography, and spacing tokens]",
        "[Editable Goal 02: Document accessible component states and variants]"
      ],
      userResearch: "",
      userPersonas: [],
      userFlows: "",
      wireframes: "",
      designProcess: [
        {
          phase: "01. UI Inventory",
          detail: "[Editable Placeholder: Auditing existing buttons, inputs, cards, and modals.]"
        },
        {
          phase: "02. Token & Component Architecture",
          detail: "[Editable Placeholder: Structuring variants, auto-layout rules, and contrast standards.]"
        }
      ],
      finalDesigns:
        "[Editable Placeholder: Describe the resulting component catalog and developer handoff structure.]",
      results: "",
      gallery: [
        {
          src: "assets/images/projects/project-3-detail-1.png",
          alt: "[Project Title 03] token foundations",
          caption: "[Caption Placeholder 01 — Replace with token system image]"
        },
        {
          src: "assets/images/projects/project-3-detail-2.png",
          alt: "[Project Title 03] component library overview",
          caption: "[Caption Placeholder 02 — Replace with component library image]"
        }
      ]
    },
    /*{
      slug: "project-case-study-04",
      title: "[Project Title 04 — Responsive Website]",
      category: "Website",
      shortDescription:
        "[Editable Placeholder: Responsive marketing or editorial web experience focused on clear storytelling and conversion paths.]",
      previewImage: "assets/images/projects/project-4.png",
      previewAlt: "Preview screen for [Project Title 04]",
      behanceUrl: "",
      figmaUrl: "",
      meta: {
        role: "[Role — e.g., Web & UI Designer]",
        timeline: "[Timeline]",
        tools: ["Figma", "Photoshop"]
      },
      overview:
        "[Editable Placeholder: Outline the website objectives, audience expectations, and responsive layout strategy.]",
      problemStatement:
        "[Editable Placeholder: Summarize navigation clarity, content hierarchy, or mobile responsiveness gaps.]",
      goals: [
        "[Editable Goal 01: Establish a clear above-the-fold value hierarchy]",
        "[Editable Goal 02: Ensure seamless layout adaptation across desktop, tablet, and mobile]"
      ],
      userResearch: "",
      userPersonas: [],
      userFlows: "[Editable Placeholder: Map key landing, exploration, and inquiry paths.]",
      wireframes: "[Editable Placeholder: Describe modular section grid planning across viewports.]",
      designProcess: [
        {
          phase: "01. Content Structure",
          detail: "[Editable Placeholder: Information hierarchy and section pacing.]"
        },
        {
          phase: "02. Responsive Visual Design",
          detail: "[Editable Placeholder: Grid alignment, typography scale, and interactive states.]"
        }
      ],
      finalDesigns:
        "[Editable Placeholder: Highlight key visual refinements and responsive page compositions.]",
      results: "",
      gallery: [
        {
          src: "assets/images/projects/project-4-detail-1.png",
          alt: "[Project Title 04] desktop layout",
          caption: "[Caption Placeholder 01 — Replace with desktop layout caption]"
        },
        {
          src: "assets/images/projects/project-4-detail-2.png",
          alt: "[Project Title 04] responsive views",
          caption: "[Caption Placeholder 02 — Replace with responsive layout caption]"
        }
      ]
    },
    {
      slug: "project-case-study-05",
      title: "[Project Title 05 — Product Concept]",
      category: "Web App",
      shortDescription:
        "[Editable Placeholder: Additional case study slot demonstrating Load More pagination and multi-project scaling.]",
      previewImage: "assets/images/projects/project-5.png",
      previewAlt: "Preview screen for [Project Title 05]",
      behanceUrl: "",
      figmaUrl: "",
      meta: {
        role: "[Role — e.g., UI/UX Designer]",
        timeline: "[Timeline]",
        tools: ["Figma", "Adobe XD"]
      },
      overview:
        "[Editable Placeholder: Add project background or replace with another completed case study.]",
      problemStatement:
        "[Editable Placeholder: Define the user problem and key constraints addressed.]",
      goals: [
        "[Editable Goal 01: Replace with verified project objective]"
      ],
      userResearch: "",
      userPersonas: [],
      userFlows: "",
      wireframes: "",
      designProcess: [],
      finalDesigns:
        "[Editable Placeholder: Add final visual summary or remove this project entry if not needed.]",
      results: "",
      gallery: [
        {
          src: "assets/images/projects/project-5-detail-1.png",
          alt: "[Project Title 05] interface detail",
          caption: "[Caption Placeholder — Replace with real screen caption]"
        }
      ]
    }*/
  ],

  /**
   * --------------------------------------------------------------------------
   * CERTIFICATIONS
   * --------------------------------------------------------------------------
   * Replace these placeholder slots with genuine certificates you have earned.
   */
  certifications: [
    {
      title: "Digital Markting and Media buyer  ",
      issuer: "ITI",
      date: "7/2026",
      image: "assets/images/certificates/cert-1.png",
      alt: "Placeholder certificate preview 01"
    },
    {
      title: "Saels , Accounting , legal accounting, IT support ",
      issuer: "K.H.K personal Company ",
      date: "2024 until Now ",
      image: "assets/images/certificates/cert-2.png",
      alt: "Placeholder certificate preview 02"
    },
   /* {
      title: "[Certificate Title 03 — Replace with Real Credential]",
      issuer: "[Issuing Organization]",
      date: "[Issue Date]",
      image: "assets/images/certificates/cert-3.png",
      alt: "Placeholder certificate preview 03"
    }*/
  ],

  /**
   * --------------------------------------------------------------------------
   * FEEDBACK / TESTIMONIALS
   * --------------------------------------------------------------------------
   * Intentionally empty until genuine client, colleague, or team feedback is
   * supplied. Uncomment and populate entries using the template below:
   *
   * {
   *   name: "Full Name",
   *   role: "Product Manager, Company Name",
   *   relationship: "Client", // "Client" | "Colleague" | "Team Member"
   *   image: "assets/images/testimonials/avatar-placeholder.png",
   *   text: "Genuine feedback quote here.",
   *   rating: 5 // Integer from 1 to 5
   * }
   */
  testimonials: [],

  /**
   * --------------------------------------------------------------------------
   * SERVICES (8 Core Offerings)
   * --------------------------------------------------------------------------
   */
  services: [
    {
      id: "ui-design",
      title: "UI Design",
      icon: "layout",
      shortDescription:
        "Refined, high-contrast interfaces crafted with balanced typography, clear hierarchy, and intentional visual polish.",
      details:
        "Creation of modern interface screens, interactive states, micro-copy hierarchy, and developer-ready Figma specifications aligned with brand identity.",
      deliverables: [
        "High-fidelity interface screens",
        "Interactive component states (hover, focus, error, empty)",
        "Visual style tokens and handoff specs"
      ]
    },
    {
      id: "ux-design",
      title: "UX Design",
      icon: "compass",
      shortDescription:
        "Structured product experiences designed to simplify complex workflows and support intuitive user decision-making.",
      details:
        "End-to-end user experience architecture covering task analysis, information architecture, journey mapping, and friction reduction.",
      deliverables: [
        "Information architecture & sitemaps",
        "Task & user journey mapping",
        "Usability-focused interaction flows"
      ]
    },
    {
      id: "website-design",
      title: "Website Design",
      icon: "globe",
      shortDescription:
        "Modern marketing, portfolio, and product websites engineered for clarity, storytelling, and strong visual presence.",
      details:
        "Custom page architecture, section pacing, responsive grid layouts, and clear conversion pathways tailored to your audience.",
      deliverables: [
        "Multi-section landing & marketing layouts",
        "Desktop, tablet, and mobile artboards",
        "Clean asset & style guide handoff"
      ]
    },
    {
      id: "mobile-app-design",
      title: "Mobile App Design",
      icon: "smartphone",
      shortDescription:
        "Native-feeling iOS and Android app interfaces optimized for thumb reach, speed, and everyday usability.",
      details:
        "Platform-aware mobile experiences featuring streamlined onboarding, gesture-friendly navigation, and cohesive component patterns.",
      deliverables: [
        "iOS & Android adaptive screen flows",
        "Onboarding & core feature interfaces",
        "Clickable mobile prototypes"
      ]
    },
    {
      id: "wireframing-prototyping",
      title: "Wireframing & Prototyping",
      icon: "prototype",
      shortDescription:
        "Low-fidelity blueprints and interactive prototypes to validate flows early before investing in full visual buildout.",
      details:
        "Rapid structural wireframes paired with linked Figma prototypes for stakeholder alignment, early usability checks, and engineering clarity.",
      deliverables: [
        "Low- and mid-fidelity wireframes",
        "Interactive clickable prototypes",
        "Flow annotations & edge-case coverage"
      ]
    },
    {
      id: "user-research",
      title: "User Research",
      icon: "search",
      shortDescription:
        "Evidence-led discovery, heuristic evaluations, and usability testing to ground design decisions in real user behavior.",
      details:
        "Structured user interviews, usability test scripts, synthesis boards, and actionable UX recommendations.",
      deliverables: [
        "Heuristic & usability audits",
        "Interview & test synthesis summaries",
        "Prioritized UX improvement recommendations"
      ]
    },
    {
      id: "responsive-design",
      title: "Responsive Design",
      icon: "devices",
      shortDescription:
        "Fluid multi-viewport layouts ensuring seamless readability and interaction across desktop, laptop, tablet, and mobile.",
      details:
        "Breakpoint-driven layout architecture, fluid spacing scales, and adaptive navigation patterns verified across screen sizes.",
      deliverables: [
        "Responsive breakpoint specifications",
        "Adaptive navigation & grid systems",
        "Touch and keyboard ergonomics review"
      ]
    },
    {
      id: "design-systems",
      title: "Design Systems",
      icon: "layers",
      shortDescription:
        "Scalable component libraries, semantic tokens, and usage documentation that accelerate product teams.",
      details:
        "Systematic color, typography, elevation, and component architecture built with Figma variants and clear developer guidelines.",
      deliverables: [
        "Color, type, and spacing token structure",
        "Reusable multi-state Figma components",
        "Usage & accessibility documentation"
      ]
    }
  ],

  /**
   * --------------------------------------------------------------------------
   * BUNDLES / PACKAGES
   * --------------------------------------------------------------------------
   * Do not include prices — each bundle displays "Contact for Pricing".
   */
  bundles: [
    {
      id: "basic",
      name: "Basic",
      tagline: "Focused Foundation",
      description:
        "Ideal for early concepts, single-page websites, or targeted interface refinements needing clear visual direction.",
      includedServices: ["UI Design", "Wireframing & Prototyping", "Responsive Design"],
      features: [
        "Core screen layout exploration & wireframes",
        "High-fidelity UI design for key views",
        "Responsive desktop and mobile adaptation",
        "Organized Figma file for developer handoff"
      ],
      highlighted: false,
      priceLabel: "Contact for Pricing"
    },
    {
      id: "standard",
      name: "Standard",
      tagline: "Complete Product Experience",
      description:
        "Built for growing web or mobile products requiring cohesive UX flows, interactive prototyping, and polished UI.",
      includedServices: [
        "UX Design",
        "UI Design",
        "Wireframing & Prototyping",
        "Responsive Design"
      ],
      features: [
        "User flow mapping and information architecture",
        "Interactive mid- and high-fidelity prototypes",
        "Full multi-screen UI across primary breakpoints",
        "Foundational component library & style guide"
      ],
      highlighted: true,
      priceLabel: "Contact for Pricing"
    },
    {
      id: "premium",
      name: "Premium",
      tagline: "End-to-End System & Strategy",
      description:
        "Tailored for comprehensive digital products requiring discovery research, full UX/UI architecture, and a scalable design system.",
      includedServices: [
        "User Research",
        "UX Design",
        "UI Design",
        "Design Systems",
        "Wireframing & Prototyping"
      ],
      features: [
        "Discovery audit, user flows, and UX strategy",
        "Comprehensive web or mobile product UI coverage",
        "Interactive prototype for stakeholder & user testing",
        "Documented design system with tokens & variants"
      ],
      highlighted: false,
      priceLabel: "Contact for Pricing"
    }
  ],

  /**www.linkedin.com/in/fady-amir-mm


   * --------------------------------------------------------------------------
   * SOCIAL LINKS & CONTACT INFORMATION
   * --------------------------------------------------------------------------
   * Replace empty strings ("") with your real URLs and contact details.
   * For WhatsApp: enter digits only with country code (e.g., "15551234567").
   */
  socialLinks: {
    email: "fedoameer331@gmail.com", // Example: "hello@yourdomain.com"
    linkedin: "www.linkedin.com/in/fady-amir-mm", // Example: "https://www.linkedin.com/in/your-handle"
    behance: "", // Example: "https://www.behance.net/your-handle"
    /*dribbble: "", // Example: "https://dribbble.com/your-handle"*/
    whatsappNumber: "201551555092" // Country code + number, digits only. Example: "15551234567"
  },

  contactInformation: {
    intro:
      "Have a product idea, redesign scope, or collaboration inquiry? Share your project details using the form or reach out directly through your preferred channel.",
    availabilityNote: "[Editable Placeholder: Availability status — e.g., Open for freelance & product design collaborations]",
    location: "[Editable Placeholder: City, Country / Remote]"
  }
};
