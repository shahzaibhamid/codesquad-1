"use client";

import { motion } from "framer-motion";
import { TrendingUp, Megaphone, Headphones, DollarSign, Users, Mail, Linkedin, Slack, Twitter, BarChart3, Calendar, FileText, CreditCard, Sheet } from "lucide-react";
import Image from "next/image";
import avatarAnnika from "@/assets/avatar-annika.png";
import avatarJacob from "@/assets/avatar-jacob.png";

const emilyAgents = [
  {
    name: "Sales Automation",
    description: "Automates lead qualification and follow-ups.",
    workflows: "4 workflows",
    toolIcons: [
      { icon: BarChart3, label: "CRM", color: "text-blue-500" },
      { icon: Mail, label: "Email", color: "text-red-500" },
      { icon: Linkedin, label: "LinkedIn", color: "text-blue-600" },
      { icon: Slack, label: "Slack", color: "text-purple-500" }
    ],
    icon: TrendingUp,
    iconColor: "text-purple-600",
    bgClass: "agent-card-green",
  },
  {
    name: "Marketing Engine",
    description: "Repurposes content and automates distribution.",
    workflows: "3 workflows",
    toolIcons: [
      { icon: Linkedin, label: "LinkedIn", color: "text-blue-600" },
      { icon: Twitter, label: "X", color: "text-sky-500" },
      { icon: Mail, label: "Email", color: "text-red-500" },
      { icon: BarChart3, label: "Analytics", color: "text-green-500" }
    ],
    icon: Megaphone,
    iconColor: "text-green-600",
    bgClass: "agent-card-teal",
  },
  {
    name: "Customer Support",
    description: "Handles queries and drafts smart replies.",
    workflows: "5 workflows",
    toolIcons: [
      { icon: Mail, label: "Email", color: "text-red-500" },
      { icon: Headphones, label: "Helpdesk", color: "text-orange-500" },
      { icon: Slack, label: "Slack", color: "text-purple-500" },
      { icon: FileText, label: "Knowledge Base", color: "text-indigo-500" }
    ],
    icon: Headphones,
    iconColor: "text-yellow-600",
    bgClass: "agent-card-amber",
  },
];

const shahAgents = [
  {
    name: "Finance Automation",
    description: "Tracks payments and builds dashboards.",
    workflows: "3 workflows",
    toolIcons: [
      { icon: CreditCard, label: "Stripe", color: "text-indigo-600" },
      { icon: DollarSign, label: "QuickBooks", color: "text-green-600" },
      { icon: Sheet, label: "Sheets", color: "text-emerald-500" },
      { icon: Mail, label: "Email", color: "text-red-500" }
    ],
    icon: DollarSign,
    iconColor: "text-blue-600",
    bgClass: "agent-card-blue",
  },
  {
    name: "HR & Hiring",
    description: "Screens resumes and schedules interviews.",
    workflows: "4 workflows",
    toolIcons: [
      { icon: FileText, label: "Forms", color: "text-violet-500" },
      { icon: Calendar, label: "Calendar", color: "text-blue-500" },
      { icon: Mail, label: "Email", color: "text-red-500" },
      { icon: Slack, label: "Slack", color: "text-purple-500" }
    ],
    icon: Users,
    iconColor: "text-orange-600",
    bgClass: "agent-card-coral",
  },
];

const AgentCard = ({ card, delay, rotateY = 2 }: { card: typeof emilyAgents[0]; delay: number; rotateY?: number }) => {
  const IconComponent = card.icon;
  return (
    <motion.div
      className={`${card.bgClass} rounded-3xl p-6 cursor-pointer group relative overflow-hidden w-[160px] flex flex-col shadow-lg hover:shadow-2xl border border-border/50`}
      initial={{ opacity: 0, y: 30, rotateX: 10 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.05, rotateY, transition: { duration: 0.3, ease: "easeOut" } }}
    >
      <motion.div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" initial={false} />
      <motion.div className="relative w-full flex items-center justify-center mb-5" whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0], transition: { duration: 0.5 } }}>
        <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>
          <IconComponent className={`w-10 h-10 ${card.iconColor} drop-shadow-lg`} strokeWidth={2.5} />
        </motion.div>
      </motion.div>
      <div className="space-y-2 flex-1 relative z-10">
        <h3 className="font-bold text-sm text-foreground leading-tight group-hover:text-primary transition-colors duration-200">{card.name}</h3>
        <p className="text-[10px] text-muted-foreground leading-relaxed line-clamp-2">{card.description}</p>
        <div className="pt-2 space-y-1.5 border-t border-border/30">
          <p className="text-[10px] font-medium text-muted-foreground flex items-center gap-1.5">
            <motion.span className="text-[8px] text-primary" animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 2, repeat: Infinity }}>●</motion.span>
            <span>{card.workflows}</span>
          </p>
          <div className="flex gap-1.5 flex-wrap items-center">
            {card.toolIcons.slice(0, 4).map((tool, idx) => {
              const ToolIcon = tool.icon;
              return (
                <motion.div key={idx} className="group/icon relative" whileHover={{ scale: 1.15, y: -2 }} transition={{ duration: 0.2 }}>
                  <ToolIcon className={`w-3.5 h-3.5 ${tool.color} transition-all`} strokeWidth={2} />
                  <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[8px] bg-background/90 px-1 py-0.5 rounded opacity-0 group-hover/icon:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">{tool.label}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const HeroSection = () => {
  return (
    <section className="hero-gradient pt-28 pb-12 md:pt-32 md:pb-16 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* Left — Problem copy */}
          <motion.div
            className="flex-1 max-w-xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-orange-600 border border-orange-300/50 bg-orange-50 px-3 py-1 rounded-full mb-5"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              The Problem
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-[3.25rem] font-bold tracking-tight leading-[1.08] text-foreground mb-5">
              Your business is{" "}
              <span className="text-primary italic font-semibold">drowning in work</span>
              {" "}that AI should be doing.
            </h1>

            <motion.p
              className="text-sm md:text-base text-muted-foreground max-w-lg leading-relaxed mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              Every day, your best people waste hours on repetitive tasks — data entry, lead follow-ups, scheduling, support tickets — while the real work piles up. You know AI can help. You just don&apos;t know where to start.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <a
                href="https://calendly.com/code_squad/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                Book a Free Discovery Call →
              </a>
              <a
                href="https://codesquad-form.vercel.app/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border border-border/60 bg-background/80 text-foreground hover:border-primary/50 hover:-translate-y-0.5 transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                Get the Free Checklist
              </a>
            </motion.div>

            {/* Trust line */}
            <motion.p
              className="mt-3 text-xs text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              Free to start. No commitment. Audit is $600 and includes full documentation.
            </motion.p>
          </motion.div>

          {/* Right — Agent cards visual */}
          <motion.div
            className="flex-1 hidden md:flex flex-col items-center gap-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Emily's agents */}
            <div className="flex flex-col items-center w-full">
              <motion.div
                className="flex items-center gap-2 mb-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.55, duration: 0.5 }}
              >
                <Image src={avatarAnnika} alt="Emily" width={32} height={32} className="w-8 h-8 rounded-full object-cover ring-2 ring-primary/20" />
                <span className="text-sm font-semibold text-foreground">Emily&apos;s agents</span>
              </motion.div>
              <div className="flex flex-wrap justify-center gap-3">
                {emilyAgents.slice(0, 2).map((card, i) => (
                  <AgentCard key={card.name} card={card} delay={0.65 + i * 0.12} rotateY={2} />
                ))}
              </div>
            </div>

            {/* Shah's agents */}
            <div className="flex flex-col items-center w-full">
              <motion.div
                className="flex items-center gap-2 mb-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                <Image src={avatarJacob} alt="Shah" width={32} height={32} className="w-8 h-8 rounded-full object-cover ring-2 ring-primary/20" />
                <span className="text-sm font-semibold text-foreground">Shah&apos;s agents</span>
              </motion.div>
              <div className="flex flex-wrap justify-center gap-3">
                {shahAgents.concat([emilyAgents[2]]).map((card, i) => (
                  <AgentCard key={card.name} card={card} delay={0.7 + i * 0.12} rotateY={-2} />
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
