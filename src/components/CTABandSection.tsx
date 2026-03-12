"use client";

import { motion } from "framer-motion";

const CTABandSection = () => {
  return (
    <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/[0.04] pointer-events-none" />
      <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-white/[0.03] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          className="mb-3 flex items-center justify-center gap-2.5"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-xs font-semibold text-white/40">6</div>
          <span className="text-xs font-semibold uppercase tracking-widest text-white/40">Take Action</span>
        </motion.div>

        <motion.h2
          className="text-3xl sm:text-4xl md:text-[2.4rem] font-bold tracking-tight leading-[1.2] text-primary-foreground mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: 0.08, duration: 0.6 }}
        >
          If you are struggling with{" "}
          <span className="text-white/65 italic">manual operations and missed growth</span>,
          working with CodeSquad is the right decision.
        </motion.h2>

        <motion.p
          className="text-sm md:text-base text-white/70 max-w-xl mx-auto mb-8 leading-relaxed"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: 0.15, duration: 0.6 }}
        >
          Book a free AI Readiness Audit. In one focused session, we&apos;ll map your operations, show you exactly where AI can help, and give you a clear action plan — tailored to your business.
        </motion.p>

        <motion.a
          href="https://calendly.com/code_squad/30min"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold bg-white text-primary hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25, duration: 0.5 }}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
          Book a Free Discovery Call →
        </motion.a>
      </div>
    </section>
  );
};

export default CTABandSection;
