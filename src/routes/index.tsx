import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { getSolutions } from "@/lib/eltra.functions";
import { type Solution } from "@/lib/eltra-data";

const solutionsQuery = queryOptions({
  queryKey: ["solutions"],
  queryFn: () => getSolutions(),
});


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "ELTRA Group — Building smarter organizations through technology & procurement",
      },
      {
        name: "description",
        content:
          "Enter the ELTRA Nexus: procurement, sourcing, IT infrastructure, software development, digital transformation and tender intelligence — one enterprise partner.",
      },
      {
        property: "og:title",
        content: "ELTRA Group — The Nexus Experience",
      },
      {
        property: "og:description",
        content:
          "One partner. Multiple business solutions. Explore ELTRA Procure, Source, Compute, Dev, Digitize and BidOS.",
      },
    ],
  }),
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(solutionsQuery);
  },
  component: HomePage,
});

function HomePage() {
  const { data: solutions } = useSuspenseQuery(solutionsQuery);

  return (
    <main className="relative overflow-hidden pt-32 pb-20 px-6">
      <div className="pointer-events-none absolute inset-0 z-0 opacity-40 nexus-grid-bg" />
      <div className="pointer-events-none absolute -top-40 left-1/2 z-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/3 -right-40 z-0 h-[420px] w-[420px] rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <EcosystemGrid solutions={solutions} />
        <FeaturedPlatform />
      </div>
    </main>
  );
}

function EcosystemGrid({ solutions }: { solutions: Solution[] }) {
  return (
    <section id="ecosystem" className="mb-32 scroll-mt-32">
      <SectionHeader
        eyebrow="Ecosystem / 06 Modules"
        title="The ELTRA Divisions"
        description="Each module operates independently, yet together they form a single business ecosystem. Click any module to enter its capability."
      />
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {solutions.map((s, i) => (
          <SolutionCard key={s.slug} solution={s} index={i} />
        ))}
      </div>
    </section>
  );
}

function SolutionCard({ solution, index }: { solution: Solution; index: number }) {
  const accentClass = "text-white/75";
  const barClass =
    solution.accent === "gold"
      ? "group-hover:bg-white/60"
      : solution.accent === "navy"
        ? "group-hover:bg-white/60"
        : "group-hover:bg-white/60";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.19, 1, 0.22, 1] }}
    >
      <Link
        to="/solutions/$slug"
        params={{ slug: solution.slug }}
        className="banner-card group relative flex h-full flex-col p-8 rounded-[32px] border border-white/10 shadow-lg transition-all hover:border-primary/40 hover:shadow-glow-primary"
        style={{
          backgroundColor: solution.accent === "gold" ? "rgba(232,198,161,0.95)" : solution.accent === "navy" ? "rgba(31,58,95,0.95)" : "rgba(153,0,0,0.95)",
          backgroundImage: `url('/assets/banner-${solution.slug}.png')`,
        }}
      >
        <div className={`font-display text-xs tracking-widest mb-4 ${accentClass}`}>
          {solution.code} — {solution.category.split(" & ")[0].toUpperCase()}
        </div>
        <h3 className="font-display text-2xl font-medium mb-3">{solution.name}</h3>
        <p className="mb-6 text-sm leading-relaxed text-white/85">
          {solution.description}
        </p>
        <div className="mt-auto flex items-center justify-between">
          <div className={`h-px w-full max-w-[60%] bg-white/20 transition-colors ${barClass}`} />
          <ArrowUpRight className="size-4 text-white transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </Link>
    </motion.div>
  );
}


function FeaturedPlatform() {
  return (
    <section id="platforms" className="mb-32 grid scroll-mt-32 items-center gap-12 md:grid-cols-2">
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
                  <div className="text-eyebrow text-muted-foreground">
                    Track 0{i + 1}
                  </div>
                  <div className="mt-2 font-display text-2xl">{v}%</div>
                  <div className="mt-2 h-1 w-full bg-white/10">
                    <div
                      className="h-full bg-primary"
                      style={{ width: `${v}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-8 gap-1">
              {Array.from({ length: 32 }).map((_, i) => (
                <div
                  key={i}
                  className="h-6"
                  style={{
                    background:
                      i % 5 === 0
                        ? "oklch(0.42 0.22 25 / 0.7)"
                        : i % 3 === 0
                          ? "oklch(0.88 0.09 75 / 0.4)"
                          : "oklch(1 0 0 / 0.06)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="absolute -bottom-6 -left-6 hidden border border-border bg-background/90 p-5 backdrop-blur-xl md:block">
          <div className="font-display text-2xl font-medium">98.4%</div>
          <div className="text-eyebrow text-muted-foreground">
            Reporting Accuracy
          </div>
        </div>
      </div>
      <div>
        <span className="inline-block border border-accent/30 bg-accent/10 px-2.5 py-1 text-eyebrow text-accent">
          Featured Platform
        </span>
        <h2 className="mt-6 font-display text-4xl font-medium">
          BidOS — Tender intelligence redefined
        </h2>
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
          Our flagship intelligence platform centralizes tender discovery,
          AI-assisted document review and bid management into a single
          operational console.
        </p>
        <ul className="mt-10 space-y-4">
          {[
            "AI-powered tender discovery across public and private markets",
            "Automated compliance and eligibility screening",
            "Bid analytics with win-rate forecasting",
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm text-foreground/80"
            >
              <span className="mt-1.5 inline-block h-1 w-1 shrink-0 bg-accent" />
              {item}
            </li>
          ))}
        </ul>
        <Link
          to="/solutions/$slug"
          params={{ slug: "eltra-bidos" }}
          className="group mt-10 inline-flex items-center gap-3 font-display text-sm font-bold uppercase tracking-widest text-accent"
        >
          Enter BidOS
          <span className="h-px w-8 bg-accent transition-all group-hover:w-12" />
        </Link>
      </div>
    </section>
  );
}




function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-[auto_1fr] md:items-end md:gap-16">
      <div>
        <div className="text-eyebrow text-accent">{eyebrow}</div>
        <h2 className="mt-3 font-display text-3xl font-medium md:text-4xl">
          {title}
        </h2>
      </div>
      <p className="max-w-[54ch] text-sm text-muted-foreground md:text-base">
        {description}
      </p>
    </div>
  );
}
