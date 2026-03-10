import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { industryPortfolios, industryThemeBySlug } from "@/lib/industry-portfolios";

export const metadata = {
  title: "Portfolio – CodeSquad",
  description: "Real AI workflow automation case studies across industries.",
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      <main className="pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
              Our Portfolio
            </h1>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Real automation solutions we've built for businesses across industries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industryPortfolios.map((industry) => {
              const theme = industryThemeBySlug[industry.slug];
              return (
                <article
                  key={industry.slug}
                  className={`group rounded-3xl border border-white/80 bg-gradient-to-br ${theme.cardGradient} p-6 shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-black/10 transition-all duration-300 flex flex-col relative overflow-hidden hover:-translate-y-1`}
                >
                  <div className="absolute -top-12 -right-12 h-28 w-28 rounded-full bg-white/35 blur-xl opacity-50 group-hover:opacity-70 transition-opacity" />
                  <div className="mb-4 flex items-center gap-3">
                    <div className="h-12 w-12 rounded-2xl bg-white/85 border border-white/90 shadow-sm flex items-center justify-center text-2xl">
                      {industry.icon}
                    </div>
                    <div className={`inline-flex items-center text-xs font-semibold rounded-full border px-2.5 py-1 w-fit ${theme.badgeTone}`}>
                      {industry.industryName}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {industry.cardTitle}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {industry.pageDescription}
                  </p>
                  <div className="mb-6 p-3 rounded-xl bg-white/70 backdrop-blur-sm border border-white/80">
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">Example Project</p>
                    <p className="text-sm font-medium text-foreground mt-1">{industry.exampleProject}</p>
                  </div>
                  <Link
                    href={`/portfolio/${industry.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-auto group/cta relative inline-flex items-center justify-center gap-1 overflow-hidden rounded-full bg-gradient-to-r ${theme.buttonTone} px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg shadow-black/25 ring-1 ring-white/40 transition-all duration-300 hover:-translate-y-0.5`}
                  >
                    <span className="relative z-10">View whole case study →</span>
                    <span className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 -translate-x-full transition-all duration-700 group-hover/cta:translate-x-full group-hover/cta:opacity-100" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
