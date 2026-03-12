"use client";

import { motion } from "framer-motion";

const negatives = [
  "Your team keeps drowning in manual, repetitive work",
  "Slow follow-ups cost you deals you never knew you lost",
  "Competitors who automate first grow faster and scale better",
  "You keep planning to try AI without ever implementing it",
  "Talented staff burn out and leave — taking knowledge with them",
  "Every week of inaction is compounding missed opportunity",
];

const positives = [
  "Your team is freed to focus on high-value, meaningful work",
  "Leads followed up within minutes, not days — deals close faster",
  "80%+ of support tickets resolved without a human touching them",
  "Scale operations without scaling headcount",
  "Your business runs 24/7, even when your team is offline",
  "You stop reacting and start growing — with clarity and confidence",
];

const StakesSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-50/60 via-background to-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-3 flex items-center gap-2.5"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-7 h-7 rounded-full border border-border/50 flex items-center justify-center text-xs font-semibold text-muted-foreground">5</div>
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">The Stakes</span>
        </motion.div>

        <motion.h2
          className="text-3xl sm:text-4xl md:text-[2.6rem] font-bold tracking-tight leading-[1.15] text-foreground mb-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: 0.05, duration: 0.6 }}
        >
          Two paths forward.{" "}
          <span className="text-primary italic">Only one leads where you want to go.</span>
        </motion.h2>

        <motion.p
          className="text-sm md:text-base text-muted-foreground max-w-2xl mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          The decision you make about AI automation today will define where your business stands in two years.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Without */}
          <motion.div
            className="rounded-2xl border border-red-200/80 bg-red-50/60 p-7 flex flex-col"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            <h3 className="text-base font-bold text-red-700 mb-5">❌ Without CodeSquad</h3>
            <ul className="space-y-3">
              {negatives.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground leading-snug border-b border-red-100/80 pb-2.5 last:border-0 last:pb-0">
                  <span className="mt-0.5 shrink-0 text-red-400 text-xs font-bold">✕</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* With */}
          <motion.div
            className="rounded-2xl border border-blue-200/80 bg-blue-50/60 p-7 flex flex-col"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h3 className="text-base font-bold text-blue-700 mb-5">✅ With CodeSquad</h3>
            <ul className="space-y-3">
              {positives.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground leading-snug border-b border-blue-100/80 pb-2.5 last:border-0 last:pb-0">
                  <span className="mt-0.5 shrink-0 text-green-500 text-xs font-bold">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StakesSection;
