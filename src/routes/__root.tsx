import { useEffect, type ReactNode } from "react";
import { QueryClientProvider, type QueryClient } from "@tanstack/react-query";
import {
  type ErrorComponentProps,
  createRootRouteWithContext,
  HeadContent,
  Outlet,
  Scripts,
  useRouter,
  useRouterState,
} from "@tanstack/react-router";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navigation from "@/components/Navigation";
import ScrollToTop from "@/components/ScrollToTop";
import NotFound from "@/pages/NotFound";
import { reportLovableError } from "@/lib/lovable-error-reporting";
import { crispScript, googleTagScript, hotjarScript, umamiScript } from "@/lib/head-scripts";
import { siteFaqJsonLd } from "@/lib/structured-data";
import appCss from "../styles.css?url";

const SITE_TITLE = "Launch by Lunch - AI Automation for Small Business Owners";
const SITE_DESCRIPTION =
  "Launch by Lunch helps small and mid-sized businesses adopt AI in a practical, people-first way. Save time, scale operations, and empower your team.";
const SITE_SHARE_IMAGE =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/RE2syCp4sPgq5qahH6AhpSzMHvC3/social-images/social-1774312171869-Screenshot_2026-03-23_at_8.29.17_PM.webp";
const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Fraunces:ital,wght@1,400;1,500;1,600&display=swap";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  // Site-wide defaults. A page's own head() replaces any of these it sets itself.
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { name: "google-site-verification", content: "w7YLnXw1hr39BY8wUdxeBtUVpq1XRXm36AvvrjwflP0" },
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "author", content: "Launch by Lunch" },
      { property: "og:url", content: "https://launchbylunch.co/" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: SITE_SHARE_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@launch-by-lunch" },
      { name: "twitter:image", content: SITE_SHARE_IMAGE },
      { property: "og:title", content: SITE_TITLE },
      { name: "twitter:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { name: "twitter:description", content: SITE_DESCRIPTION },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: FONTS_URL },
      { rel: "icon", type: "image/x-icon", href: "https://cdn.launchbylunch.co/favicons/icon.avif" },
    ],
    scripts: [
      // Hotjar, Crisp chat, Umami and Google Analytics (G-RN23XS81KR); all skip /oauth/* paths.
      { children: hotjarScript },
      { type: "text/javascript", children: crispScript },
      { children: umamiScript },
      { type: "application/ld+json", children: JSON.stringify(siteFaqJsonLd) },
      { children: googleTagScript },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: RootErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

// OAuth callback routes (e.g. /oauth/bullhorn/callback) render completely bare:
// no navigation, footer, analytics, or chat widgets should load on any /oauth/* path.
const ChromeGate = ({ children }: { children: ReactNode }) => {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  if (pathname.startsWith("/oauth/")) return null;
  return <>{children}</>;
};

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <ChromeGate>
          <ScrollToTop />
          <Navigation />
        </ChromeGate>
        <Outlet />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

function RootErrorComponent({ error, reset }: ErrorComponentProps) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}
