import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const tiers = [
  {
    name: "Starter Workflow",
    priceLabel: "Starting from $300",
    cadence: "per month / workflow",
    label: "Best for 1–2 workflows",
    bgClass: "agent-card-teal",
    highlight: false,
    features: [
      "Single workflow automation",
      "No Any Platform Fee",
      "No API Costing",
      "No Maintenance Headache",
      "CRM Integrated",
      "Monitoring and error handling included",
    ],
  },
  {
    name: "Growth Workflows",
    priceLabel: "Based on scope",
    cadence: "multiple workflows",
    label: "Most popular for teams",
    bgClass: "agent-card-blue",
    highlight: true,
    features: [
      "Multi-step workflows",
      "Multiple workflow automation",
      "No Any Platform Fee",
      "No API Costing",
      "No Maintenance Headache",
      "CRM integrated",
      "Monitoring and error handling included",
    ],
  },
  {
    name: "Enterprise Systems",
    priceLabel: "Custom quote",
    cadence: "tailored scope",
    label: "Complex departments",
    bgClass: "agent-card-coral",
    highlight: false,
    features: [
      "Cross-team automation suites",
      "Security and compliance requirements",
      "Dedicated success partner",
      "Custom SLAs and reporting",
    ],
  },
];

const includedItems = [
  "Workflow design tailored to your process",
  "AI steps where they add value (drafting, classification, routing, summarization)",
  "Integration setup across your tools (CRM, email, Slack, Sheets, Stripe, etc.)",
  "Approvals and guardrails (human-in-the-loop where needed)",
  "Error handling, retries, and activity logging",
  "Ongoing improvements and optimization",
];

const pricingDrivers = [
  "Complexity of logic and branching",
  "Number of integrations and data sources",
  "Data volume and processing frequency",
  "Approval steps and security requirements",
];

const faqs = [
  {
    question: "What does “starting from $300” mean?",
    answer:
      "We don’t publish fixed prices. $300 per month per workflow is our starting point. Your final quote depends on complexity, integrations, safeguards, and customization—we’ll give you a clear price after we understand your needs.",
  },
  {
    question: "What counts as a workflow?",
    answer:
      "A workflow is a complete automated process (trigger to logic to actions to integrations), such as lead routing, support triage, or finance reporting.",
  },
  {
    question: "Can I start with one workflow?",
    answer:
      "Yes. Most teams start with 1–3 workflows, validate results, then expand.",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <main className="pt-0 pb-16">
        <section className="hero-gradient pt-28 pb-12 md:pt-32 md:pb-14 overflow-hidden relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
                Pricing
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] text-foreground mb-3">
                Flexible Pricing Pay Per <span className="text-primary">Workflow</span>
              </h1>
              <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
                Our pricing adapts to your workflow complexity, integrations, data volume, and approval
                requirements. We don’t list fixed tiers—we quote based on your needs. Start small, scale with confidence.
              </p>
              <p className="text-base font-semibold text-foreground mt-4">
                Starting from <span className="text-primary">$300</span> per month per workflow
              </p>
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href="https://calendly.com/code_squad/30min"
                  target="_blank"
                  rel="noreferrer"
                  className="group relative w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-primary via-primary to-primary/80 text-primary-foreground text-sm font-semibold rounded-full shadow-lg hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 overflow-hidden text-center"
                >
                  <span className="relative z-10">Book My Audit</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary to-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </a>
                <a
                  href="https://calendly.com/code_squad/30min"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto px-6 py-2.5 rounded-full text-sm font-semibold bg-background/80 border border-border/60 text-foreground hover:border-primary/50 transition-all text-center"
                >
                  Book a call
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <section className="grid gap-6 md:grid-cols-3 my-12">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`${tier.bgClass} rounded-2xl border px-6 py-7 shadow-sm backdrop-blur-sm ${
                  tier.highlight
                    ? "border-primary/50 ring-2 ring-primary/20"
                    : "border-border/40"
                }`}
              >
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                  {tier.name}
                </p>
                <div className="text-2xl font-bold text-foreground">{tier.priceLabel}</div>
                <p className="text-xs text-muted-foreground mb-2">{tier.cadence}</p>
                <p className="text-sm text-foreground font-medium mb-4">{tier.label}</p>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="https://calendly.com/code_squad/30min"
                  target="_blank"
                  rel="noreferrer"
                  className={`w-full inline-flex items-center justify-center px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    tier.highlight
                      ? "bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/30"
                      : "bg-background/80 border border-border/60 text-foreground hover:border-primary/50"
                  }`}
                >
                  Create your customized agent
                </a>
              </div>
            ))}
          </section>

          <section className="grid gap-6 md:grid-cols-2 mb-12">
            <div className="agent-card-teal rounded-2xl border border-border/40 shadow-sm px-6 py-6 backdrop-blur-sm">
              <h2 className="text-lg font-semibold text-foreground mb-3">
                What’s included in every workflow
              </h2>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {includedItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="agent-card-coral rounded-2xl border border-border/40 shadow-sm px-6 py-6 backdrop-blur-sm">
              <h2 className="text-lg font-semibold text-foreground mb-3">
                What drives pricing
              </h2>
              <p className="text-sm text-muted-foreground mb-3">
                We price per workflow, but adjust based on the effort and safeguards required.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {pricingDrivers.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="agent-card-green rounded-2xl border border-border/40 shadow-sm px-6 sm:px-8 py-8 backdrop-blur-sm mb-12">
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Step 1</p>
                <h3 className="text-base font-semibold text-foreground mb-2">Audit your workflows</h3>
                <p className="text-sm text-muted-foreground">
                  We map your current process and identify the highest ROI automation opportunities.
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Step 2</p>
                <h3 className="text-base font-semibold text-foreground mb-2">Build and deploy</h3>
                <p className="text-sm text-muted-foreground">
                  We design, implement, and integrate workflows with guardrails and approvals.
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Step 3</p>
                <h3 className="text-base font-semibold text-foreground mb-2">Optimize continuously</h3>
                <p className="text-sm text-muted-foreground">
                  We monitor performance, tune prompts, and improve outcomes over time.
                </p>
              </div>
            </div>
          </section>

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
                    <span className="text-muted-foreground transition-transform duration-200 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>

          <section className="text-center">
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              Ready to build your AI team?
            </h2>
            <p className="text-sm text-muted-foreground mb-5">
              Start with one workflow, prove ROI, then scale across your team.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="https://calendly.com/code_squad/30min"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-6 py-2.5 rounded-full text-sm font-semibold bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/30 transition-all text-center"
              >
                Book My Audit
              </a>
              <a
                href="https://calendly.com/code_squad/30min"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-6 py-2.5 rounded-full text-sm font-semibold bg-white border border-border/60 text-foreground hover:border-primary/50 transition-all text-center"
              >
                Book a call
              </a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
