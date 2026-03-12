import Link from "next/link";
import { industryPortfolios, industryThemeBySlug } from "@/lib/industry-portfolios";

const StepsSection = () => {
  const FEATURED_SLUGS = [
    "rtm-kenetics", "settle-in", "gaeilgeoir",
    "tri-state-auto-sales", "yallalingo", "tri-state-auto-support",
    "my-modern-law", "ipromo", "gengyveusa",
  ];
  const featured = industryPortfolios.filter((p) => FEATURED_SLUGS.includes(p.slug));

  return (
    <section className="py-16 bg-gradient-to-b from-slate-50/60 via-background to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2
            className="font-bold text-foreground leading-[1.1] tracking-tight"
            style={{ fontSize: "30px" }}
          >
            Problems I&apos;ve solved across industries
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {featured.map((industry) => {
            const theme = industryThemeBySlug[industry.slug];

            return (
              <article
                key={industry.slug}
                className={`group rounded-2xl border border-white/80 bg-gradient-to-br ${theme.cardGradient} p-5 shadow-md shadow-black/5 hover:shadow-lg hover:shadow-black/10 transition-all duration-300 flex flex-col relative overflow-hidden hover:-translate-y-0.5`}
              >
                <div className="absolute -top-8 -right-8 h-20 w-20 rounded-full bg-white/35 blur-xl opacity-50 group-hover:opacity-70 transition-opacity" />
                <div className="mb-3 flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl bg-white/85 border border-white/90 shadow-sm flex items-center justify-center text-lg">
                    {industry.icon}
                  </div>
                  <div className={`inline-flex items-center text-[10px] font-semibold rounded-full border px-2 py-0.5 w-fit ${theme.badgeTone}`}>
                    {industry.industryName}
                  </div>
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-1 leading-tight">
                  {industry.cardTitle}
                </h3>
                <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
                  {industry.cardOneLiner}
                </p>

                <ul className="space-y-1.5 text-xs text-muted-foreground mb-4">
                  {industry.cardMetrics.slice(0, 2).map((metric) => (
                    <li key={metric} className="flex items-start gap-1.5">
                      <span className={`mt-1.5 h-1 w-1 rounded-full shrink-0 ${theme.bulletTone}`} />
                      <span>{metric}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/portfolio/${industry.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-auto group/cta relative inline-flex items-center justify-center gap-1 overflow-hidden rounded-full bg-gradient-to-r ${theme.buttonTone} px-3 py-1 text-[10px] font-semibold text-white shadow-md shadow-black/20 ring-1 ring-white/40 transition-all duration-300 hover:-translate-y-0.5`}
                >
                  <span className="relative z-10">View whole case study →</span>
                  <span className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 -translate-x-full transition-all duration-700 group-hover/cta:translate-x-full group-hover/cta:opacity-100" />
                </Link>
              </article>
            );
          })}
        </div>

        {/* View Complete Portfolio link */}
        <div className="mt-8 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-semibold hover:bg-primary/10 hover:border-primary/50 transition-all duration-200 shadow-sm"
          >
            View complete portfolio
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default StepsSection;
