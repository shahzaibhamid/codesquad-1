export interface CaseStudy {
  name: string;
  subtitle: string;
  problem: string;
  solution: string[];
  technology?: string[];
  results: string[];
  linkLabel?: string;
  linkUrl?: string;
}

export interface IndustryPortfolio {
  slug: string;
  icon: string;
  industryName: string;
  cardTitle: string;
  cardChallenges: string[];
  buttonLabel: string;
  exampleProject: string;
  pageTitle: string;
  pageDescription: string;
  pageIntro: string;
  industryProblems: string[];
  caseStudies: CaseStudy[];
}

export const industryPortfolios: IndustryPortfolio[] = [
  {
    slug: "healthcare",
    icon: "🏥",
    industryName: "Healthcare Automation",
    cardTitle: "Healthcare Automation",
    cardChallenges: [
      "No real-time patient monitoring",
      "Disconnected healthcare systems",
      "Manual therapist workflows",
    ],
    buttonLabel: "View Healthcare Solutions →",
    exampleProject: "RTM Kenetics",
    pageTitle: "Healthcare Automation Solutions",
    pageDescription:
      "We build HIPAA-compliant systems that automate patient engagement, remote monitoring, and healthcare workflows.",
    pageIntro: "Industry Problems",
    industryProblems: [
      "Lack of real-time patient monitoring",
      "Disconnected systems for billing and communication",
      "Manual therapist and patient workflow tracking",
      "Compliance and healthcare data-security requirements",
    ],
    caseStudies: [
      {
        name: "RTM Kenetics",
        subtitle: "Remote Therapeutic Monitoring Platform",
        problem:
          "Healthcare providers lacked real-time monitoring tools and used disconnected systems for billing and patient communication.",
        solution: [
          "Built a HIPAA-compliant remote therapeutic monitoring platform",
          "Video consultations and exercise tracking",
          "Automated therapist workflows and patient monitoring",
        ],
        technology: [
          "React",
          "Node.js",
          "PostgreSQL",
          "HIPAA video infrastructure",
        ],
        results: [
          "65% increase in patient engagement",
          "50% reduction in therapist workload",
          "Fully compliant healthcare system",
        ],
        linkLabel: "View Platform",
        linkUrl: "#",
      },
      {
        name: "AI Healthcare Engagement System",
        subtitle: "Patient Adherence and Therapy Visibility",
        problem:
          "Patients rarely followed therapy plans and therapists lacked visibility into adherence.",
        solution: [
          "AI reminders and check-ins",
          "Monitoring dashboards",
          "Automated reporting",
        ],
        results: [
          "Improved treatment adherence",
          "Faster therapist response time",
          "More consistent care delivery",
        ],
      },
    ],
  },
  {
    slug: "immigration",
    icon: "📄",
    industryName: "Immigration Process Automation",
    cardTitle: "Immigration Process Automation",
    cardChallenges: [
      "Manual immigration onboarding",
      "Complex documentation workflows",
      "No submission status tracking",
    ],
    buttonLabel: "View Immigration Solutions →",
    exampleProject: "SettleIn",
    pageTitle: "Immigration Process Automation Solutions",
    pageDescription:
      "AI-powered systems to simplify immigration documentation, onboarding, and advisory workflows.",
    pageIntro: "Industry Problems",
    industryProblems: [
      "Manual document processing across applications",
      "Complex onboarding flows for applicants",
      "Low visibility into progress and required actions",
      "Delays caused by missing or inconsistent documentation",
    ],
    caseStudies: [
      {
        name: "SettleIn",
        subtitle:
          "Digital platform helping immigrants manage documents and immigration progress.",
        problem:
          "Manual document processing and complex onboarding created delays and confusion for applicants.",
        solution: [
          "AI-powered OCR document processing",
          "Document scoring and feedback engine",
          "Centralized dashboard for onboarding and progress tracking",
        ],
        results: [
          "Automated document processing",
          "AI scoring system",
          "Faster onboarding experience",
        ],
        linkLabel: "settlein.io",
        linkUrl: "https://settlein.io",
      },
    ],
  },
  {
    slug: "education",
    icon: "🎓",
    industryName: "AI Learning Platforms",
    cardTitle: "AI Learning Platforms",
    cardChallenges: [
      "Low learner engagement",
      "Lack of conversational practice",
      "No personalized learning feedback",
    ],
    buttonLabel: "View Education Solutions →",
    exampleProject: "ED TECH AI",
    pageTitle: "AI Learning Platforms",
    pageDescription:
      "Conversational learning systems that improve outcomes with adaptive AI interactions.",
    pageIntro: "Industry Problems",
    industryProblems: [
      "Lack of real conversational language practice",
      "No personalized pronunciation feedback",
      "Low learner engagement in static modules",
      "Limited adaptive learning pathways",
    ],
    caseStudies: [
      {
        name: "ED TECH AI",
        subtitle: "AI-powered conversational language learning system.",
        problem:
          "Students lacked real conversational practice and personalized pronunciation feedback.",
        solution: [
          "AI speech recognition lessons",
          "Adaptive learning paths",
          "Gamified engagement flows",
        ],
        results: [
          "Immersive AI learning",
          "Personalized learning paths",
          "Higher engagement rates",
        ],
      },
    ],
  },
  {
    slug: "marketing",
    icon: "📢",
    industryName: "AI Marketing Systems",
    cardTitle: "AI Marketing Systems",
    cardChallenges: [
      "Manual content production",
      "High marketing costs",
      "Slow lead generation",
    ],
    buttonLabel: "View Marketing Solutions →",
    exampleProject: "Legal Content AI Factory",
    pageTitle: "AI Content and Marketing Automation",
    pageDescription:
      "Automated systems for content generation, distribution, and growth operations.",
    pageIntro: "Industry Problems",
    industryProblems: [
      "Manual content production and distribution",
      "High marketing costs with low operational leverage",
      "Slow growth loops due to manual execution",
      "Inconsistent channel publishing and reporting",
    ],
    caseStudies: [
      {
        name: "Legal Content AI Factory",
        subtitle:
          "AI-powered system generating and distributing content automatically across platforms.",
        problem:
          "Manual content production and high marketing costs.",
        solution: [
          "AI agents generating video content and blog posts",
          "Automated multi-platform content distribution",
          "Systemized publishing and campaign execution",
        ],
        results: [
          "Content generation fully automated",
          "Reduced marketing costs",
          "Higher client acquisition",
        ],
      },
    ],
  },
  {
    slug: "ecommerce",
    icon: "🛒",
    industryName: "E-commerce Intelligence",
    cardTitle: "E-commerce Intelligence",
    cardChallenges: [
      "Scattered marketplace product data",
      "Manual product content creation",
      "Difficult affiliate tracking",
    ],
    buttonLabel: "View Ecommerce Solutions →",
    exampleProject: "Mamas Compass",
    pageTitle: "Intelligent Product Discovery Platforms",
    pageDescription:
      "AI-enabled product discovery and recommendation systems for modern commerce teams.",
    pageIntro: "Industry Problems",
    industryProblems: [
      "Product data scattered across multiple marketplaces",
      "Manual content creation for product listings",
      "Weak recommendation and discovery flows",
      "Limited visibility into affiliate revenue",
    ],
    caseStudies: [
      {
        name: "Mamas Compass",
        subtitle: "AI-powered product aggregation and recommendation platform.",
        problem:
          "Product data was scattered across marketplaces and content creation remained manual.",
        solution: [
          "Centralized product aggregation system",
          "AI-generated product descriptions",
          "Recommendation logic and affiliate tracking",
        ],
        results: [
          "Simplified product discovery",
          "Affiliate revenue tracking",
          "Personalized recommendations",
        ],
      },
    ],
  },
  {
    slug: "automotive",
    icon: "🚗",
    industryName: "Sales Automation Systems",
    cardTitle: "Sales Automation Systems",
    cardChallenges: [
      "Manual lead capture",
      "Slow customer follow-ups",
      "Disorganized CRM data",
    ],
    buttonLabel: "View Automotive Solutions →",
    exampleProject: "TriState Auto Sales",
    pageTitle: "Sales Automation Systems",
    pageDescription:
      "Automotive sales systems that capture leads instantly and automate follow-up workflows.",
    pageIntro: "Industry Problems",
    industryProblems: [
      "Manual lead capture across channels",
      "Slow follow-ups causing missed opportunities",
      "Disorganized customer records and CRM workflows",
      "No centralized response system for new leads",
    ],
    caseStudies: [
      {
        name: "TriState Auto Sales",
        subtitle: "AI-powered lead capture and CRM automation system.",
        problem:
          "Manual lead capture and slow follow-ups caused lost sales opportunities.",
        solution: [
          "Multi-channel chatbot across Facebook, Instagram, WhatsApp, and web",
          "Automated lead qualification and instant responses",
          "Centralized CRM integration",
        ],
        results: [
          "Automated lead capture",
          "Instant customer responses",
          "Centralized CRM data",
        ],
      },
    ],
  },
  {
    slug: "saas-ai",
    icon: "🤖",
    industryName: "AI Platform Development",
    cardTitle: "AI Platform Development",
    cardChallenges: [
      "High-latency voice systems",
      "Lack of conversational intelligence",
      "Difficult AI system scaling",
    ],
    buttonLabel: "View AI Platform Solutions →",
    exampleProject: "VivaVoice AI",
    pageTitle: "AI Voice and Automation Platforms",
    pageDescription:
      "High-performance AI voice and automation systems designed for real-time conversations.",
    pageIntro: "Industry Problems",
    industryProblems: [
      "High latency in voice assistants",
      "Unnatural conversational flow",
      "Weak contextual memory between sessions",
      "Difficulty scaling real-time AI interactions",
    ],
    caseStudies: [
      {
        name: "VivaVoice AI",
        subtitle: "AI voice agent with sub-second latency and human-like conversations.",
        problem:
          "Voice assistants suffered from high latency and unnatural conversation flow.",
        solution: [
          "Dual-layer architecture for speed and context",
          "High-speed response system for low-latency replies",
          "Contextual AI models for natural conversation",
        ],
        results: [
          "<1 second response time",
          "Natural conversations",
          "Persistent memory across sessions",
        ],
      },
    ],
  },
  {
    slug: "legal",
    icon: "⚖️",
    industryName: "Legal Workflow Automation",
    cardTitle: "Legal Workflow Automation",
    cardChallenges: [
      "Manual case document handling",
      "Slow legal intake workflows",
      "Limited case status visibility",
    ],
    buttonLabel: "View Legal Solutions →",
    exampleProject: "Legal Intake and Draft Assistant",
    pageTitle: "Legal Workflow Automation Solutions",
    pageDescription:
      "Automation workflows that streamline legal intake, drafting, and operational visibility.",
    pageIntro: "Industry Problems",
    industryProblems: [
      "Heavy manual work in legal intake and drafting",
      "Document review bottlenecks",
      "Poor client visibility into case progress",
      "Compliance and audit trail requirements",
    ],
    caseStudies: [
      {
        name: "Legal Intake and Draft Assistant",
        subtitle: "Client Intake, Review, and Draft Workflows",
        problem:
          "Legal teams were overloaded with repetitive intake and document drafting tasks.",
        solution: [
          "Guided intake automation for clients",
          "Template-based draft generation",
          "Status timelines and internal review routing",
        ],
        results: [
          "Faster case intake completion",
          "Reduced repetitive drafting time",
          "Improved operational consistency",
        ],
      },
    ],
  },
  {
    slug: "customer-support",
    icon: "💬",
    industryName: "Customer Support Automation",
    cardTitle: "Customer Support Automation",
    cardChallenges: [
      "High ticket volume and backlog",
      "Slow first-response times",
      "Inconsistent support quality",
    ],
    buttonLabel: "View Support Solutions →",
    exampleProject: "Support Resolution Copilot",
    pageTitle: "Customer Support Automation Solutions",
    pageDescription:
      "AI-assisted support systems that improve response quality and operational efficiency.",
    pageIntro: "Industry Problems",
    industryProblems: [
      "Growing ticket volume with lean teams",
      "Slow first response and escalation handling",
      "Inconsistent support quality across agents",
      "Limited knowledge base coverage",
    ],
    caseStudies: [
      {
        name: "Support Resolution Copilot",
        subtitle: "AI-assisted Triage and Response Workflows",
        problem:
          "Support agents were overwhelmed and response quality varied by team and shift.",
        solution: [
          "AI triage and category routing",
          "Suggested responses with knowledge grounding",
          "Escalation automation for complex issues",
        ],
        results: [
          "Shorter response times",
          "Higher first-contact resolution",
          "Reduced support workload",
        ],
      },
    ],
  },
];

export const industryPortfolioBySlug = Object.fromEntries(
  industryPortfolios.map((portfolio) => [portfolio.slug, portfolio]),
) as Record<string, IndustryPortfolio>;

export interface IndustryTheme {
  cardGradient: string;
  pageGradient: string;
  badgeTone: string;
  bulletTone: string;
  buttonTone: string;
}

export const industryThemeBySlug: Record<string, IndustryTheme> = {
  healthcare: {
    cardGradient: "from-emerald-100 via-emerald-50 to-teal-100",
    pageGradient: "from-emerald-100/80 via-white to-teal-100/75",
    badgeTone: "bg-emerald-100/80 text-emerald-700 border-emerald-200/80",
    bulletTone: "bg-emerald-500",
    buttonTone: "from-emerald-600 to-teal-600",
  },
  immigration: {
    cardGradient: "from-sky-100 via-sky-50 to-blue-100",
    pageGradient: "from-sky-100/80 via-white to-blue-100/75",
    badgeTone: "bg-sky-100/80 text-sky-700 border-sky-200/80",
    bulletTone: "bg-sky-500",
    buttonTone: "from-sky-600 to-blue-600",
  },
  education: {
    cardGradient: "from-violet-100 via-violet-50 to-indigo-100",
    pageGradient: "from-violet-100/80 via-white to-indigo-100/75",
    badgeTone: "bg-violet-100/80 text-violet-700 border-violet-200/80",
    bulletTone: "bg-violet-500",
    buttonTone: "from-violet-600 to-indigo-600",
  },
  marketing: {
    cardGradient: "from-rose-100 via-rose-50 to-amber-100",
    pageGradient: "from-rose-100/80 via-white to-amber-100/75",
    badgeTone: "bg-rose-100/80 text-rose-700 border-rose-200/80",
    bulletTone: "bg-rose-500",
    buttonTone: "from-rose-600 to-amber-600",
  },
  ecommerce: {
    cardGradient: "from-amber-100 via-amber-50 to-orange-100",
    pageGradient: "from-amber-100/80 via-white to-orange-100/75",
    badgeTone: "bg-amber-100/80 text-amber-700 border-amber-200/80",
    bulletTone: "bg-amber-500",
    buttonTone: "from-amber-600 to-orange-600",
  },
  automotive: {
    cardGradient: "from-blue-100 via-blue-50 to-slate-100",
    pageGradient: "from-blue-100/80 via-white to-slate-100/80",
    badgeTone: "bg-blue-100/80 text-blue-700 border-blue-200/80",
    bulletTone: "bg-blue-500",
    buttonTone: "from-blue-600 to-slate-700",
  },
  "saas-ai": {
    cardGradient: "from-indigo-100 via-indigo-50 to-cyan-100",
    pageGradient: "from-indigo-100/80 via-white to-cyan-100/75",
    badgeTone: "bg-indigo-100/80 text-indigo-700 border-indigo-200/80",
    bulletTone: "bg-indigo-500",
    buttonTone: "from-indigo-600 to-cyan-600",
  },
  legal: {
    cardGradient: "from-zinc-200 via-zinc-100 to-stone-200",
    pageGradient: "from-zinc-200/80 via-white to-stone-200/75",
    badgeTone: "bg-zinc-200/80 text-zinc-700 border-zinc-300/80",
    bulletTone: "bg-zinc-600",
    buttonTone: "from-zinc-700 to-stone-700",
  },
  "customer-support": {
    cardGradient: "from-teal-100 via-teal-50 to-sky-100",
    pageGradient: "from-teal-100/80 via-white to-sky-100/75",
    badgeTone: "bg-teal-100/80 text-teal-700 border-teal-200/80",
    bulletTone: "bg-teal-500",
    buttonTone: "from-teal-600 to-sky-600",
  },
};
