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

export const Route = createFileRoute("/ecosystem")({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(solutionsQuery);
  },
  component: EcosystemPage,
});

function EcosystemPage() {
  const { data: solutions } = useSuspenseQuery(solutionsQuery);

  return (
    <main className="relative pt-32 pb-20 px-6">
      <div className="relative z-10 mx-auto max-w-7xl">
        <section className="mb-32 scroll-mt-32">
          <div>
            <div className="text-eyebrow text-accent">Ecosystem / 06 Modules</div>
            <h2 className="mt-3 font-display text-3xl font-medium md:text-4xl">The ELTRA Divisions</h2>
            <p className="max-w-[54ch] text-sm text-muted-foreground md:text-base">Each module operates independently, yet together they form a single business ecosystem. Click any module to enter its capability.</p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s, i) => (
              <SolutionCard key={s.slug} solution={s} index={i} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function SolutionCard({ solution, index }: { solution: Solution; index: number }) {
  const accentClass =
    solution.accent === "gold"
      ? "text-accent"
      : solution.accent === "navy"
      ? "text-foreground"
      : "text-primary";
  const barClass =
    solution.accent === "gold"
      ? "group-hover:bg-accent/40"
      : solution.accent === "navy"
      ? "group-hover:bg-navy/60"
      : "group-hover:bg-primary/50";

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
        className={`banner-card group relative flex h-full flex-col p-8 transition-all rounded-[32px] border border-white/10 shadow-lg hover:border-primary/40 hover:shadow-glow-primary`}
        style={{
          backgroundColor: solution.accent === "gold" ? "rgba(232,198,161,0.95)" : solution.accent === "navy" ? "rgba(31,58,95,0.95)" : "rgba(153,0,0,0.95)",
          backgroundImage: `url('/assets/banner-${solution.slug}.png')`,
        }}
      >
        <div className={`font-display text-xs tracking-widest mb-4 ${accentClass}`}>
          {solution.code} — {solution.category.split(" & ")[0].toUpperCase()}
        </div>
        <h3 className="font-display text-2xl font-medium mb-3">{solution.name}</h3>
        <p className="mb-6 text-sm leading-relaxed text-white/85">{solution.description}</p>
        <div className="mt-auto flex items-center justify-between">
          <div className={`h-px w-full max-w-[60%] bg-white/20 transition-colors ${barClass}`} />
          <ArrowUpRight className="size-4 text-white transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </Link>
    </motion.div>
  );
}
