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
  name: "Kush Kumar | Performance Creative Studio",
  url: "https://kushkumar.online/",
  description:
    "Turn existing product photos into high-converting 9:16 commercial video ads and studio product & campaign images within 24 hours, at lower cost than regular shoots. A Jaipur performance creative studio for founder-led D2C brands.",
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
  priceRange: "₹99–₹29,999 / $5–$799",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Video Ads & Product Photography Packages",
    itemListElement: [
      {
        "@type": "Offer",
        name: "24-Hour 3-Ad Video Validation Batch",
        price: "2999",
        priceCurrency: "INR",
        priceSpecification: [
          { "@type": "UnitPriceSpecification", price: "2999", priceCurrency: "INR" },
          { "@type": "UnitPriceSpecification", price: "149", priceCurrency: "USD" },
        ],
        description:
          "3 custom 9:16 vertical commercial video ads with 3 distinct opening hooks, delivered within 24 hours from 2 to 3 existing product photos (₹2,999 India / $149 International).",
      },
      {
        "@type": "Offer",
        name: "Starter Creative Testing Sprint",
        price: "14999",
        priceCurrency: "INR",
        priceSpecification: [
          { "@type": "UnitPriceSpecification", price: "14999", priceCurrency: "INR" },
          { "@type": "UnitPriceSpecification", price: "349", priceCurrency: "USD" },
        ],
        description:
          "2 complete hero video concepts with 4 modular hook variations and a 4-plate product still set, delivered within 24 to 36 hours (₹14,999 India / $349 International).",
      },
      {
        "@type": "Offer",
        name: "Monthly Performance Creative Retainer",
        price: "29999",
        priceCurrency: "INR",
        priceSpecification: [
          { "@type": "UnitPriceSpecification", price: "29999", priceCurrency: "INR" },
          { "@type": "UnitPriceSpecification", price: "799", priceCurrency: "USD" },
        ],
        description:
          "15 custom 9:16 commercial video ads each month with weekly opening-hook refreshes and priority 24-hour turnaround (₹29,999/mo India / $799/mo International).",
      },
      {
        "@type": "Offer",
        name: "Single / Per-Image Studio Shoot",
        price: "99",
        priceCurrency: "INR",
        priceSpecification: [
          {
            "@type": "UnitPriceSpecification",
            price: "99",
            priceCurrency: "INR",
            unitText: "image",
          },
          {
            "@type": "UnitPriceSpecification",
            price: "5",
            priceCurrency: "USD",
            unitText: "image",
          },
        ],
        description:
          "Studio product or campaign still built from your existing product photo with locked packaging, fabric, and stone fidelity at ₹99 / $5 per image within 24 hours.",
      },
      {
        "@type": "Offer",
        name: "10-15 Image Campaign Pack",
        price: "799",
        priceCurrency: "INR",
        priceSpecification: [
          { "@type": "UnitPriceSpecification", price: "799", priceCurrency: "INR" },
          { "@type": "UnitPriceSpecification", price: "45", priceCurrency: "USD" },
        ],
        description:
          "Cohesive 10 to 15 studio product and lifestyle campaign photographs delivered within 24 hours (₹799–₹1,199 India / $45–$65 International).",
      },
      {
        "@type": "Offer",
        name: "Video + Image Custom Combo",
        description:
          "Custom multi-SKU package combining 9:16 commercial video ads and studio product/campaign images delivered within 24 hours.",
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
        text: "No. Clear website or phone photos of your product are enough to produce both 9:16 video ads and studio campaign photography.",
      },
    },
    {
      "@type": "Question",
      name: "Will my packaging, logo, fabric border, or stone setting change?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your references guide the work. We keep the exact product details in focus across every video frame and campaign image, and review them before delivery.",
      },
    },
    {
      "@type": "Question",
      name: "How does the 24-hour video and image ad delivery work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Share photos of one hero product. 3-ad 9:16 video validation starts at ₹2,999 ($149), single product images are ₹99 ($5) per image, and 10 to 15 image campaign packs are ₹799–₹1,199 ($45–$65), with first delivery within 24 hours.",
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
        text: "Every 24-hour video and campaign image order includes a focused revision pass for pacing, captions, voice direction, framing, or styling.",
      },
    },
  ],
};

function serializeJsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function NotFoundComponent() {
  return (
    <main
      id="main-content"
      className="flex min-h-dvh items-center justify-center bg-paper px-6 text-ink"
    >
      <div className="studio-well max-w-md p-10 text-center">
        <h1 className="mx-auto font-display text-display text-ink">404</h1>
        <h2 className="mt-4 font-display text-title text-ink">Page Not Found</h2>
        <p className="mt-3 text-sm text-[var(--color-muted)]">
          The page you’re looking for doesn’t exist or has been moved.
        </p>
        <div className="mt-6 flex justify-center">
          <Link to="/" className="btn btn--primary">
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <main
      id="main-content"
      className="flex min-h-dvh items-center justify-center bg-paper px-6 text-ink"
    >
      <div className="studio-well max-w-md p-10 text-center">
        <h1 className="mx-auto font-display text-display-s text-ink">This Page Didn’t Load</h1>
        <p className="mt-3 text-sm text-[var(--color-muted)]">
          Something went wrong on our end. Try refreshing or return home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn btn--primary"
          >
            Try again
          </button>
          <a href="/" className="btn btn--secondary">
            Go home
          </a>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: "Kush Kumar | Performance Creative Studio",
      },
      {
        name: "description",
        content:
          "Turn existing product photos into 9:16 commercial video ads and studio product & campaign images within 24 hours. Video batches from ₹2,999 ($149) and product images from ₹99 ($5/image).",
      },
      { name: "robots", content: "index, follow" },
      { name: "author", content: "Kush Kumar" },
      {
        property: "og:site_name",
        content: "Kush Kumar | Performance Creative Studio",
      },
      { property: "og:url", content: "https://kushkumar.online/" },
      {
        property: "og:title",
        content: "Kush Kumar | Performance Creative Studio",
      },
      {
        property: "og:description",
        content:
          "9:16 commercial video ads and studio product & campaign photography from your existing photos, delivered within 24 hours at lower cost than regular shoots with real product fidelity.",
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
        href: "https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Geist:wght@400;500&family=Geist+Mono:wght@400&display=swap",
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
    <html lang="en" className="overflow-x-clip">
      <head>
        <HeadContent />
      </head>
      <body className="overflow-x-clip">
        <a className="skip" href="#main-content">
          Skip to content
        </a>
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
      <Toaster
        position="top-center"
        theme="dark"
        toastOptions={{
          classNames: {
            toast: "bg-card text-foreground border-border shadow-card",
            description: "text-muted-foreground",
            actionButton: "bg-primary text-primary-foreground",
            cancelButton: "bg-secondary text-secondary-foreground",
          },
        }}
      />
    </QueryClientProvider>
  );
}
