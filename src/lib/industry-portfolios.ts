export interface CaseStudy {
  name: string;
  subtitle: string;
  clientContext: string;
  goals: string[];
  achievements: string[];
  linkLabel?: string;
  linkUrl?: string;
}

export interface IndustryPortfolio {
  slug: string;
  icon: string;
  industryName: string;
  cardTitle: string;
  cardOneLiner: string;
  cardMetrics: string[];
  exampleProject: string;
  pageTitle: string;
  pageDescription: string;
  caseStudy: CaseStudy;
}

export const industryPortfolios: IndustryPortfolio[] = [
  // 01 — RTM Kenetics · Healthcare
  {
    slug: "rtm-kenetics",
    icon: "🏥",
    industryName: "Healthcare",
    cardTitle: "RTM Kenetics · Healthcare",
    cardOneLiner: "AI-powered remote therapy monitoring platform",
    cardMetrics: [
      "65% more patient engagement",
      "50% less therapist workload",
      "Zero compliance violations since launch",
    ],
    exampleProject: "portal.keneticssolutions.com",
    pageTitle: "RTM Kenetics — Remote Therapeutic Monitoring Platform",
    pageDescription:
      "A remote therapeutic care provider looking to modernize patient monitoring and reduce manual therapist workload.",
    caseStudy: {
      name: "RTM Kenetics",
      subtitle: "Remote Therapeutic Monitoring Platform",
      clientContext:
        "RTM Kenetics is a remote therapeutic care provider that needed to replace disconnected, non-compliant tools with a unified platform and reduce the manual workload of their therapists.",
      goals: [
        "Replace disconnected, non-compliant tools with a single HIPAA-compliant platform",
        "Give therapists real-time visibility into patient exercise performance",
        "Reduce the manual workload of monitoring and follow-up",
        "Enable therapists to assign and manage custom exercise plans remotely",
      ],
      achievements: [
        "65% increase in patient engagement through automated monitoring and feedback",
        "50% reduction in therapist workload via automated exercise tracking and reporting",
        "Zero compliance violations since launch",
        "Custom exercise plans assigned and tracked entirely within the platform",
      ],
      linkLabel: "portal.keneticssolutions.com",
      linkUrl: "https://portal.keneticssolutions.com",
    },
  },

  // 02 — Settle In · Immigration
  {
    slug: "settle-in",
    icon: "📄",
    industryName: "Immigration",
    cardTitle: "Settle In · Immigration",
    cardOneLiner: "Automated document processing and AI scoring for U.S. immigrant onboarding",
    cardMetrics: [
      "100% of cases processed without manual intervention",
      "Document processing reduced from days to seconds",
      "Full compliance and audit trail maintained",
    ],
    exampleProject: "settlein.io",
    pageTitle: "Settle In — Digital Advisory Platform for New Immigrants in the U.S.",
    pageDescription:
      "A U.S.-based immigration advisory service helping new immigrants navigate documentation and onboarding requirements.",
    caseStudy: {
      name: "Settle In",
      subtitle: "Digital Advisory Platform for New Immigrants in the U.S.",
      clientContext:
        "Settle In is a U.S.-based immigration advisory service helping new immigrants navigate documentation and onboarding requirements. They needed to eliminate manual document handling and provide instant feedback to applicants.",
      goals: [
        "Eliminate manual document handling during immigrant onboarding",
        "Give applicants instant feedback on their document quality and completeness",
        "Build admin visibility into submission status across all cases",
        "Ensure full compliance and data accuracy at every step",
      ],
      achievements: [
        "Document processing reduced from days to seconds through OCR automation",
        "AI-powered scoring provides instant feedback on every submission",
        "100% of onboarding cases processed without manual intervention",
        "Full compliance and audit trail maintained across all submissions",
      ],
      linkLabel: "settlein.io",
      linkUrl: "https://settlein.io",
    },
  },

  // 03 — Gaeilgeoir · Education
  {
    slug: "gaeilgeoir",
    icon: "🎓",
    industryName: "Education",
    cardTitle: "Gaeilgeoir · Education",
    cardOneLiner: "AI-driven Irish language learning platform with real-time speech recognition",
    cardMetrics: [
      "Adaptive learning paths, personalized pronunciation feedback at scale",
      "40% increase in average session length via gamification",
      "Learners served across multiple countries",
    ],
    exampleProject: "gaeilgeoir.ai",
    pageTitle: "Gaeilgeoir — AI-Powered Irish Language Learning Platform",
    pageDescription:
      "An Irish language education platform focused on immersive, AI-driven conversational learning.",
    caseStudy: {
      name: "Gaeilgeoir",
      subtitle: "AI-Powered Irish Language Learning Platform",
      clientContext:
        "Gaeilgeoir is an Irish language education platform focused on immersive, AI-driven conversational learning. They wanted to go beyond static text lessons and deliver real pronunciation feedback and adaptive paths.",
      goals: [
        "Increase learner engagement beyond traditional text-based methods",
        "Provide real conversational practice with pronunciation feedback",
        "Build adaptive learning paths that adjust to each learner's level",
        "Make cultural language learning more immersive and accessible",
      ],
      achievements: [
        "Real-time speech recognition delivers instant pronunciation feedback on every session",
        "Adaptive learning paths reduce time-to-fluency by adjusting difficulty automatically",
        "Gamification increased average session length by 40%",
        "Platform now serves learners across multiple countries with localized content",
      ],
      linkLabel: "gaeilgeoir.ai/conversation",
      linkUrl: "https://gaeilgeoir.ai/conversation",
    },
  },

  // 04 — Tri-State Auto · Automotive Sales
  {
    slug: "tri-state-auto-sales",
    icon: "🚗",
    industryName: "Automotive Sales",
    cardTitle: "Tri-State Auto · Automotive Sales",
    cardOneLiner:
      "Multi-channel lead capture and sales automation across WhatsApp, Instagram, Facebook, and web",
    cardMetrics: [
      "Loan verification cut from hours to 5 minutes",
      "100% of first-touch responses automated",
      "All follow-ups and scheduling fully automated",
    ],
    exampleProject: "tristateautosales.com",
    pageTitle: "Tri-State Auto — Unified Lead Capture and Sales Automation Platform",
    pageDescription:
      "A multi-location car dealership looking to unify lead capture across social channels and automate their sales pipeline.",
    caseStudy: {
      name: "Tri-State Auto",
      subtitle: "Unified Lead Capture and Sales Automation Platform",
      clientContext:
        "Tri-State Auto is a multi-location car dealership that needed to capture leads from every channel in one place and automate their entire initial sales pipeline.",
      goals: [
        "Capture leads from every channel — WhatsApp, Instagram, Facebook, and web — in one place",
        "Automate initial responses and qualification so no lead goes unanswered",
        "Streamline loan verification and meeting scheduling",
        "Give the sales team a single CRM view of every prospect",
      ],
      achievements: [
        "Multi-channel chatbot handles 100% of first-touch responses automatically",
        "Loan verification process reduced from hours to under 5 minutes",
        "Meeting scheduling fully automated with zero manual coordination",
        "All customer data centralized in a single CRM dashboard",
      ],
      linkLabel: "tristateautosales.com",
      linkUrl: "https://tristateautosales.com",
    },
  },

  // 05 — YallaLingo · AI Voice
  {
    slug: "yallalingo",
    icon: "🎙️",
    industryName: "AI Voice",
    cardTitle: "YallaLingo · AI Voice",
    cardOneLiner: "Omnichannel AI voice agent with persistent memory",
    cardMetrics: [
      "Sub-second response latency",
      "Human-like conversation quality",
      "Deployed across 3 applications from a single core architecture",
    ],
    exampleProject: "voiceagent.yallalingo.com",
    pageTitle: "YallaLingo — Omnichannel AI Voice Agent",
    pageDescription:
      "A language and communication platform requiring a production-grade AI voice agent with natural conversation quality.",
    caseStudy: {
      name: "YallaLingo",
      subtitle: "Omnichannel AI Voice Agent",
      clientContext:
        "YallaLingo is a language and communication platform that needed a production-grade AI voice agent delivering sub-second latency and persistent cross-session memory.",
      goals: [
        "Achieve sub-second response latency for natural real-time conversation",
        "Build persistent memory so the agent retains context across sessions",
        "Support dynamic voice styles to match different conversation tones",
        "Deploy across multiple applications without rebuilding the core system",
      ],
      achievements: [
        "Response latency consistently under 1 second across all interactions",
        "Persistent memory enables the agent to recall context from previous conversations",
        "Dynamic voice styles adapt tone in real time based on conversation context",
        "Deployed across 3 applications from a single core architecture",
      ],
      linkLabel: "voiceagent.yallalingo.com",
      linkUrl: "https://voiceagent.yallalingo.com",
    },
  },

  // 06 — Tri-State Auto · Customer Support
  {
    slug: "tri-state-auto-support",
    icon: "💬",
    industryName: "Customer Support",
    cardTitle: "Tri-State Auto · Customer Support",
    cardOneLiner:
      "Omnichannel AI support system across WhatsApp, Instagram, Facebook, and web",
    cardMetrics: [
      "80% of inquiries resolved automatically",
      "95% customer satisfaction",
      "Response time reduced from hours to under 2 minutes",
    ],
    exampleProject: "tristateautosales.com",
    pageTitle: "Tri-State Auto — Omnichannel AI-Driven Support Ecosystem",
    pageDescription:
      "Expanding their automation beyond lead capture to cover full customer support across all digital channels.",
    caseStudy: {
      name: "Tri-State Auto — Customer Support",
      subtitle: "Omnichannel AI-Driven Support Ecosystem",
      clientContext:
        "Tri-State Auto expanded their automation beyond lead capture to cover full customer support, unifying Instagram, Facebook, WhatsApp, and web into a single AI-powered hub.",
      goals: [
        "Reduce response time from hours to near-instant across all channels",
        "Eliminate manual handling of routine support inquiries",
        "Unify Instagram, Facebook, WhatsApp, and web into one support hub",
        "Maintain high customer satisfaction at scale without growing the support team",
      ],
      achievements: [
        "Average response time reduced from several hours to under 2 minutes",
        "80% of support inquiries resolved automatically without human involvement",
        "All channels unified into a single AI-powered dashboard",
        "95% customer satisfaction maintained at full automation",
      ],
      linkLabel: "tristateautosales.com",
      linkUrl: "https://tristateautosales.com",
    },
  },

  // 07 — VoxSync AI · SaaS
  {
    slug: "voxsync-ai",
    icon: "🔊",
    industryName: "SaaS",
    cardTitle: "VoxSync AI · SaaS",
    cardOneLiner:
      "Voice extraction, training, and character voice generation platform",
    cardMetrics: [
      "Voice training pipeline reduced from days to under 2 hours",
      "Fully automated — no manual editing required",
      "10x processing capacity with no added headcount",
    ],
    exampleProject: "VoxSync AI",
    pageTitle: "VoxSync AI — Voice Extraction, Training and Character Voice Generation Platform",
    pageDescription:
      "A SaaS company building a platform for automated voice training and character voice management for content creators.",
    caseStudy: {
      name: "VoxSync AI",
      subtitle: "Voice Extraction, Training and Character Voice Generation Platform",
      clientContext:
        "VoxSync AI is a SaaS company building a platform for automated voice training and character voice management. Content teams needed to go from raw footage to usable voice models without manual editing.",
      goals: [
        "Eliminate manual video editing and voice clip extraction",
        "Automate the voice training pipeline from raw footage to usable model",
        "Enable scalable on-demand voice generation from scripts",
        "Give content teams centralized management of all character voices",
      ],
      achievements: [
        "Voice training pipeline reduced from days to under 2 hours through full automation",
        "On-demand voice generation from scripts with no manual editing required",
        "Character voice library centralized and manageable by non-technical team members",
        "Processing capacity scaled to handle 10x volume without additional headcount",
      ],
    },
  },

  // 08 — My Modern Law · Marketing
  {
    slug: "my-modern-law",
    icon: "⚖️",
    industryName: "Marketing",
    cardTitle: "My Modern Law · Marketing",
    cardOneLiner:
      "AI media factory for automated legal content generation and distribution",
    cardMetrics: [
      "100% automated content pipeline",
      "60% reduction in marketing cost per lead",
      "Content distributed across 4 platforms simultaneously",
    ],
    exampleProject: "mymodernlaw.com",
    pageTitle: "My Modern Law — AI Media Factory for Automated Content Generation and Distribution",
    pageDescription:
      "A legal services firm looking to replace manual content marketing with a fully automated AI-driven content pipeline.",
    caseStudy: {
      name: "My Modern Law",
      subtitle: "AI Media Factory for Automated Content Generation and Distribution",
      clientContext:
        "My Modern Law is a legal services firm that needed to replace manual content marketing with a fully automated AI-driven pipeline — from brief to published post, with built-in compliance checks.",
      goals: [
        "Remove manual content creation from the marketing workflow entirely",
        "Generate compliant, platform-ready content at scale",
        "Distribute content across multiple social platforms automatically",
        "Reduce client acquisition costs through consistent high-volume output",
      ],
      achievements: [
        "100% of content generation automated from brief to published post",
        "Compliance checking built into every piece before distribution",
        "Content distributed across 4 platforms simultaneously without manual intervention",
        "Marketing cost per lead reduced by approximately 60%",
      ],
      linkLabel: "mymodernlaw.com",
      linkUrl: "https://mymodernlaw.com",
    },
  },

  // 09 — iPromo · Marketing CRM
  {
    slug: "ipromo",
    icon: "📊",
    industryName: "Marketing CRM",
    cardTitle: "iPromo · Marketing CRM",
    cardOneLiner:
      "Automated lead enrichment and outreach platform on Salesforce and ZoomInfo",
    cardMetrics: [
      "Lead-to-contact time cut from 24 hours to under 2 hours",
      "Fully automated personalized campaigns",
      "Salesforce as single source of truth — no manual data entry",
    ],
    exampleProject: "ipromo.com",
    pageTitle: "iPromo — Automated Marketing and Lead Enrichment Platform",
    pageDescription:
      "A promotional products company requiring a fully automated marketing and lead enrichment system built on Salesforce.",
    caseStudy: {
      name: "iPromo",
      subtitle: "Automated Marketing and Lead Enrichment Platform",
      clientContext:
        "iPromo is a promotional products company that needed Salesforce to be their single source of truth, with leads enriched automatically and outreach campaigns firing without manual input.",
      goals: [
        "Make Salesforce the single source of truth for all marketing and sales activity",
        "Enrich leads automatically without manual data entry",
        "Run personalized outreach campaigns at scale",
        "Eliminate the lag between lead capture and first contact",
      ],
      achievements: [
        "Lead data enriched automatically via ZoomInfo with a 2-hour sync cycle",
        "Personalized email campaigns triggered automatically based on lead attributes",
        "Time from lead capture to first outreach reduced from 24 hours to under 2 hours",
        "Marketing operations running fully automated with no manual campaign management",
      ],
      linkLabel: "ipromo.com",
      linkUrl: "https://ipromo.com",
    },
  },

  // 10 — Mamas Compass · E-Commerce
  {
    slug: "mamas-compass",
    icon: "🛒",
    industryName: "E-Commerce",
    cardTitle: "Mamas Compass · E-Commerce",
    cardOneLiner:
      "AI product aggregation and recommendation platform across 5+ marketplaces",
    cardMetrics: [
      "80% faster content creation",
      "Affiliate revenue fully automated",
      "35% increase in average click-through rate",
    ],
    exampleProject: "mamascompass.com",
    pageTitle: "Mamas Compass — AI-Powered Product Aggregation and Discovery Platform",
    pageDescription:
      "A parenting-focused e-commerce platform aggregating products from multiple marketplaces into a single personalized discovery experience.",
    caseStudy: {
      name: "Mamas Compass",
      subtitle: "AI-Powered Product Aggregation and Discovery Platform",
      clientContext:
        "Mamas Compass is a parenting-focused e-commerce platform that needed to pull products from multiple marketplaces into one unified, personalized feed — with automated content and affiliate tracking.",
      goals: [
        "Aggregate product data from multiple marketplaces into a single discovery experience",
        "Automate product description and content generation",
        "Build affiliate tracking that attributes revenue accurately across sources",
        "Deliver personalized product recommendations to each user",
      ],
      achievements: [
        "Products aggregated from 5+ marketplaces into a single unified feed",
        "AI-generated product descriptions reduced content creation time by 80%",
        "Affiliate revenue tracking automated with accurate attribution across all sources",
        "Personalized recommendations increased average click-through rate by 35%",
      ],
      linkLabel: "mamascompass.com",
      linkUrl: "https://mamascompass.com",
    },
  },

  // 11 — DROP PR · Retail Intelligence
  {
    slug: "drop-pr",
    icon: "🏷️",
    industryName: "Retail Intelligence",
    cardTitle: "DROP PR · Retail Intelligence",
    cardOneLiner:
      "Real-time product comparison and price tracking across 8+ major retailers",
    cardMetrics: [
      "90%+ product matching accuracy",
      "70% reduction in content costs",
      "Affiliate revenue growing month-on-month",
    ],
    exampleProject: "DROP PR",
    pageTitle: "DROP PR — Intelligent Product Comparison Across Major Retailers",
    pageDescription:
      "A retail intelligence platform tracking prices and matching products across major online retailers to drive affiliate revenue.",
    caseStudy: {
      name: "DROP PR",
      subtitle: "Intelligent Product Comparison Across Major Retailers",
      clientContext:
        "DROP PR is a retail intelligence platform that needed to track prices across retailers in real time, match products automatically, and generate SEO-optimized content to drive affiliate revenue.",
      goals: [
        "Track prices across multiple retailers in real time without manual checking",
        "Match equivalent products across different retailer catalogues automatically",
        "Generate SEO-optimized content to drive organic traffic",
        "Monetize product comparisons through automated affiliate integration",
      ],
      achievements: [
        "Real-time price tracking across 8+ major retailers updated automatically",
        "AI-powered product matching achieves over 90% accuracy across retailer catalogues",
        "GPT-driven SEO content generation reduced content costs by 70%",
        "Affiliate revenue growing month-on-month through fully automated monetization",
      ],
    },
  },

  // 12 — Debate Partners · EdTech
  {
    slug: "debate-partners",
    icon: "🎤",
    industryName: "EdTech / AI Platform",
    cardTitle: "Debate Partners · EdTech",
    cardOneLiner:
      "AI-powered debate case and evidence packet generation platform pulling from 15,000+ sources",
    cardMetrics: [
      "Case creation reduced from weeks to under 5 minutes",
      "$99/year vs $1,700+ traditional cost — 90%+ savings",
      "3 debate formats fully automated",
    ],
    exampleProject: "debatepartners.com",
    pageTitle: "Debate Partners — AI-Powered Debate Case and Evidence Packet Generation Platform",
    pageDescription:
      "A U.S.-based EdTech platform backed by 30 years of competitive debate experience, serving high school debaters across Policy, Public Forum, and Lincoln-Douglas formats.",
    caseStudy: {
      name: "Debate Partners",
      subtitle: "AI-Powered Debate Case and Evidence Packet Generation Platform",
      clientContext:
        "Debate Partners is a U.S.-based EdTech platform backed by 30 years of competitive debate experience. They needed to automate research and case-building across 15,000+ sources to make professional-grade prep accessible at a fraction of the cost.",
      goals: [
        "Automate the generation of fully structured debate cases from a large source database",
        "Pull and curate relevant evidence from 15,000+ publications based on the specific debate resolution",
        "Reduce research and case-building time from hundreds of hours per season to minutes",
        "Support multiple debate formats from a single platform without rebuilding logic per format",
        "Make professional-grade debate preparation accessible at a fraction of the traditional cost",
      ],
      achievements: [
        "Debate case generation fully automated across all 3 formats — Policy, Public Forum, and Lincoln-Douglas",
        "Evidence packets curated from 15,000+ sources and matched to resolution parameters automatically",
        "Case creation time reduced from weeks of manual research to under 5 minutes per case",
        "Platform delivered at $99/year versus the $1,700+ traditional season cost — over 90% cost reduction for users",
        "10 cases per month generated on demand with full customization and download capability",
      ],
      linkLabel: "debatepartners.com",
      linkUrl: "https://debatepartners.com",
    },
  },

  // 13 — GengyveUSA · Health & Wellness E-Commerce
  {
    slug: "gengyveusa",
    icon: "🌿",
    industryName: "Health & Wellness E-Commerce",
    cardTitle: "GengyveUSA · Health & Wellness",
    cardOneLiner:
      "AI-assisted ad and SEO management for a Shopify-based natural mouthwash brand",
    cardMetrics: [
      "Automated campaign management across Google and Meta",
      "Organic visibility growth via AI-assisted SEO",
      "Cost per acquisition reduced through automated audience segmentation",
    ],
    exampleProject: "gengyveusa.com",
    pageTitle: "GengyveUSA — AI-Assisted Ad Management and SEO Automation for a Natural Oral Care Brand",
    pageDescription:
      "A disabled, veteran-owned natural mouthwash brand built on Shopify, targeting health-conscious consumers and dental professionals across the U.S.",
    caseStudy: {
      name: "GengyveUSA",
      subtitle: "AI-Assisted Ad Management and SEO Automation",
      clientContext:
        "GengyveUSA is a disabled, veteran-owned natural mouthwash brand on Shopify. They needed AI to manage paid ad campaigns and build organic SEO without a large in-house marketing team.",
      goals: [
        "Manage and optimize paid ad campaigns across Google and Meta without manual daily oversight",
        "Use AI to identify high-performing audience segments and adjust spend automatically",
        "Build organic search visibility through AI-assisted SEO content and keyword targeting",
        "Reduce cost per acquisition while scaling ad reach",
        "Keep campaign management lean without a large in-house marketing team",
      ],
      achievements: [
        "Ad campaign management automated with AI-driven budget allocation and audience optimization",
        "SEO content pipeline built to produce keyword-targeted blog and product copy consistently",
        "Organic search visibility improved through structured content targeting health and dental keywords",
        "Cost per acquisition reduced through automated audience segmentation and bid adjustments",
        "Marketing operations managed with minimal manual intervention across both paid and organic channels",
      ],
      linkLabel: "gengyveusa.com",
      linkUrl: "https://gengyveusa.com",
    },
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
  "rtm-kenetics": {
    cardGradient: "from-emerald-100 via-emerald-50 to-teal-100",
    pageGradient: "from-emerald-100/80 via-white to-teal-100/75",
    badgeTone: "bg-emerald-100/80 text-emerald-700 border-emerald-200/80",
    bulletTone: "bg-emerald-500",
    buttonTone: "from-emerald-600 to-teal-600",
  },
  "settle-in": {
    cardGradient: "from-sky-100 via-sky-50 to-blue-100",
    pageGradient: "from-sky-100/80 via-white to-blue-100/75",
    badgeTone: "bg-sky-100/80 text-sky-700 border-sky-200/80",
    bulletTone: "bg-sky-500",
    buttonTone: "from-sky-600 to-blue-600",
  },
  "gaeilgeoir": {
    cardGradient: "from-violet-100 via-violet-50 to-indigo-100",
    pageGradient: "from-violet-100/80 via-white to-indigo-100/75",
    badgeTone: "bg-violet-100/80 text-violet-700 border-violet-200/80",
    bulletTone: "bg-violet-500",
    buttonTone: "from-violet-600 to-indigo-600",
  },
  "tri-state-auto-sales": {
    cardGradient: "from-blue-100 via-blue-50 to-slate-100",
    pageGradient: "from-blue-100/80 via-white to-slate-100/80",
    badgeTone: "bg-blue-100/80 text-blue-700 border-blue-200/80",
    bulletTone: "bg-blue-500",
    buttonTone: "from-blue-600 to-slate-700",
  },
  "yallalingo": {
    cardGradient: "from-indigo-100 via-indigo-50 to-cyan-100",
    pageGradient: "from-indigo-100/80 via-white to-cyan-100/75",
    badgeTone: "bg-indigo-100/80 text-indigo-700 border-indigo-200/80",
    bulletTone: "bg-indigo-500",
    buttonTone: "from-indigo-600 to-cyan-600",
  },
  "tri-state-auto-support": {
    cardGradient: "from-teal-100 via-teal-50 to-sky-100",
    pageGradient: "from-teal-100/80 via-white to-sky-100/75",
    badgeTone: "bg-teal-100/80 text-teal-700 border-teal-200/80",
    bulletTone: "bg-teal-500",
    buttonTone: "from-teal-600 to-sky-600",
  },
  "voxsync-ai": {
    cardGradient: "from-purple-100 via-purple-50 to-fuchsia-100",
    pageGradient: "from-purple-100/80 via-white to-fuchsia-100/75",
    badgeTone: "bg-purple-100/80 text-purple-700 border-purple-200/80",
    bulletTone: "bg-purple-500",
    buttonTone: "from-purple-600 to-fuchsia-600",
  },
  "my-modern-law": {
    cardGradient: "from-zinc-200 via-zinc-100 to-stone-200",
    pageGradient: "from-zinc-200/80 via-white to-stone-200/75",
    badgeTone: "bg-zinc-200/80 text-zinc-700 border-zinc-300/80",
    bulletTone: "bg-zinc-600",
    buttonTone: "from-zinc-700 to-stone-700",
  },
  "ipromo": {
    cardGradient: "from-green-100 via-green-50 to-lime-100",
    pageGradient: "from-green-100/80 via-white to-lime-100/75",
    badgeTone: "bg-green-100/80 text-green-700 border-green-200/80",
    bulletTone: "bg-green-500",
    buttonTone: "from-green-600 to-lime-600",
  },
  "mamas-compass": {
    cardGradient: "from-amber-100 via-amber-50 to-orange-100",
    pageGradient: "from-amber-100/80 via-white to-orange-100/75",
    badgeTone: "bg-amber-100/80 text-amber-700 border-amber-200/80",
    bulletTone: "bg-amber-500",
    buttonTone: "from-amber-600 to-orange-600",
  },
  "drop-pr": {
    cardGradient: "from-orange-100 via-orange-50 to-red-100",
    pageGradient: "from-orange-100/80 via-white to-red-100/75",
    badgeTone: "bg-orange-100/80 text-orange-700 border-orange-200/80",
    bulletTone: "bg-orange-500",
    buttonTone: "from-orange-600 to-red-600",
  },
  "debate-partners": {
    cardGradient: "from-blue-100 via-indigo-50 to-violet-100",
    pageGradient: "from-blue-100/80 via-white to-violet-100/75",
    badgeTone: "bg-blue-100/80 text-blue-700 border-blue-200/80",
    bulletTone: "bg-blue-500",
    buttonTone: "from-blue-600 to-violet-600",
  },
  "gengyveusa": {
    cardGradient: "from-rose-100 via-pink-50 to-fuchsia-100",
    pageGradient: "from-rose-100/80 via-white to-fuchsia-100/75",
    badgeTone: "bg-rose-100/80 text-rose-700 border-rose-200/80",
    bulletTone: "bg-rose-500",
    buttonTone: "from-rose-600 to-fuchsia-600",
  },
};
