import Link from "next/link";
import { industryPortfolios, industryThemeBySlug } from "@/lib/industry-portfolios";

const StepsSection = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-slate-50/60 via-background to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2
            className="font-bold text-foreground leading-[1.1] tracking-tight"
            style={{ fontSize: "30px" }}
          >
            Real Automation Solutions for Real Businesses
          </h2>
          <p className="mt-4 text-muted-foreground max-w-3xl mx-auto">
            Explore how AI systems solve real operational problems across
            industries.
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
                <div
                  className={`inline-flex items-center text-xs font-semibold rounded-full border px-2.5 py-1 w-fit ${theme.badgeTone}`}
                >
                  Industry Solution
                </div>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                {industry.cardTitle}
              </h3>

              <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                {industry.cardChallenges.map((challenge) => (
                  <li key={challenge} className="flex items-start gap-2">
                    <span
                      className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${theme.bulletTone}`}
                    />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>

              <div className="mb-6 p-3 rounded-xl bg-white/70 backdrop-blur-sm border border-white/80">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  Example Project
                </p>
                <p className="text-sm font-medium text-foreground mt-1">
                  {industry.exampleProject}
                </p>
              </div>

              <Link
                href={`/portfolio/${industry.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-auto group/cta relative inline-flex items-center justify-center gap-1 overflow-hidden rounded-full bg-gradient-to-r ${theme.buttonTone} px-2 py-1.5 text-[11px] font-semibold text-white shadow-lg shadow-black/25 ring-1 ring-white/40 transition-all duration-300 hover:-translate-y-0.5`}
              >
                <span className="relative z-10">
                  View whole case study →
                </span>
                <span className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 -translate-x-full transition-all duration-700 group-hover/cta:translate-x-full group-hover/cta:opacity-100" />
              </Link>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StepsSection;
