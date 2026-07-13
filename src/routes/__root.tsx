import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { getSiteLogo } from "../lib/eltra.functions";


function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="text-eyebrow text-accent mb-4">Signal lost</div>
        <h1 className="text-7xl font-display font-light text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-display font-medium text-foreground">
          This node is off the grid
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for is not part of the ELTRA Nexus.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center gap-3 border border-primary/40 text-primary px-6 py-3 text-xs font-display font-bold uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            Return to Nexus
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="text-eyebrow text-primary mb-4">System interrupt</div>
        <h1 className="text-2xl font-display font-medium text-foreground">
          Something disrupted this transmission
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Refresh to reinitialize the connection, or return to the Nexus.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center bg-primary px-5 py-3 text-xs font-display font-bold uppercase tracking-widest text-primary-foreground hover:brightness-110 transition"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center border border-border px-5 py-3 text-xs font-display font-bold uppercase tracking-widest text-foreground hover:bg-white/5 transition-colors"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title:
          "ELTRA Group — Integrated business solutions for modern organizations",
      },
      {
        name: "description",
        content:
          "ELTRA Group is an enterprise solutions ecosystem covering procurement, sourcing, IT infrastructure, software development, digital transformation and tender intelligence.",
      },
      { name: "author", content: "ELTRA Group" },
      { name: "theme-color", content: "#1F3A5F" },
      {
        property: "og:title",
        content: "ELTRA Group — Integrated business solutions",
      },
      {
        property: "og:description",
        content:
          "One partner. Multiple business solutions. Explore the ELTRA Nexus ecosystem for procurement, technology, software and digital transformation.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "ELTRA Group" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/assets/eltra-logo.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/assets/eltra-logo.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Space+Grotesk:wght@300;400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-background text-foreground antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="relative min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
        <SiteNav />
        <Outlet />
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}

function SiteNav() {
  const { data: logo } = useQuery({
    queryKey: ["site-logo"],
    queryFn: () => getSiteLogo(),
    staleTime: 5 * 60_000,
  });
  return (
    <nav className="fixed top-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-7xl -translate-x-1/2 border border-border/20 bg-white/95 backdrop-blur-xl shadow-lg rounded-[48px]">
      <div className="mx-auto grid h-20 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 md:flex md:justify-between">
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2 font-display text-xl font-bold tracking-tighter"
        >
          <img
            src={logo?.url ?? "/assets/eltra-logo.png"}
            alt={logo?.alt ?? "ELTRA Group logo"}
            className="h-9 w-auto max-w-[180px] object-contain"
          />
        </Link>

        <div className="hidden gap-8 text-sm font-medium text-[#990000] md:flex">
          <Link to="/ecosystem" className="hover:text-foreground transition-colors">
            Ecosystem
          </Link>
          <Link to="/platforms" className="hover:text-foreground transition-colors">
            Platforms
          </Link>
          <Link to="/insights" className="hover:text-foreground transition-colors">
            Insights
          </Link>
        </div>
        <Link
          to="/contact"
          className="justify-self-end whitespace-nowrap border border-primary/40 px-4 py-2 text-[11px] font-display font-bold uppercase tracking-widest text-primary hover:bg-primary hover:text-primary-foreground transition-all sm:px-5"
        >
          Contact Us
        </Link>
      </div>
    </nav>
  );
}

function SiteFooter() {
  return (
    <footer className="mx-auto mt-24 w-[calc(100%-2rem)] max-w-7xl rounded-[50px] border border-border/20 bg-white/95 px-6 py-12 shadow-xl">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_auto] md:items-center">
        <div className="flex min-w-0 flex-col gap-2">
          <div className="font-display text-sm font-bold tracking-tight">
            ELTRA <span className="text-primary">GROUP</span>
          </div>
          <p className="text-xs tracking-wider text-muted-foreground">
            © {new Date().getFullYear()} ELTRA Group. Integrated business
            solutions for modern organizations.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-[10px] font-display font-bold uppercase tracking-widest text-muted-foreground">
          <a href="#" className="hover:text-accent">
            Security
          </a>
          <a href="#" className="hover:text-accent">
            Governance
          </a>
          <Link to="/contact" className="hover:text-accent">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
