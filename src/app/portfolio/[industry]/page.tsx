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

  const theme = industryThemeBySlug[industry] ?? industryThemeBySlug.healthcare;

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      <main className="pt-24 pb-16 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className={`h-full w-full bg-gradient-to-b ${theme.pageGradient} opacity-75`} />
        </div>

        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <Link
            href="/"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to homepage
          </Link>

          <div className="mt-6 rounded-3xl border border-white/85 bg-white/80 backdrop-blur-xl p-6 md:p-9 shadow-xl shadow-black/10 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 h-44 w-44 rounded-full bg-white/50 blur-2xl" />
            <div
              className={`inline-flex items-center gap-2 text-xs font-semibold rounded-full border px-3 py-1.5 mb-4 ${theme.badgeTone}`}
            >
              <span>{portfolio.icon}</span>
              <span>Industry Portfolio</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              {portfolio.pageTitle}
            </h1>
            <p className="mt-3 text-muted-foreground max-w-3xl">
              {portfolio.pageDescription}
            </p>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 relative">
          <div className="rounded-3xl border border-white/85 bg-white/72 backdrop-blur-xl p-6 md:p-8 shadow-lg shadow-black/5">
            <h2 className="text-2xl font-semibold text-foreground">
              {portfolio.pageIntro}
            </h2>
            <p className="mt-3 text-muted-foreground">
              {portfolio.industryName} teams commonly struggle with:
            </p>
            <ul className="mt-5 space-y-3">
            {portfolio.industryProblems.map((problem) => (
              <li key={problem} className="flex items-start gap-3">
                <span
                  className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${theme.bulletTone}`}
                />
                <span className="text-foreground/90">{problem}</span>
              </li>
            ))}
            </ul>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 relative">
          <h2 className="text-2xl font-semibold text-foreground">Case Studies</h2>
          <div className="mt-6 space-y-6">
            {portfolio.caseStudies.map((study, index) => (
              <article
                key={study.name}
                className={`rounded-3xl border border-white/85 bg-gradient-to-br ${theme.cardGradient} p-6 md:p-8 shadow-lg shadow-black/10`}
              >
                <div className="inline-flex items-center rounded-full border border-white/90 bg-white/70 px-2.5 py-1 text-xs font-semibold text-muted-foreground mb-3">
                  Case Study {index + 1}
                </div>
                <h3 className="text-xl font-bold text-foreground">{study.name}</h3>
                <p className="text-muted-foreground mt-1">{study.subtitle}</p>

                <div className="mt-5">
                  <h4 className="font-semibold text-foreground">Problem</h4>
                  <p className="mt-2 text-muted-foreground">{study.problem}</p>
                </div>

                <div className="mt-5">
                  <h4 className="font-semibold text-foreground">Solution</h4>
                  <ul className="mt-2 space-y-2">
                    {study.solution.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${theme.bulletTone}`}
                        />
                        <span className="text-foreground/90">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {study.technology && study.technology.length > 0 && (
                  <div className="mt-5">
                    <h4 className="font-semibold text-foreground">Technology</h4>
                    <ul className="mt-2 space-y-2">
                      {study.technology.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span
                            className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${theme.bulletTone}`}
                          />
                          <span className="text-foreground/90">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-5">
                  <h4 className="font-semibold text-foreground">Results</h4>
                  <ul className="mt-2 space-y-2">
                    {study.results.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${theme.bulletTone}`}
                        />
                        <span className="text-foreground/90">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {study.linkLabel && study.linkUrl && (
                  <a
                    href={study.linkUrl}
                    target={study.linkUrl.startsWith("http") ? "_blank" : undefined}
                    rel={
                      study.linkUrl.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    🔗 {study.linkLabel}
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 relative">
          <div className="rounded-3xl border border-white/85 bg-white/82 backdrop-blur-xl p-6 md:p-8 shadow-xl shadow-black/10">
            <h2 className="text-2xl font-semibold text-foreground">
              Ready to implement this in your business?
            </h2>
            <p className="mt-2 text-muted-foreground">
              Book a call and we will map your industry workflow from problem to
              production-ready automation.
            </p>
            <a
              href="https://calendly.com/code_squad/30min"
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-5 inline-flex items-center rounded-full bg-gradient-to-r ${theme.buttonTone} text-white px-5 py-2.5 text-sm font-semibold hover:opacity-95 transition-opacity shadow-md`}
            >
              Contact / Book Call
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
