"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OffersSection from "@/components/OffersSection";
import {
  TrendingUp,
  BarChart3,
  Headphones,
  Settings,
  DollarSign,
  Megaphone,
  Users,
  RefreshCw,
  HeartPulse,
  CheckCircle2,
  Clock,
  FileText,
  Mic,
  ShoppingCart,
  Globe,
  BookOpen,
  Zap,
  Mail,
  Tag,
} from "lucide-react";

const categories = [
  "All", "Sales", "Marketing", "Support", "Healthcare",
  "Education", "Immigration", "E-Commerce", "Operations", "Finance", "AI & Voice",
];

const workflows = [
  // ── SALES ──
  {
    id: 1,
    category: "Sales",
    icon: TrendingUp,
    iconColor: "text-purple-600",
    bgClass: "agent-card-green",
    title: "Lead Qualification & CRM Enrichment Agent",
    description: "Automatically qualify inbound leads, score prospects, update your CRM, and trigger smart follow-up sequences without manual input.",
    includes: [
      "Lead scoring and qualification logic",
      "Automatic CRM enrichment",
      "Follow-up email sequences",
      "Demo request filtering and routing",
    ],
    setup: "2–3 weeks",
    saves: "10+ hrs/week",
  },
  {
    id: 2,
    category: "Sales",
    icon: TrendingUp,
    iconColor: "text-purple-600",
    bgClass: "agent-card-green",
    title: "Multi-Channel Lead Capture System",
    description: "Capture and unify leads from WhatsApp, Instagram, Facebook, and web into one CRM — with automated first-touch responses and loan/qualification verification.",
    includes: [
      "Multi-channel chatbot (WhatsApp, Instagram, Facebook, web)",
      "Automated first-touch response to every lead",
      "Qualification and verification workflows",
      "Centralized CRM dashboard",
    ],
    setup: "3–4 weeks",
    saves: "15+ hrs/week",
  },
  {
    id: 3,
    category: "Sales",
    icon: Mail,
    iconColor: "text-blue-600",
    bgClass: "agent-card-blue",
    title: "Proposal & Follow-up Automation Agent",
    description: "Automate proposal sending, open tracking, reminder sequences, and CRM status updates so nothing slips through the cracks.",
    includes: [
      "Proposal dispatch and scheduling",
      "Open and view tracking",
      "Automated reminder sequences",
      "CRM status sync on every action",
    ],
    setup: "2–3 weeks",
    saves: "5–10 hrs/week",
  },
  // ── MARKETING ──
  {
    id: 4,
    category: "Marketing",
    icon: Megaphone,
    iconColor: "text-pink-600",
    bgClass: "agent-card-teal",
    title: "AI Content Generation & Distribution Engine",
    description: "Fully automated content pipeline — from brief to published post — with built-in compliance checks and multi-platform distribution.",
    includes: [
      "AI content generation from brief",
      "Compliance check before publishing",
      "Simultaneous distribution to 4+ platforms",
      "SEO tracking and performance reporting",
    ],
    setup: "2–4 weeks",
    saves: "10–15 hrs/week",
  },
  {
    id: 5,
    category: "Marketing",
    icon: Megaphone,
    iconColor: "text-rose-600",
    bgClass: "agent-card-coral",
    title: "CRM Lead Enrichment & Outreach Automation",
    description: "Automatically enrich leads via ZoomInfo, trigger personalized outreach campaigns, and cut lead-to-contact time from 24 hours to under 2.",
    includes: [
      "Automatic lead enrichment via ZoomInfo",
      "Personalized email campaigns triggered by lead attributes",
      "2-hour enrichment sync cycle",
      "Salesforce as single source of truth",
    ],
    setup: "3–4 weeks",
    saves: "8–12 hrs/week",
  },
  {
    id: 6,
    category: "Marketing",
    icon: Tag,
    iconColor: "text-orange-600",
    bgClass: "agent-card-amber",
    title: "AI-Powered SEO & Ad Management Agent",
    description: "Manage and optimize paid campaigns across Google and Meta with AI-driven audience segmentation and automated SEO content pipelines.",
    includes: [
      "AI budget allocation and bid adjustments",
      "Audience segmentation and optimization",
      "SEO content pipeline for blogs and product copy",
      "Cost-per-acquisition tracking and reporting",
    ],
    setup: "3–5 weeks",
    saves: "8–14 hrs/week",
  },
  // ── SUPPORT ──
  {
    id: 7,
    category: "Support",
    icon: Headphones,
    iconColor: "text-yellow-600",
    bgClass: "agent-card-amber",
    title: "Omnichannel AI Customer Support System",
    description: "Unify WhatsApp, Instagram, Facebook, and web into one AI-powered support hub — resolving 80%+ of inquiries automatically.",
    includes: [
      "AI triage and category routing",
      "Automated replies for common inquiries",
      "Escalation to human agent when needed",
      "Unified dashboard across all channels",
    ],
    setup: "3–4 weeks",
    saves: "15–20 hrs/week",
  },
  {
    id: 8,
    category: "Support",
    icon: RefreshCw,
    iconColor: "text-indigo-600",
    bgClass: "agent-card-green",
    title: "Client Retention & Re-engagement Agent",
    description: "Track customer activity and automatically trigger re-engagement workflows before churn happens.",
    includes: [
      "Churn risk alerts",
      "Usage and activity tracking",
      "Automated follow-up sequences",
      "Client health dashboards",
    ],
    setup: "2–4 weeks",
    saves: "6–10 hrs/week",
  },
  // ── HEALTHCARE ──
  {
    id: 9,
    category: "Healthcare",
    icon: HeartPulse,
    iconColor: "text-rose-600",
    bgClass: "agent-card-coral",
    title: "Patient Intake & Appointment Automation",
    description: "Reduce admin workload by automating intake, scheduling, reminders, and routing — fully HIPAA-compliant.",
    includes: [
      "Intake forms to EMR/CRM/Sheets",
      "Appointment scheduling coordination",
      "Automated reminders and no-show reduction",
      "Internal routing to the right department",
    ],
    setup: "2–4 weeks",
    saves: "8–14 hrs/week",
  },
  {
    id: 10,
    category: "Healthcare",
    icon: HeartPulse,
    iconColor: "text-rose-600",
    bgClass: "agent-card-amber",
    title: "Remote Therapeutic Monitoring System",
    description: "Give therapists real-time visibility into patient exercise performance and automate monitoring, reporting, and follow-ups.",
    includes: [
      "HIPAA-compliant patient monitoring dashboard",
      "Exercise tracking and plan assignment",
      "Automated therapist notifications",
      "Weekly adherence reporting",
    ],
    setup: "3–5 weeks",
    saves: "10–16 hrs/week",
  },
  {
    id: 11,
    category: "Healthcare",
    icon: DollarSign,
    iconColor: "text-emerald-600",
    bgClass: "agent-card-green",
    title: "Healthcare Billing & Claims Follow-up Agent",
    description: "Track billing stages, follow up on pending claims, and keep revenue workflows moving without manual chasing.",
    includes: [
      "Billing status tracking dashboard",
      "Automated follow-ups for pending claims",
      "Denial and exception alerts (Slack/email)",
      "Weekly collections summary reporting",
    ],
    setup: "3–5 weeks",
    saves: "6–12 hrs/week",
  },
  // ── EDUCATION ──
  {
    id: 12,
    category: "Education",
    icon: BookOpen,
    iconColor: "text-violet-600",
    bgClass: "agent-card-blue",
    title: "AI Language Learning & Speech Recognition Platform",
    description: "Build an AI-driven learning platform with real-time speech recognition, adaptive learning paths, and personalized pronunciation feedback.",
    includes: [
      "Real-time speech recognition and scoring",
      "Adaptive difficulty adjustment per learner",
      "Gamification and engagement flows",
      "Progress tracking and reporting",
    ],
    setup: "4–6 weeks",
    saves: "Scalable to any learner volume",
  },
  {
    id: 13,
    category: "Education",
    icon: BookOpen,
    iconColor: "text-blue-600",
    bgClass: "agent-card-teal",
    title: "Debate Case & Evidence Generation Agent",
    description: "Automatically generate fully structured debate cases and evidence packets from 15,000+ sources in under 5 minutes.",
    includes: [
      "Evidence curation from 15,000+ publications",
      "Structured case generation across debate formats",
      "Resolution-matched evidence matching",
      "Customizable and downloadable outputs",
    ],
    setup: "3–5 weeks",
    saves: "Weeks of research → 5 minutes",
  },
  // ── IMMIGRATION ──
  {
    id: 14,
    category: "Immigration",
    icon: FileText,
    iconColor: "text-sky-600",
    bgClass: "agent-card-blue",
    title: "Immigration Document Processing & OCR Agent",
    description: "Eliminate manual document handling — process every submission via OCR, score completeness with AI, and maintain a full audit trail.",
    includes: [
      "OCR-based document extraction and processing",
      "AI completeness and quality scoring",
      "Admin dashboard for submission tracking",
      "Full compliance and audit trail",
    ],
    setup: "3–5 weeks",
    saves: "Days → Seconds per case",
  },
  // ── E-COMMERCE ──
  {
    id: 15,
    category: "E-Commerce",
    icon: ShoppingCart,
    iconColor: "text-amber-600",
    bgClass: "agent-card-amber",
    title: "Multi-Marketplace Product Aggregation Agent",
    description: "Aggregate product data from 5+ marketplaces, auto-generate descriptions, and deliver personalized recommendations with automated affiliate tracking.",
    includes: [
      "Product aggregation from 5+ marketplaces",
      "AI-generated product descriptions",
      "Personalized recommendation engine",
      "Automated affiliate attribution tracking",
    ],
    setup: "4–6 weeks",
    saves: "80% faster content creation",
  },
  {
    id: 16,
    category: "E-Commerce",
    icon: Tag,
    iconColor: "text-orange-600",
    bgClass: "agent-card-coral",
    title: "Real-Time Price Tracking & Comparison System",
    description: "Track prices across 8+ retailers in real time, match products automatically, and generate SEO content that drives affiliate revenue.",
    includes: [
      "Real-time price tracking across 8+ retailers",
      "AI-powered product matching (90%+ accuracy)",
      "GPT-driven SEO content generation",
      "Automated affiliate monetization",
    ],
    setup: "4–6 weeks",
    saves: "70% reduction in content costs",
  },
  // ── AI & VOICE ──
  {
    id: 17,
    category: "AI & Voice",
    icon: Mic,
    iconColor: "text-indigo-600",
    bgClass: "agent-card-blue",
    title: "AI Voice Agent with Persistent Memory",
    description: "Production-grade AI voice agent delivering sub-second response latency, persistent cross-session memory, and dynamic voice styles.",
    includes: [
      "Sub-second response latency architecture",
      "Persistent memory across sessions",
      "Dynamic voice style adaptation",
      "Multi-application deployment from single core",
    ],
    setup: "4–6 weeks",
    saves: "24/7 automated voice interactions",
  },
  {
    id: 18,
    category: "AI & Voice",
    icon: Zap,
    iconColor: "text-purple-600",
    bgClass: "agent-card-green",
    title: "Voice Extraction & Training Pipeline",
    description: "Fully automated pipeline from raw video footage to trained voice model — eliminating manual editing and reducing training time from days to hours.",
    includes: [
      "Automated voice clip extraction from video",
      "Voice training pipeline (raw → model)",
      "On-demand script-to-voice generation",
      "Centralized character voice library",
    ],
    setup: "4–6 weeks",
    saves: "Days → Under 2 hrs per model",
  },
  // ── OPERATIONS ──
  {
    id: 19,
    category: "Operations",
    icon: Settings,
    iconColor: "text-green-600",
    bgClass: "agent-card-coral",
    title: "Internal Process Automation Agent",
    description: "Eliminate repetitive approvals, manual task routing, and Slack bottlenecks — with automated workflows that keep your team focused.",
    includes: [
      "Task automation and routing",
      "Approval workflow automation",
      "Document processing",
      "Internal notifications and alerts",
    ],
    setup: "2–3 weeks",
    saves: "8–12 hrs/week",
  },
  {
    id: 20,
    category: "Operations",
    icon: BarChart3,
    iconColor: "text-blue-600",
    bgClass: "agent-card-blue",
    title: "Weekly Executive Reporting Agent",
    description: "Pull metrics from CRM, marketing, and finance tools automatically and generate decision-ready weekly summaries.",
    includes: [
      "KPI dashboards across tools",
      "Automated weekly report generation",
      "AI-written performance summaries",
      "Cross-tool data sync",
    ],
    setup: "2–4 weeks",
    saves: "8–15 hrs/week",
  },
  // ── FINANCE ──
  {
    id: 21,
    category: "Finance",
    icon: DollarSign,
    iconColor: "text-blue-600",
    bgClass: "agent-card-blue",
    title: "Finance & Admin Automation System",
    description: "Automate invoice reminders, expense categorization, and financial tracking so your finance team focuses on decisions, not data entry.",
    includes: [
      "Invoice and payment reminder automation",
      "Expense categorization and tracking",
      "Revenue dashboards",
      "Weekly financial summaries",
    ],
    setup: "2–4 weeks",
    saves: "6–10 hrs/week",
  },
  // ── HR ──
  {
    id: 22,
    category: "Operations",
    icon: Users,
    iconColor: "text-orange-600",
    bgClass: "agent-card-amber",
    title: "Hiring & Onboarding Workflow Agent",
    description: "Screen resumes, score candidates, automate interview scheduling, and deliver a smooth onboarding experience — without manual coordination.",
    includes: [
      "Resume scoring and shortlisting",
      "Interview scheduling automation",
      "Candidate status tracking",
      "Onboarding workflow triggers",
    ],
    setup: "2–3 weeks",
    saves: "8–12 hrs/week",
  },
];

export default function WorkflowsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered = selectedCategory === "All"
    ? workflows
    : workflows.filter((w) => w.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <section className="hero-gradient pt-28 pb-14 md:pt-32 md:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] text-foreground">
              AI Workflows &amp; <span className="text-primary">Agents</span>
            </h1>
            <p className="mt-4 text-base text-muted-foreground max-w-2xl mx-auto">
              Every workflow below is a task your team shouldn&apos;t have to do manually. Browse by department and see exactly how we automate it.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2.5 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* All Workflows Grid */}
      <section className="py-10 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((workflow, index) => {
              const IconComponent = workflow.icon;
              return (
                <motion.div
                  key={workflow.id}
                  className={`${workflow.bgClass} rounded-2xl p-6 group relative overflow-hidden shadow-md hover:shadow-xl border border-border/50 flex flex-col`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                  whileHover={{ y: -4, scale: 1.01 }}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="p-2.5 rounded-xl bg-background/50 shrink-0">
                      <IconComponent className={`w-5 h-5 ${workflow.iconColor}`} strokeWidth={2.5} />
                    </div>
                    <div className="flex-1">
                      <span className="inline-block text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                        {workflow.category}
                      </span>
                      <h3 className="font-bold text-base text-foreground leading-tight group-hover:text-primary transition-colors">
                        {workflow.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {workflow.description}
                  </p>

                  <ul className="space-y-1.5 mb-4 flex-1">
                    {workflow.includes.map((item, idx) => (
                      <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 border-t border-border/30 flex items-center justify-between text-xs mt-auto">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{workflow.setup}</span>
                    </div>
                    <div className="font-semibold text-primary">
                      {workflow.saves}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Not Sure What You Need */}
      <section className="py-12 bg-muted/20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-3">
            Not sure what you need?
          </h2>
          <p className="text-muted-foreground text-sm">
            Start with a free AI Readiness Checklist to map your operations, or book an audit where we identify the highest-ROI automations for your specific business.
          </p>
        </div>
      </section>

      <OffersSection discoveryBody="See a workflow that fits your business? Let's talk through it and map out exactly what you need." />

      <Footer />
    </div>
  );
}
