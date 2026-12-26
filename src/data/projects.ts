export interface PortfolioProject {
    id: string;
    slug: string;
    number: string;
    title: string;
    category: "Branding" | "UI / UX" | "Web & Code" | "Motion" | "3D & Art";
    year: string;
    role: string;
    client: string;
    featured: boolean; // true = shown in the 3D Portfolio Spring
    image: string;
    summary: string;
    challenge: string;
    solution: string;
    deliverables: string[];
    tools: string[];
    gallery: string[];
    liveUrl: string;
  }
  
  export const ALL_PROJECTS: PortfolioProject[] = [
    {
      id: "aura-brand",
      slug: "aura-studio-identity",
      number: "01",
      title: "Aura Studio Identity",
      category: "Branding",
      year: "2026",
      role: "Brand Designer & Art Director",
      client: "Aura Digital Studio",
      featured: true,
      image: "/assets/Projects/Samples/1.jpg",
      summary:
        "Complete visual identity, typography system, and launch campaign crafted for a modern digital-first studio.",
      challenge:
        "Aura needed a distinct visual language that stood out from generic minimalist tech agencies while remaining flexible across web, print, and social motion.",
      solution:
        "Built a high-contrast editorial identity system pairing custom display typography with luminous gradient accents and a modular social template kit.",
      deliverables: ["Brand Identity", "Typography System", "Social Kit", "Brand Guidelines"],
      tools: ["Illustrator", "Photoshop", "Figma"],
      gallery: [
        "/assets/Projects/Samples/1.jpg",
        "/assets/Projects/Samples/2.jpg",
        "/assets/Projects/Samples/3.jpg",
      ],
      liveUrl: "#",
    },
    {
      id: "lumen-packaging",
      slug: "lumen-botanical-packaging",
      number: "02",
      title: "Lumen Botanical Packaging",
      category: "Branding",
      year: "2025",
      role: "Visual Designer",
      client: "Lumen Skincare",
      featured: false, // Appears in "More in Branding" on single-project page
      image: "/assets/Projects/Samples/3.jpg",
      summary:
        "Tactile luxury packaging and print collateral designed for an organic botanical skincare line.",
      challenge:
        "Communicate clinical trust and natural warmth simultaneously on compact retail shelf packaging.",
      solution:
        "Designed embossed minimalist labels with botanical line-art illustrations and color-coded product tiers.",
      deliverables: ["Packaging Design", "Print Prepress", "Product Mockups"],
      tools: ["Illustrator", "Photoshop"],
      gallery: [
        "/assets/Projects/Samples/3.jpg",
        "/assets/Projects/Samples/1.jpg",
      ],
      liveUrl: "#",
    },
    {
      id: "guardian-ui",
      slug: "guardian-digital-realm",
      number: "03",
      title: "Guardian Digital Realm",
      category: "UI / UX",
      year: "2026",
      role: "Lead UI/UX Designer",
      client: "Guardian Labs",
      featured: true,
      image: "/assets/Projects/Samples/2.jpg",
      summary:
        "Cinematic dark-mode mobile experience balancing visual depth, fluid navigation, and micro-interactions.",
      challenge:
        "Users struggled with dense onboarding flows and cluttered dashboards on smaller mobile screens.",
      solution:
        "Redesigned the entire architecture around progressive disclosure, gesture-friendly navigation, and a calm dark-mode hierarchy.",
      deliverables: ["UX Research", "Wireframes", "Design System", "Interactive Prototype"],
      tools: ["Figma", "After Effects"],
      gallery: [
        "/assets/Projects/Samples/2.jpg",
        "/assets/Projects/Samples/4.jpg",
        "/assets/Projects/Samples/5.jpg",
      ],
      liveUrl: "#",
    },
    {
      id: "pulse-mobile-ux",
      slug: "pulse-creator-app",
      number: "04",
      title: "Pulse Creator App",
      category: "UI / UX",
      year: "2025",
      role: "Product Designer",
      client: "Pulse Media",
      featured: false, // Appears in "More in UI / UX"
      image: "/assets/Projects/Samples/5.jpg",
      summary:
        "Streamlined analytics and content scheduling mobile interface built for independent creators.",
      challenge:
        "Creators needed real-time performance insights without digging through complex multi-tab spreadsheets.",
      solution:
        "Crafted a swipeable card-based dashboard with clear visual cues and one-tap campaign scheduling.",
      deliverables: ["Mobile UI", "Component Library", "Usability Testing"],
      tools: ["Figma"],
      gallery: ["/assets/Projects/Samples/5.jpg", "/assets/Projects/Samples/2.jpg"],
      liveUrl: "#",
    },
    {
      id: "kinetix-web",
      slug: "kinetix-web-platform",
      number: "05",
      title: "Kinetix Web Platform",
      category: "Web & Code",
      year: "2026",
      role: "Creative Developer",
      client: "Kinetix Interactive",
      featured: true,
      image: "/assets/Projects/Samples/4.jpg",
      summary:
        "High-performance Next.js & GSAP experience engineered for 60fps scroll choreography and responsive storytelling.",
      challenge:
        "Deliver heavy motion choreography and rich visuals without sacrificing Lighthouse performance or mobile smoothness.",
      solution:
        "Engineered GPU-accelerated GSAP timelines, optimized WebP assets, and responsive MatchMedia breakpoints.",
      deliverables: ["Frontend Architecture", "GSAP Choreography", "Responsive UI"],
      tools: ["Next.js", "GSAP", "Tailwind CSS"],
      gallery: [
        "/assets/Projects/Samples/4.jpg",
        "/assets/Projects/Samples/6.jpg",
      ],
      liveUrl: "#",
    },
    {
      id: "velvet-motion",
      slug: "velvet-motion-reel",
      number: "06",
      title: "Velvet Motion Reel",
      category: "Motion",
      year: "2025",
      role: "Motion Designer",
      client: "Velvet Collective",
      featured: true,
      image: "/assets/Projects/Samples/6.jpg",
      summary:
        "Kinetic typography and product launch reels built to stop the scroll and elevate brand recall.",
      challenge:
        "Capture audience attention within the first 1.5 seconds across vertical social feeds.",
      solution:
        "Combined snappy rhythmic cuts, custom 3D transitions, and bold kinetic type synced to sound design.",
      deliverables: ["Launch Reel", "Kinetic Type", "Social Cutdowns"],
      tools: ["After Effects", "Premiere Pro"],
      gallery: ["/assets/Projects/Samples/6.jpg", "/assets/Projects/Samples/1.jpg"],
      liveUrl: "#",
    },
  ];
  
  export function getFeaturedProjects(): PortfolioProject[] {
    return ALL_PROJECTS.filter((p) => p.featured);
  }
  
  export function getProjectBySlug(slug: string): PortfolioProject | undefined {
    return ALL_PROJECTS.find((p) => p.slug === slug);
  }
  
  export function getRelatedProjects(
    category: PortfolioProject["category"],
    currentSlug: string
  ): PortfolioProject[] {
    return ALL_PROJECTS.filter(
      (p) => p.category === category && p.slug !== currentSlug
    );
  }