"use client";

import { motion } from "framer-motion";

const painPoints = [
  {
    icon: "😩",
    title: "Your team is burned out",
    body: "Talented people spend their days copy-pasting data and answering the same questions. Morale suffers. The best people leave.",
  },
  {
    icon: "💸",
    title: "Revenue is leaking out",
    body: "Slow follow-ups mean lost deals. Delayed support means churned customers. Every hour of manual work is an hour not spent growing.",
  },
  {
    icon: "😰",
    title: "You're falling behind",
    body: "Your competitors are already automating. While you're managing spreadsheets, they're scaling. The gap widens every single day.",
  },
  {
    icon: "🌀",
    title: "AI feels overwhelming",
    body: "You've read the articles. You've watched the demos. But where do you actually start — without wasting months and thousands of dollars on the wrong thing?",
  },
];

const AgitateSection = () => {
  return (
    <section className="py-20 bg-foreground text-background overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-3 flex items-center gap-2.5"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-7 h-7 rounded-full border border-background/20 flex items-center justify-center text-xs font-semibold text-background/40">2</div>
          <span className="text-xs font-semibold uppercase tracking-widest text-background/40">Why It Hurts</span>
        </motion.div>

        <motion.h2
          className="text-3xl sm:text-4xl md:text-[2.6rem] font-bold tracking-tight leading-[1.15] text-background mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: 0.05, duration: 0.6 }}
        >
          This isn&apos;t just inefficiency.{" "}
          <span className="text-primary italic font-semibold">It&apos;s costing you everything.</span>
        </motion.h2>

        <motion.p
          className="text-sm md:text-base text-background/55 max-w-2xl mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          The tasks piling up aren&apos;t just annoying — they&apos;re silently eroding your competitive edge, exhausting your team, and letting revenue slip through the cracks.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {painPoints.map((point, i) => (
            <motion.div
              key={point.title}
              className="rounded-2xl border border-background/10 bg-background/[0.04] p-6 hover:bg-background/[0.07] transition-colors duration-300"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: 0.15 + i * 0.1, duration: 0.55 }}
            >
              <div className="text-2xl mb-3">{point.icon}</div>
              <h3 className="text-sm font-semibold text-background mb-2 leading-snug">{point.title}</h3>
              <p className="text-xs text-background/50 leading-relaxed">{point.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AgitateSection;
