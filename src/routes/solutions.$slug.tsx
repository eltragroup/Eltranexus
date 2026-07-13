import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

import { getSolutions } from "@/lib/eltra.functions";
import { type Solution } from "@/lib/eltra-data";

const solutionsQuery = queryOptions({
  queryKey: ["solutions"],
  queryFn: () => getSolutions(),
});

export const Route = createFileRoute("/solutions/$slug")({
  head: (ctx) => {
    const s = (ctx.loaderData as { solution?: Solution } | undefined)?.solution;
    const title = s
      ? `${s.name} — ${s.category} | ELTRA Group`
      : "ELTRA Solution";
    const description = s?.description ?? "ELTRA Group solution.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        ...(s ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  loader: async ({ context, params }) => {
    const solutions = await context.queryClient.ensureQueryData(solutionsQuery);
    const solution = solutions.find((s) => s.slug === params.slug);
    if (!solution) throw notFound();
    return { solution };
  },
  notFoundComponent: SolutionNotFound,
  component: SolutionDetail,
});

function SolutionNotFound() {
  const { slug } = Route.useParams();
  return (
    <main className="mx-auto max-w-3xl px-6 pt-40 pb-24 text-center">
      <div className="text-eyebrow text-accent">Module unavailable</div>
      <h1 className="mt-4 font-display text-3xl font-medium">
        "{slug}" is not part of the ELTRA Nexus
      </h1>
      <Link
        to="/"
        hash="ecosystem"
        className="mt-8 inline-flex items-center gap-3 border border-primary/40 px-6 py-3 text-xs font-display font-bold uppercase tracking-widest text-primary hover:bg-primary hover:text-primary-foreground"
      >
        <ArrowLeft className="size-4" /> Back to ecosystem
      </Link>
    </main>
  );
}

function SolutionDetail() {
  const { data: solutions } = useSuspenseQuery(solutionsQuery);
  const { slug } = Route.useParams();
  const solution = solutions.find((s) => s.slug === slug)!;
  const others = solutions.filter((s) => s.slug !== slug);

  const accentText =
    solution.accent === "gold"
      ? "text-accent"
      : solution.accent === "navy"
        ? "text-foreground"
        : "text-primary";

  return (
    <main className="relative overflow-hidden pt-32 pb-24">
      <div className="pointer-events-none absolute inset-0 z-0 nexus-grid-bg opacity-30" />
      <div className="pointer-events-none absolute -top-40 left-1/2 z-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <Link
          to="/"
          hash="ecosystem"
          className="inline-flex items-center gap-2 text-eyebrow text-muted-foreground hover:text-accent"
        >
          <ArrowLeft className="size-3.5" /> Back to Nexus
        </Link>

        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
          className="mt-8 grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]"
        >
          <div>
            <div className={`font-display text-xs tracking-widest ${accentText}`}>
              MODULE {solution.code} — {solution.category.toUpperCase()}
            </div>
            <h1 className="mt-4 font-display text-5xl font-light leading-[1.05] md:text-6xl">
              {solution.name}
            </h1>
            <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">
              {solution.description}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/contact"
                search={{ track: solution.slug }}
                className="group inline-flex items-center gap-3 bg-primary px-8 py-4 font-display text-sm font-bold uppercase tracking-widest text-primary-foreground shadow-glow-primary hover:brightness-110"
              >
                {solution.cta}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/"
                hash="ecosystem"
                className="inline-flex items-center gap-3 border border-border px-8 py-4 font-display text-sm font-bold uppercase tracking-widest hover:bg-white/5"
              >
                Compare Modules
              </Link>
            </div>
          </div>
          <div className="glass-panel-strong relative aspect-square w-full overflow-hidden p-8">
            <div className="absolute inset-0 nexus-grid-bg opacity-30" />
            <div
              className="absolute inset-0 opacity-60"
              style={{
                background:
                  solution.accent === "gold"
                    ? "radial-gradient(circle at 30% 30%, oklch(0.88 0.09 75 / 0.25), transparent 60%)"
                    : solution.accent === "navy"
                      ? "radial-gradient(circle at 30% 30%, oklch(0.32 0.06 255 / 0.5), transparent 60%)"
                      : "radial-gradient(circle at 30% 30%, oklch(0.42 0.22 25 / 0.3), transparent 60%)",
              }}
            />
            <div className="relative flex h-full flex-col justify-between">
              <div className="text-eyebrow text-muted-foreground">
                Capability signature
              </div>
              <div className={`font-display text-[9rem] leading-none font-light ${accentText}`}>
                {solution.code}
              </div>
              <div className="grid grid-cols-3 gap-1">
                {Array.from({ length: 24 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-1.5"
                    style={{
                      background:
                        (i + solution.code.length) % 4 === 0
                          ? "oklch(0.42 0.22 25 / 0.7)"
                          : (i + solution.code.length) % 3 === 0
                            ? "oklch(0.88 0.09 75 / 0.5)"
                            : "oklch(1 0 0 / 0.08)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.header>

        <section className="mt-24 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <div>
            <div className="text-eyebrow text-accent">Capabilities</div>
            <h2 className="mt-3 font-display text-3xl font-medium">
              What this module delivers
            </h2>
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {solution.features.map((f, i) => (
              <motion.li
                key={f}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
                className="glass-panel flex items-start gap-3 p-4"
              >
                <Check className={`mt-0.5 size-4 shrink-0 ${accentText}`} />
                <span className="text-sm text-foreground/90">{f}</span>
              </motion.li>
            ))}
          </ul>
        </section>

        <section className="mt-24 border-y border-border py-10">
          <div className="mb-6 text-eyebrow text-muted-foreground">
            Industries served
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {solution.industries.map((ind) => (
              <span
                key={ind}
                className="font-display text-sm font-medium tracking-tight"
              >
                {ind}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-24">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="font-display text-2xl font-medium">
              Explore adjacent modules
            </h2>
            <Link
              to="/"
              hash="ecosystem"
              className="text-eyebrow text-accent hover:brightness-110"
            >
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.slice(0, 3).map((s: Solution) => (
              <Link
                key={s.slug}
                to="/solutions/$slug"
                params={{ slug: s.slug }}
                className="glass-panel group flex flex-col p-6 transition-all hover:border-primary/40"
              >
                <div className="text-eyebrow text-muted-foreground">
                  {s.code}
                </div>
                <div className="mt-2 font-display text-lg font-medium">
                  {s.name}
                </div>
                <div className="mt-2 text-xs text-muted-foreground line-clamp-2">
                  {s.tagline}
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
