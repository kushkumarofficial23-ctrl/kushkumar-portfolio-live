import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import appCss from "../styles.css?url";
import { Toaster } from "../components/ui/sonner";

const PROFESSIONAL_SERVICE_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://kushkumar.online/#studio",
  name: "Kush Kumar — Performance Creative Studio",
  url: "https://kushkumar.online/",
  description:
    "Turn 2–3 existing product photos into 3 high-converting 9:16 commercial video ads in 48 hours. A Jaipur performance creative studio for founder-led D2C brands.",
  founder: {
    "@type": "Person",
    name: "Kush Kumar",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    addressCountry: "IN",
  },
  areaServed: "Worldwide",
  telephone: "+91-78510-63316",
  email: "kushkumarofficial06@gmail.com",
  priceRange: "₹2,999–₹29,999",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Performance Creative Packages",
    itemListElement: [
      {
        "@type": "Offer",
        name: "48-Hour 3-Ad Validation Batch",
        price: "2999",
        priceCurrency: "INR",
        description:
          "3 custom 9:16 vertical commercial video ads with 3 distinct opening hooks, delivered within 48 hours from 2–3 existing product photos.",
      },
      {
        "@type": "Offer",
        name: "Starter Creative Testing Sprint",
        price: "14999",
        priceCurrency: "INR",
        description:
          "2 complete hero video concepts with 4 modular hook variations and a 4-plate product still set, delivered within 48–72 hours.",
      },
      {
        "@type": "Offer",
        name: "Monthly Performance Creative Retainer",
        price: "29999",
        priceCurrency: "INR",
        description:
          "15 custom 9:16 commercial video ads each month with weekly opening-hook refreshes and priority 48-hour turnaround.",
      },
    ],
  },
};

const FAQ_PAGE_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://kushkumar.online/#faq",
  mainEntity: [
    {
      "@type": "Question",
      name: "Do I need to courier product samples?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Clear website or phone photos of your product are enough to get started.",
      },
    },
    {
      "@type": "Question",
      name: "Will my packaging, logo, fabric border, or stone setting change?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your references guide the work. We keep the exact product details in focus and review them before delivery.",
      },
    },
    {
      "@type": "Question",
      name: "How does the ₹2,999 48-hour batch work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Share photos of one hero product. We shape three opening angles, produce three vertical video ads, and deliver the first pass within 48 hours.",
      },
    },
    {
      "@type": "Question",
      name: "Can you make ads in Hindi, Marathi, Hinglish, or English?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Script and voice direction can be shaped for English, Hindi, Hinglish, or Marathi audiences.",
      },
    },
    {
      "@type": "Question",
      name: "Are revisions included?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The validation batch includes a focused revision pass for pacing, captions, voice direction, or the opening framing.",
      },
    },
  ],
};

function serializeJsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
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

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: "Kush Kumar — Performance Creative Studio",
      },
      {
        name: "description",
        content:
          "Turn your existing studio photos into 3 high-converting 9:16 video ads in 48 hours. 100% real product lock, zero inventory shipping, from ₹2,999.",
      },
      { name: "robots", content: "index, follow" },
      { name: "author", content: "Kush Kumar" },
      {
        property: "og:site_name",
        content: "Kush Kumar — Performance Creative Studio",
      },
      { property: "og:url", content: "https://kushkumar.online/" },
      {
        property: "og:title",
        content: "Kush Kumar — Performance Creative Studio",
      },
      {
        property: "og:description",
        content:
          "3 scroll-stopping 9:16 commercial video ads from your existing studio photos — delivered in 48 hours with 100% real product fidelity.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "icon", href: "data:," },
      { rel: "canonical", href: "https://kushkumar.online/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
    scripts: [
      { type: "application/ld+json", children: serializeJsonLd(PROFESSIONAL_SERVICE_LD) },
      { type: "application/ld+json", children: serializeJsonLd(FAQ_PAGE_LD) },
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
      <body>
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
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <Toaster position="top-center" />
    </QueryClientProvider>
  );
}

