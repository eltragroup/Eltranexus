import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/platforms")({
  component: PlatformsPage,
});

function PlatformsPage() {
  return (
    <main className="relative pt-32 pb-20 px-6">
      <div className="relative z-10 mx-auto max-w-7xl">
        <section className="mb-32 grid scroll-mt-32 items-center gap-12 md:grid-cols-2">
          <div className="relative">
            <div className="glass-panel-strong relative aspect-video w-full overflow-hidden">
              <div className="absolute inset-0 nexus-grid-bg opacity-40" />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
              <div className="relative flex h-full flex-col justify-between p-6">
                <div className="flex items-center justify-between text-eyebrow text-muted-foreground">
                  <span>BidOS Interface</span>
                  <span className="flex items-center gap-2">
                    <span className="inline-block h-1.5 w-1.5 bg-accent animate-pulse-dot" />
                    Live
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[68, 82, 45].map((v, i) => (
                    <div key={i} className="border border-border bg-black/30 p-3">
                      <div className="text-eyebrow text-muted-foreground">Track 0{i + 1}</div>
                      <div className="mt-2 font-display text-2xl">{v}%</div>
                      <div className="mt-2 h-1 w-full bg-white/10">
                        <div className="h-full bg-primary" style={{ width: `${v}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-8 gap-1">
                  {Array.from({ length: 32 }).map((_, i) => (
                    <div key={i} className="h-6" style={{
                      background:
                        i % 5 === 0
                          ? "oklch(0.42 0.22 25 / 0.7)"
                          : i % 3 === 0
                          ? "oklch(0.88 0.09 75 / 0.4)"
                          : "oklch(1 0 0 / 0.06)",
                    }} />
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 hidden border border-border bg-background/90 p-5 backdrop-blur-xl md:block">
              <div className="font-display text-2xl font-medium">98.4%</div>
              <div className="text-eyebrow text-muted-foreground">Reporting Accuracy</div>
            </div>
          </div>
          <div>
            <span className="inline-block border border-accent/30 bg-accent/10 px-2.5 py-1 text-eyebrow text-accent">Featured Platform</span>
            <h2 className="mt-6 font-display text-4xl font-medium">BidOS — Tender intelligence redefined</h2>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">Our flagship intelligence platform centralizes tender discovery, AI-assisted document review and bid management into a single operational console.</p>
            <ul className="mt-10 space-y-4">
              {[
                "AI-powered tender discovery across public and private markets",
                "Automated compliance and eligibility screening",
                "Bid analytics with win-rate forecasting",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-foreground/80">
                  <span className="mt-1.5 inline-block h-1 w-1 shrink-0 bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/solutions/$slug" params={{ slug: "eltra-bidos" }} className="group mt-10 inline-flex items-center gap-3 font-display text-sm font-bold uppercase tracking-widest text-accent">
              Enter BidOS
              <span className="h-px w-8 bg-accent transition-all group-hover:w-12" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
