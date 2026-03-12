"use client";

import { motion } from "framer-motion";

const ThesisSection = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-slate-50/60 via-background to-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-8 flex items-center gap-2.5"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-7 h-7 rounded-full border border-border/50 flex items-center justify-center text-xs font-semibold text-muted-foreground">3</div>
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">What You Actually Need</span>
        </motion.div>

        <motion.div
          className="agent-card-blue rounded-2xl border border-primary/15 p-8 md:p-12 relative shadow-sm"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: 0.1, duration: 0.65 }}
        >
          {/* Top accent bar */}
          <div className="absolute top-0 left-10 right-10 h-0.5 rounded-b-full bg-primary/50" />

          <blockquote className="text-xl md:text-2xl lg:text-[1.65rem] font-medium text-foreground leading-[1.55] tracking-tight">
            &ldquo;You don&apos;t need to understand AI. You need{" "}
            <span className="text-primary font-bold">AI agents built specifically for your business</span>
            {" "}— ones that handle your exact workflows, integrate with your existing tools, and free your team to do the work only humans can do.&rdquo;
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
};

export default ThesisSection;
