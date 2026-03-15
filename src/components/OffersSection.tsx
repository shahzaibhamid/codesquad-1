const DISCOVERY_CALL_LINK = "https://calendly.com/code_squad/30min";

interface OffersSectionProps {
  discoveryBody?: string;
}

const OffersSection = ({
  discoveryBody = "We'll walk through your operations, identify where AI can help most, and give you a clear next step — at no cost.",
}: OffersSectionProps) => {
  return (
    <section className="py-12 bg-gradient-to-b from-background to-slate-50/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Card 1 — Free AI Readiness Checklist */}
          <div className="group rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-7 shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-black/10 transition-all duration-300 flex flex-col relative overflow-hidden hover:-translate-y-1">
            <div className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-emerald-200/40 blur-2xl" />
            <div className="mb-4 flex items-center gap-3">
              <div className="h-12 w-12 rounded-2xl bg-emerald-100 border border-emerald-200/80 shadow-sm flex items-center justify-center text-2xl">
                ✅
              </div>
              <span className="inline-flex items-center text-xs font-semibold rounded-full border px-2.5 py-1 bg-emerald-100/80 text-emerald-700 border-emerald-200/80">
                Free
              </span>
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">
              AI Readiness Checklist
            </h3>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              A free checklist to see how ready your business is for AI automation. Find out exactly where you stand and which workflows are easiest to automate first.
            </p>
            <a
              href="https://codesquad-form.vercel.app/"
              className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-black/20 hover:opacity-95 transition-all duration-300 hover:-translate-y-0.5"
            >
              Get the Free Checklist ↓
            </a>
          </div>

          {/* Card 2 — Free Discovery Call */}
          <div id="discovery" className="group rounded-3xl border border-blue-200/80 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-7 shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-black/10 transition-all duration-300 flex flex-col relative overflow-hidden hover:-translate-y-1">
            <div className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-blue-200/40 blur-2xl" />
            <div className="mb-4 flex items-center gap-3">
              <div className="h-12 w-12 rounded-2xl bg-blue-100 border border-blue-200/80 shadow-sm flex items-center justify-center text-2xl">
                📞
              </div>
              <span className="inline-flex items-center text-xs font-semibold rounded-full border px-2.5 py-1 bg-blue-100/80 text-blue-700 border-blue-200/80 uppercase tracking-wide">
                Free · 20 minutes
              </span>
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">
              Book a Discovery Call
            </h3>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              {discoveryBody}
            </p>
            <a
              href={DISCOVERY_CALL_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-black/20 hover:opacity-95 transition-all duration-300 hover:-translate-y-0.5"
            >
              Book Your Free Call →
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default OffersSection;
