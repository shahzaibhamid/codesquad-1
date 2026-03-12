"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "1",
    title: "We map your operations",
    body: "In a focused audit session, we identify exactly where your team loses the most time and where AI can generate the highest return — immediately.",
  },
  {
    num: "2",
    title: "We design your AI agents",
    body: "Our team builds custom AI workflows for sales, marketing, finance, HR, and customer support — trained on your data, your tone, your rules.",
  },
  {
    num: "3",
    title: "We deploy inside your stack",
    body: "Your agents connect to the apps you already use — Slack, Salesforce, HubSpot, Gmail, WhatsApp — and start working on day one.",
  },
  {
    num: "4",
    title: "You run. We maintain.",
    body: "We monitor, update, and improve your agents over time. You focus on growing your business. Your AI team handles the rest.",
  },
];

const agentRows = [
  { emoji: "📈", name: "Sales Automation Agent", desc: "Qualifies leads, sends follow-ups, books calls" },
  { emoji: "📣", name: "Marketing Engine Agent", desc: "Repurposes content, schedules campaigns" },
  { emoji: "💰", name: "Finance Automation Agent", desc: "Invoices, reconciliation, dashboards" },
  { emoji: "👥", name: "HR & Hiring Agent", desc: "Screens candidates, schedules interviews" },
  { emoji: "🎧", name: "Customer Support Agent", desc: "Handles 80%+ of tickets automatically" },
];

const SolutionSection = () => {
  return (
    <section id="solution" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-3 flex items-center gap-2.5"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-7 h-7 rounded-full border border-border/50 flex items-center justify-center text-xs font-semibold text-muted-foreground">4</div>
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">The Solution</span>
        </motion.div>

        <motion.h2
          className="text-3xl sm:text-4xl md:text-[2.6rem] font-bold tracking-tight leading-[1.15] text-foreground mb-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: 0.05, duration: 0.6 }}
        >
          CodeSquad builds your{" "}
          <span className="text-primary italic">AI team</span>{" "}
          from the ground up.
        </motion.h2>

        <motion.p
          className="text-sm md:text-base text-muted-foreground max-w-2xl mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          We&apos;re not a software platform you have to figure out yourself. We&apos;re a team of AI architects who map your workflows, design intelligent agents, and deploy them inside the tools you already use — with zero disruption to your business.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Steps */}
          <div className="space-y-7">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                className="flex gap-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.55 }}
              >
                <div className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 shadow-md shadow-primary/20">
                  {step.num}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground mb-1 leading-snug">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.body}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Agent panel */}
          <motion.div
            className="rounded-2xl bg-foreground p-6 shadow-xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: 0.2, duration: 0.65 }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-background/50 mb-5">
              Your AI team — after CodeSquad
            </p>
            <div className="space-y-2">
              {agentRows.map((agent, i) => (
                <motion.div
                  key={agent.name}
                  className="flex items-center gap-3 bg-background/[0.05] border border-background/[0.06] rounded-xl px-3 py-3 hover:bg-background/[0.09] transition-colors duration-200"
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
                >
                  <span className="text-lg">{agent.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-background leading-snug">{agent.name}</p>
                    <p className="text-xs text-background/45 leading-snug truncate">{agent.desc}</p>
                  </div>
                  <span className="shrink-0 flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-green-500/15 text-green-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    Live
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
