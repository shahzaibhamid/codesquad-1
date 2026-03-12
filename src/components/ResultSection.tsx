"use client";

import { motion } from "framer-motion";

const outcomes = [
  {
    icon: "⚡",
    title: "Faster than you thought possible",
    desc: "Most clients have their first AI agents live within 2–4 weeks. Not months, not years.",
  },
  {
    icon: "📊",
    title: "Measurable, real results",
    desc: "100% of cases processed without manual intervention. Lead response time cut from days to minutes. 85% customer satisfaction.",
  },
  {
    icon: "🧠",
    title: "You stay in control",
    desc: "You decide what gets automated. You see everything. Your agents work for you — not the other way around.",
  },
  {
    icon: "🚀",
    title: "Ready to scale without limits",
    desc: "10x your volume without 10x your headcount. Your AI team grows with your business, not against it.",
  },
];

const ResultSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left — outcomes */}
          <div>
            <motion.div
              className="mb-3 flex items-center gap-2.5"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-7 h-7 rounded-full border border-border/50 flex items-center justify-center text-xs font-semibold text-muted-foreground">7</div>
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Your Transformation</span>
            </motion.div>

            <motion.h2
              className="text-3xl sm:text-4xl md:text-[2.6rem] font-bold tracking-tight leading-[1.15] text-foreground mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: 0.05, duration: 0.6 }}
            >
              Imagine running a business where{" "}
              <span className="text-primary italic">the grind is handled.</span>
            </motion.h2>

            <motion.p
              className="text-sm md:text-base text-muted-foreground mb-8 leading-relaxed max-w-lg"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              You wake up to reports that wrote themselves. Leads that were nurtured overnight. Support tickets resolved while you slept. Your team arrives energised — focused on strategy, creativity, and the work that actually moves the needle.
            </motion.p>

            <div className="space-y-0 divide-y divide-border/40">
              {outcomes.map((item, i) => (
                <motion.div
                  key={item.title}
                  className="flex items-start gap-4 py-4"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ delay: 0.15 + i * 0.09, duration: 0.5 }}
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-lg shrink-0">{item.icon}</div>
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-0.5">{item.title}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — testimonial */}
          <motion.div
            className="lg:sticky lg:top-28"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: 0.2, duration: 0.65 }}
          >
            <div className="rounded-2xl bg-foreground p-8 text-background shadow-xl">
              <div className="text-yellow-400 text-sm tracking-widest mb-5">★★★★★</div>
              <blockquote className="text-base md:text-lg font-light leading-[1.75] text-background/90 mb-6 italic">
                &ldquo;Shahrab and CodeSquad were diligent, prompt, and reliable. The project involved UI/UX, prompt engineering, and ML to give incrementally better results. They&apos;re genuinely the best at what they do.&rdquo;
              </blockquote>
              <div>
                <p className="text-sm font-semibold text-background/80">Faraz</p>
                <p className="text-xs text-background/40">3× Founder, via Upwork</p>
              </div>
            </div>

            {/* Secondary CTA */}
            <div className="mt-5 text-center">
              <a
                href="https://calendly.com/code_squad/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-200"
              >
                Start your transformation →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ResultSection;
