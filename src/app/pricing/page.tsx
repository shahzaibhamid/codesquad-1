import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const DISCOVERY_CALL_LINK = "https://calendly.com/code_squad/30min";

const tiers = [
  {
    name: "AI Readiness Audit",
    priceLabel: "$600",
    cadence: "",
    description: "A focused session covering your full operations — including a live discussion, workflow analysis, automation auditing, and complete documentation with a clear action plan.",
    features: [
      "Full review of your current workflows",
      "Live discussion and analysis session",
      "Identification of highest-ROI automation opportunities",
      "Complete documentation and action plan",
      "Recommended next steps for implementation",
    ],
    bgClass: "agent-card-teal",
    highlight: false,
    cta: "Book a Free Discovery Call First",
    ctaHref: DISCOVERY_CALL_LINK,
    ctaNote: "We scope the audit together on the discovery call before you commit.",
    ctaGhost: true,
  },
  {
    name: "Workflow Implementation",
    priceLabel: "$500",
    cadence: "per workflow / month",
    description: "A single AI workflow or agent built, deployed, and maintained — covering development, deployment, and ongoing maintenance. Platform and API costs are not included.",
    features: [
      "Single workflow or agent",
      "Development, deployment & maintenance",
      "Error handling and monitoring included",
      "Platform & API costs not included",
    ],
    bgClass: "agent-card-blue",
    highlight: false,
    cta: "Get Started",
    ctaHref: DISCOVERY_CALL_LINK,
    ctaNote: null,
    ctaGhost: false,
  },
  {
    name: "Custom",
    priceLabel: "Custom quote",
    cadence: "tailored scope",
    description: "For complex, cross-department automations that require multiple agents, deep integrations, compliance requirements, or team-wide deployment.",
    features: [
      "Multi-agent and cross-team automations",
      "Complex department-wide systems",
      "Custom integrations and compliance",
      "Dedicated scoping and delivery",
    ],
    bgClass: "agent-card-coral",
    highlight: false,
    cta: "Book a Free Discovery Call",
    ctaHref: DISCOVERY_CALL_LINK,
    ctaNote: null,
    ctaGhost: false,
  },
];

const faqs = [
  {
    question: "What is an agent?",
    answer:
      "An agent is an AI-powered system that can contain multiple automations working together. It can receive inputs, make decisions, call external tools, and take actions — all without manual intervention. Think of it as a digital team member that runs a defined set of tasks automatically.",
  },
  {
    question: "How many workflows should I start with?",
    answer:
      "Start with 2–3 workflows. This gives you enough to see meaningful time savings and ROI without overcomplicating the rollout. Most clients start with a free discovery call, then move to an audit to confirm priorities, and begin implementation from there.",
  },
  {
    question: "How does the audit work and what does it cost?",
    answer:
      "The audit is a $600 session. It includes a live discussion of your operations, a full workflow analysis, automation auditing, and complete documentation with a clear action plan. Before booking, we recommend a free 20-minute discovery call so we can confirm it's the right fit and walk you through exactly what to expect.",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <main className="pt-0 pb-16">

        {/* Hero */}
        <section className="hero-gradient pt-28 pb-12 md:pt-32 md:pb-14 overflow-hidden relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
                Pricing
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] text-foreground mb-3">
                Flexible Pricing — Pay Per <span className="text-primary">Workflow</span>
              </h1>
              <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
                Start with a free discovery call. We&apos;ll map your operations and confirm whether an audit is the right next step. The audit is <span className="font-semibold text-foreground">$600</span> and covers discussion, analysis, workflow auditing, and full documentation. Workflow implementation is <span className="font-semibold text-foreground">$500/workflow/month</span>.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Pricing Tiers */}
          <section className="grid gap-6 md:grid-cols-3 my-12">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`${tier.bgClass} rounded-2xl border border-border/40 px-6 py-7 shadow-sm backdrop-blur-sm flex flex-col`}
              >
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                  {tier.name}
                </p>
                <div className="text-2xl font-bold text-foreground">{tier.priceLabel}</div>
                {tier.cadence && <p className="text-xs text-muted-foreground mb-3">{tier.cadence}</p>}
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{tier.description}</p>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6 flex-1">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={tier.ctaHref}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center px-4 py-2 rounded-full text-sm font-semibold transition-all bg-background/80 border border-border/60 text-foreground hover:border-primary/50"
                >
                  {tier.cta}
                </a>
                {tier.ctaNote && (
                  <p className="mt-2 text-center text-[11px] text-muted-foreground leading-snug">
                    {tier.ctaNote}
                  </p>
                )}
              </div>
            ))}
          </section>

          {/* How it works */}
          <section className="agent-card-green rounded-2xl border border-border/40 shadow-sm px-6 sm:px-8 py-8 backdrop-blur-sm mb-12">
            <div className="grid gap-6 md:grid-cols-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Step 0</p>
                <h3 className="text-base font-semibold text-foreground mb-2">Free Discovery Call</h3>
                <p className="text-sm text-muted-foreground">
                  A free 20-minute call to understand your operations and confirm the audit is the right fit for you.
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Step 1</p>
                <h3 className="text-base font-semibold text-foreground mb-2">Audit your workflows</h3>
                <p className="text-sm text-muted-foreground">
                  We map your current processes and identify the highest-ROI automation opportunities for your business.
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Step 2</p>
                <h3 className="text-base font-semibold text-foreground mb-2">Build and deploy</h3>
                <p className="text-sm text-muted-foreground">
                  We design, implement, and integrate your workflows — with guardrails, error handling, and monitoring built in.
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Step 3</p>
                <h3 className="text-base font-semibold text-foreground mb-2">Optimise continuously</h3>
                <p className="text-sm text-muted-foreground">
                  We monitor performance, tune the system, and improve outcomes as your business grows.
                </p>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="agent-card-blue rounded-2xl border border-border/40 shadow-sm px-6 sm:px-8 py-8 backdrop-blur-sm mb-12">
            <h2 className="text-lg font-semibold text-foreground mb-4">FAQs</h2>
            <div className="space-y-3">
              {faqs.map((item) => (
                <details
                  key={item.question}
                  className="group rounded-xl border border-border/40 bg-background/60 px-4 py-3"
                >
                  <summary className="cursor-pointer list-none text-sm font-semibold text-foreground flex items-center justify-between">
                    <span>{item.question}</span>
                    <span className="text-muted-foreground transition-transform duration-200 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* Bottom CTA */}
          <section className="text-center mb-4">
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              Ready to find out what AI can do for your business?
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Start with a free discovery call — no commitment, just clarity.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://codesquad-form.vercel.app/"
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-full text-sm font-semibold border border-border/60 bg-background/80 text-foreground hover:border-primary/50 transition-all"
              >
                Get the Free Checklist
              </a>
              <a
                href={DISCOVERY_CALL_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-full text-sm font-semibold bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/30 transition-all"
              >
                Book a Free Discovery Call →
              </a>
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </div>
  );
}
