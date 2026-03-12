import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  industryPortfolioBySlug,
  industryPortfolios,
  industryThemeBySlug,
} from "@/lib/industry-portfolios";

interface PageProps {
  params: Promise<{ industry: string }>;
}

export function generateStaticParams() {
  return industryPortfolios.map((portfolio) => ({
    industry: portfolio.slug,
  }));
}

export default async function IndustryPortfolioPage({ params }: PageProps) {
  const { industry } = await params;
  const portfolio = industryPortfolioBySlug[industry];

  if (!portfolio) {
    notFound();
  }

  const theme = industryThemeBySlug[industry] ?? industryThemeBySlug["rtm-kenetics"];
  const study = portfolio.caseStudy;

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      <main className="pt-24 pb-16 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className={`h-full w-full bg-gradient-to-b ${theme.pageGradient} opacity-75`} />
        </div>

        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <Link
            href="/portfolio"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to portfolio
          </Link>

          <div className="mt-6 rounded-3xl border border-white/85 bg-white/80 backdrop-blur-xl p-6 md:p-9 shadow-xl shadow-black/10 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 h-44 w-44 rounded-full bg-white/50 blur-2xl" />
            <div
              className={`inline-flex items-center gap-2 text-xs font-semibold rounded-full border px-3 py-1.5 mb-4 ${theme.badgeTone}`}
            >
              <span>{portfolio.icon}</span>
              <span>{portfolio.industryName}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              {portfolio.pageTitle}
            </h1>
            <p className="mt-3 text-muted-foreground max-w-3xl">
              {portfolio.pageDescription}
            </p>
          </div>
        </section>

        {/* Client Context */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 relative">
          <div className="rounded-3xl border border-white/85 bg-white/72 backdrop-blur-xl p-6 md:p-8 shadow-lg shadow-black/5">
            <h2 className="text-xl font-semibold text-foreground mb-3">About the Client</h2>
            <p className="text-muted-foreground leading-relaxed">{study.clientContext}</p>
          </div>
        </section>

        {/* Goals */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 relative">
          <div className="rounded-3xl border border-white/85 bg-white/72 backdrop-blur-xl p-6 md:p-8 shadow-lg shadow-black/5">
            <h2 className="text-xl font-semibold text-foreground mb-4">Goals</h2>
            <ul className="space-y-3">
              {study.goals.map((goal) => (
                <li key={goal} className="flex items-start gap-3">
                  <span className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${theme.bulletTone}`} />
                  <span className="text-foreground/90">{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Achievements */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 relative">
          <div className={`rounded-3xl border border-white/85 bg-gradient-to-br ${theme.cardGradient} p-6 md:p-8 shadow-lg shadow-black/10`}>
            <h2 className="text-xl font-semibold text-foreground mb-4">Achievements</h2>
            <ul className="space-y-3">
              {study.achievements.map((achievement) => (
                <li key={achievement} className="flex items-start gap-3">
                  <span className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${theme.bulletTone}`} />
                  <span className="text-foreground/90 font-medium">{achievement}</span>
                </li>
              ))}
            </ul>
            {study.linkLabel && study.linkUrl && (
              <a
                href={study.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors"
              >
                🔗 {study.linkLabel}
              </a>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 relative">
          <div className="rounded-3xl border border-white/85 bg-white/82 backdrop-blur-xl p-6 md:p-8 shadow-xl shadow-black/10">
            <h2 className="text-2xl font-semibold text-foreground">
              Ready to implement this in your business?
            </h2>
            <p className="mt-2 text-muted-foreground">
              Book a call and we will map your workflow from problem to
              production-ready automation.
            </p>
            <a
              href="https://calendly.com/code_squad/30min"
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-5 inline-flex items-center rounded-full bg-gradient-to-r ${theme.buttonTone} text-white px-5 py-2.5 text-sm font-semibold hover:opacity-95 transition-opacity shadow-md`}
            >
              Book a Call
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
