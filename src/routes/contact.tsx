import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

import { CONTACT_TRACKS } from "@/lib/eltra-data";

const searchSchema = z.object({
  track: z.string().optional(),
});

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact ELTRA Group — Request Consultation" },
      {
        name: "description",
        content:
          "Route your request to the right ELTRA division: procurement, sourcing, IT, software, digital transformation or BidOS.",
      },
      { property: "og:title", content: "Contact ELTRA Group" },
      {
        property: "og:description",
        content:
          "Reach ELTRA's specialized divisions for procurement, technology and digital transformation engagements.",
      },
    ],
  }),
  validateSearch: (raw) => searchSchema.parse(raw),
  component: ContactPage,
});

function ContactPage() {
  const { track: initialTrack } = Route.useSearch();
  const [track, setTrack] = useState<string>(
    initialTrack && CONTACT_TRACKS.find((t) => t.id === initialTrack)
      ? initialTrack
      : CONTACT_TRACKS[0].id,
  );
  const [submitted, setSubmitted] = useState(false);
  const activeTrack =
    CONTACT_TRACKS.find((t) => t.id === track) ?? CONTACT_TRACKS[0];

  return (
    <main className="relative overflow-hidden pt-32 pb-24 px-6">
      <div className="pointer-events-none absolute inset-0 z-0 nexus-grid-bg opacity-30" />
      <div className="pointer-events-none absolute -top-40 left-1/3 z-0 h-[420px] w-[420px] rounded-full bg-primary/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <div className="text-eyebrow text-accent">Contact Experience</div>
          <h1 className="mt-4 font-display text-5xl font-light leading-[1.05] md:text-6xl">
            Route your request to the{" "}
            <span className="text-primary font-medium">right division.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Select the objective closest to your engagement. An ELTRA specialist
            will respond within one business day.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div className="space-y-2">
            <div className="text-eyebrow mb-4 text-muted-foreground">
              Select track
            </div>
            {CONTACT_TRACKS.map((t) => {
              const active = t.id === track;
              return (
                <button
                  key={t.id}
                  onClick={() => setTrack(t.id)}
                  className={`group flex w-full items-center justify-between border p-4 text-left text-sm transition-all ${
                    active
                      ? "border-primary/60 bg-primary/5 text-foreground"
                      : "border-border bg-white/[0.02] hover:border-primary/30"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="truncate font-medium">{t.label}</div>
                    <div className="text-eyebrow mt-1 text-muted-foreground">
                      {t.division}
                    </div>
                  </div>
                  <div
                    className={`shrink-0 h-2 w-2 rounded-full transition-colors ${active ? "bg-primary animate-pulse-dot" : "bg-white/20"}`}
                  />
                </button>
              );
            })}
          </div>

          <motion.form
            key={activeTrack.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="glass-panel-strong p-8 md:p-10 shadow-glow-primary"
          >
            <div className="mb-8 flex items-center justify-between">
              <div>
                <div className="text-eyebrow text-accent">Routing to</div>
                <div className="mt-1 font-display text-xl">
                  {activeTrack.division}
                </div>
              </div>
              <span className="text-eyebrow text-muted-foreground hidden sm:block">
                Secure channel
              </span>
            </div>

            {submitted ? (
              <div className="flex flex-col items-start gap-4 py-8">
                <div className="grid size-12 place-items-center border border-accent/40 bg-accent/10">
                  <Check className="size-5 text-accent" />
                </div>
                <div className="font-display text-2xl">Request received.</div>
                <p className="max-w-sm text-sm text-muted-foreground">
                  A specialist from the {activeTrack.division} team will reach
                  out within one business day.
                </p>
                <Link
                  to="/"
                  className="mt-4 inline-flex items-center gap-2 text-eyebrow text-accent"
                >
                  Return to the Nexus <ArrowRight className="size-3.5" />
                </Link>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                <Field label="Full name" name="name" required />
                <Field label="Corporate email" name="email" type="email" required />
                <Field label="Organization" name="org" required />
                <Field label="Role" name="role" />
                <div className="md:col-span-2">
                  <Field label="Country" name="country" />
                </div>
                <div className="md:col-span-2">
                  <label className="block">
                    <span className="text-eyebrow text-muted-foreground">
                      Briefing
                    </span>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      className="mt-2 w-full border-b border-input bg-transparent py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                      placeholder="Describe the engagement, timeline and key outcomes you're pursuing."
                    />
                  </label>
                </div>
                <div className="md:col-span-2 mt-2 flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">
                    By submitting you agree to ELTRA's contact policy.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-3 bg-primary px-6 py-3 font-display text-xs font-bold uppercase tracking-widest text-primary-foreground hover:brightness-110"
                  >
                    Initialize consultation
                    <ArrowRight className="size-4" />
                  </button>
                </div>
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </main>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-eyebrow text-muted-foreground">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full border-b border-input bg-transparent py-2 text-sm text-foreground focus:border-primary focus:outline-none"
      />
    </label>
  );
}
