export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  description: string;
  activities: string[];
  icon: "Code2" | "ServerCog" | "Sparkles" | "BrainCircuit";
  accent: "primary" | "violet";
  image: string;
  imageAlt: string;
  deliverables: string[];
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "software-development",
    code: "SERVICE 01",
    title: "Software Development",
    description:
      "Building modern digital products that solve real business problems.",
    activities: [
      "Website Development",
      "Web Application Development",
      "Custom Software Development",
      "Learning Management Systems",
      "Business Automation",
    ],
    icon: "Code2",
    accent: "primary",
    image: "/images/service-software.jpg",
    imageAlt: "Software engineer writing clean application code on screen",
    deliverables: [
      "Responsive web platforms with modern UI/UX",
      "Full-stack web applications and admin portals",
      "Custom enterprise software & workflow modules",
      "Scalable LMS architectures for organizations",
    ],
  },
  {
    id: "it-services",
    code: "SERVICE 02",
    title: "IT Services",
    description:
      "Delivering dependable technology services and software solutions for businesses.",
    activities: [
      "IT Consulting",
      "Technical Support",
      "Software Solutions",
      "System Integration",
      "Digital Transformation",
    ],
    icon: "ServerCog",
    accent: "primary",
    image: "/images/service-it.jpg",
    imageAlt: "Technology specialist managing dual-system IT infrastructure and software tools",
    deliverables: [
      "Technology roadmaps and architecture advisory",
      "Cross-system API and platform integration",
      "Legacy workflow modernization & migration",
      "Structured technical maintenance & support",
    ],
  },
  {
    id: "events-innovation",
    code: "SERVICE 03",
    title: "Events & Innovation",
    description:
      "Encouraging technology innovation through collaborative technical experiences.",
    activities: [
      "Hackathons",
      "Coding Events",
      "Technical Workshops",
      "Innovation Programs",
    ],
    icon: "Sparkles",
    accent: "violet",
    image: "/images/service-events.jpg",
    imageAlt: "Developers and innovators gathered at a technology conference and event",
    deliverables: [
      "End-to-end hackathon & coding event formats",
      "Hands-on technical workshop tracks",
      "Rapid prototyping & product ideation sprints",
      "Collaborative developer innovation programs",
    ],
  },
  {
    id: "ai-emerging-tech",
    code: "SERVICE 04",
    title: "AI & Emerging Technologies",
    description:
      "Exploring intelligent technologies to create next-generation digital solutions.",
    activities: [
      "Generative AI Solutions",
      "AI Integration",
      "AI-Powered Applications",
      "Automation Solutions",
      "Emerging Technology Research",
    ],
    icon: "BrainCircuit",
    accent: "violet",
    image: "/images/service-ai.jpg",
    imageAlt: "Artificial intelligence and neural network technology visualization",
    deliverables: [
      "Generative AI copilots and knowledge assistants",
      "LLM API orchestration inside existing products",
      "Intelligent process and workflow automation",
      "Applied emerging technology prototypes",
    ],
  },
];
