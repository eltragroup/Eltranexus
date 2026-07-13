import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { ArrowUpRight } from "lucide-react";

import { getInsights } from "@/lib/eltra.functions";

const insightsQuery = queryOptions({
  queryKey: ["insights"],
  queryFn: () => getInsights(),
});

export const Route = createFileRoute("/insights")({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(insightsQuery);
  },
  component: InsightsPage,
});

function InsightsPage() {
  const { data: insights } = useSuspenseQuery(insightsQuery);

  const items = insights.length
    ? insights
    : Array.from({ length: 3 }).map((_, i) => ({
        id: -i,
        slug: `placeholder-${i}`,
        title: [
          "Modernizing procurement across the public sector",
          "Building resilient IT infrastructure for regulated industries",
          "From paper to platform: a records digitization playbook",
        ][i],
        excerpt:
          "Insights and case studies from ELTRA engagements. Published editorial coming soon.",
        date: new Date().toISOString(),
        link: "#",
        image: null,
      }));

  return (
    <main className="relative pt-32 pb-20 px-6">
      <div className="relative z-10 mx-auto max-w-7xl">
        <section id="insights" className="mb-32 scroll-mt-32">
          <div>
            <div className="text-eyebrow text-accent">Insights</div>
            <h2 className="mt-3 font-display text-3xl font-medium md:text-4xl">Intelligence from the field</h2>
            <p className="max-w-[54ch] text-sm text-muted-foreground md:text-base">Case briefings, sector research and platform notes from ELTRA engagements — published from the ELTRA WordPress editorial system.</p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {items.map((post) => (
              <a key={post.id} href={post.link} target={post.link.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="glass-panel group flex flex-col overflow-hidden transition-all hover:border-primary/40">
                <div className="relative aspect-video w-full overflow-hidden bg-surface-2">
                  {post.image ? (
                    <img src={post.image} alt={post.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  ) : (
                    <div className="absolute inset-0 nexus-grid-bg opacity-50" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="text-eyebrow mb-3 text-muted-foreground">{new Date(post.date).toLocaleDateString()}</div>
                  <h3 className="font-display text-lg font-medium leading-snug">{post.title}</h3>
                  <p className="mt-3 line-clamp-3 text-sm text-muted-foreground">{post.excerpt}</p>
                  <div className="mt-auto pt-6 flex items-center gap-2 text-xs font-display font-bold uppercase tracking-widest text-primary">Read briefing<ArrowUpRight className="size-3.5" /></div>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
