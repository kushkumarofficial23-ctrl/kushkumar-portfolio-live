import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";

import kundanSilver from "@/assets/kundan_silver.jpg";
import sareeHeritage from "@/assets/saree_heritage.jpg";
import skinCloseup from "@/assets/skin_closeup.jpg";
import {
  OutcomeSwitcher3D,
  Reveal,
  ScrollSpine,
  StudioStage3D,
  type OutcomeStage,
  type StudioStagePlate,
} from "@/components/portfolio/motion";
import {
  ImageGalleryCard,
  ImageLightbox,
  NextProjectCard,
  VideoCard,
} from "@/components/portfolio/VideoCard";
import { IMAGE_FILTERS, IMAGE_PORTFOLIO, type ImageFilterCategory } from "@/data/imagePortfolio";
import { CREATOR_STORIES, FILTERS, HERO_SHOWCASE, WORK } from "@/data/portfolio-ads";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Kush Kumar | Performance Creative Studio" },
      {
        name: "description",
        content:
          "Turn 2 to 3 existing product photos into 9:16 commercial video ads and studio product photography within 24 hours, without shipping products.",
      },
      { name: "robots", content: "index, follow" },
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
          "A founder-led Jaipur studio turning existing product photography into vertical commercial video ads and campaign stills within 24 hours.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://kushkumar.online/" }],
  }),
});

const INITIAL_VISIBLE_ADS = 6;

const VIDEO_WORK = WORK.filter((item) => item.media !== "image");

const HERO_PLATES: StudioStagePlate[] = [
  {
    src: skinCloseup,
    alt: "Skincare serum close-up reference photo",
    label: "Skincare",
  },
  {
    src: sareeHeritage,
    alt: "Indigo block-print saree reference photo",
    label: "Saree",
  },
  {
    src: kundanSilver,
    alt: "Bridal kundan jewellery reference photo",
    label: "Jewellery",
  },
];

const OUTCOME_STAGES: OutcomeStage[] = [
  {
    id: "reference-lock",
    step: "01 Reference lock",
    title: "Packaging, weave, and stone fidelity locked",
    summary:
      "We work from 2 to 3 existing product photos so labels, embroidery, and kundan settings stay authentic across video ads and campaign stills.",
    proof:
      "Verified across 8 D2C categories including ethnic wear, jewellery, skincare, attar, incense, and specialty food.",
    outcome:
      "Zero couriers, zero sample loss, and visual proof reviewed with you before final delivery.",
    imageSrc: skinCloseup,
    imageAlt: "Skincare campaign keyframe preserving real texture and label typography",
  },
  {
    id: "three-hooks",
    step: "02 Video hooks & studio stills",
    title: "Three video openings plus campaign photography",
    summary:
      "Each cut pairs a distinct opening angle with close product proof and captions, alongside high-res catalog and editorial stills.",
    proof: `${VIDEO_WORK.length} vertical 9:16 commercials, 1 featured hero stage film, and a scalable product photography gallery.`,
    outcome:
      "Launch Meta Reels, YouTube Shorts, and catalog feeds together instead of waiting on one single shoot edit.",
    imageSrc: sareeHeritage,
    imageAlt: "Indigo block-print cotton saree still showing accurate motif detail",
  },
  {
    id: "delivery-24h",
    step: "03 24-hour delivery at lower shoot cost",
    title: "Finished ads and images within 24 hours",
    summary:
      "Produced directly from existing product photography without booking shoot sets, stylists, or waiting weeks.",
    proof: "A fraction of physical studio shoot days or monthly creative agency retainers.",
    outcome:
      "Consistent creative testing velocity for founder-led brands without studio production delays.",
    imageSrc: kundanSilver,
    imageAlt: "Heritage kundan jewellery campaign still with sharp stone detail",
  },
];

const WORKFLOW = [
  ["01", "Share Existing Photos", "Send 2 to 3 product photos and your brand or SKU link."],
  [
    "02",
    "Align Hooks & Stills",
    "We align on audience, language, video hooks, or image shot style.",
  ],
  [
    "03",
    "Receive Assets In 24h",
    "Your custom 9:16 video ads or studio product images arrive within 24 hours with a revision pass.",
  ],
] as const;

type Currency = "INR" | "USD";
type PricingTab = "video" | "images" | "combos";
type PackageKey =
  "" | "single-image" | "image-pack" | "combo" | "validation" | "sprint" | "retainer" | "custom";

interface PricingTier {
  key: Exclude<PackageKey, "">;
  name: string;
  popular?: boolean;
  price: Record<Currency, string>;
  note: string;
  features: string[];
  cta: string;
}

const PRICING_TABS: { id: PricingTab; label: string }[] = [
  { id: "video", label: "Video Ads" },
  { id: "images", label: "Product Images" },
  { id: "combos", label: "Video + Image Combos" },
];

const VIDEO_TIERS: PricingTier[] = [
  {
    key: "validation",
    name: "Video Validation Batch",
    popular: true,
    price: { INR: "₹2,999", USD: "$149" },
    note: "3 custom 9:16 ads in 24 hours",
    features: [
      "3 custom 9:16 video ads with 3 distinct hooks",
      "24-hour first delivery without shipping stock",
      "platformLine",
    ],
    cta: "Start 24-Hour Ads",
  },
  {
    key: "sprint",
    name: "Starter Testing Sprint",
    popular: false,
    price: { INR: "₹14,999", USD: "$349" },
    note: "2 hero films, 6 video cuts",
    features: [
      "6 custom 9:16 cuts in Hindi or English",
      "4 studio product still plates included",
      "24 to 36 hour priority delivery",
    ],
    cta: "Choose Starter Sprint",
  },
  {
    key: "retainer",
    name: "Monthly Creative Retainer",
    popular: false,
    price: { INR: "₹29,999/mo", USD: "$799/mo" },
    note: "15 vertical video ads monthly",
    features: [
      "Weekly opening-hook refreshes and testing",
      "Priority 24-hour campaign launch ads",
      "Direct creative collaboration with Kush",
    ],
    cta: "Discuss Retainer",
  },
];

const IMAGE_TIERS: PricingTier[] = [
  {
    key: "single-image",
    name: "Single / Per-Image Shoot",
    popular: false,
    price: { INR: "₹99 / image", USD: "$5 / image" },
    note: "Test a single SKU before scaling",
    features: [
      "1 studio-grade product or lifestyle image",
      "Exact packaging, weave, and stone detail lock",
      "24-hour delivery from 1 phone or catalog photo",
      "High-res export ready for Shopify, Amazon & Meta",
    ],
    cta: "Order Test Images",
  },
  {
    key: "image-pack",
    name: "10-15 Image Campaign Pack",
    popular: true,
    price: {
      INR: "Starting at ₹799 (10 images) / ₹1,199 (15 images)",
      USD: "Starting at $45 (10 images) / $65 (15 images)",
    },
    note: "Complete multi-angle still campaign",
    features: [
      "10 or 15 cohesive e-commerce & lifestyle images",
      "Consistent studio lighting across props and angles",
      "4:5 feed, 1:1 catalog, and 9:16 story crops",
      "24-hour delivery with 1 focused revision pass",
    ],
    cta: "Book Image Pack",
  },
  {
    key: "custom",
    name: "Custom Combo & Multi-SKU Package",
    popular: false,
    price: { INR: "Custom Pricing", USD: "Custom Pricing" },
    note: "Built around your exact SKU catalog",
    features: [
      "Scoped to your exact SKU count and shot list",
      "Mix catalog plates, on-model looks, and festive sets",
      "Unified brand color grade across every image",
      "Priority 24-hour milestone delivery schedule",
    ],
    cta: "Get Custom Quote",
  },
];

const COMBO_TIERS: PricingTier[] = [
  {
    key: "combo",
    name: "Launch Duo: 3 Video Ads + 10 Images",
    popular: false,
    price: { INR: "₹3,699", USD: "$185" },
    note: "Complete hero SKU kit in 24 hours",
    features: [
      "3 custom 9:16 video ads with 3 opening hooks",
      "10 cohesive studio product & lifestyle images",
      "Matched color and visual identity across formats",
      "Zero product couriers required",
    ],
    cta: "Select Launch Duo",
  },
  {
    key: "combo",
    name: "Growth Suite: 6 Video Ads + 15 Images",
    popular: true,
    price: { INR: "₹15,999", USD: "$399" },
    note: "Full-funnel Reels and catalog creative suite",
    features: [
      "6 vertical video ads across 2 hero concepts",
      "15 catalog, editorial, and lookbook stills",
      "Hindi, Hinglish, Marathi, or English direction",
      "24 to 36 hour priority turnaround",
    ],
    cta: "Book Growth Suite",
  },
  {
    key: "custom",
    name: "Custom Multi-SKU Studio Combo",
    popular: false,
    price: { INR: "Custom Pricing", USD: "Custom Pricing" },
    note: "Flexible video and image volume at scale",
    features: [
      "Mix vertical reels and photo packs across SKUs",
      "Built for festive drops and collection launches",
      "Direct creative planning with Kush",
      "Pricing adjusted to your exact shot requirements",
    ],
    cta: "Get Custom Quote",
  },
];

const WHATSAPP = "https://wa.me/917851063316";
const EMAIL = "kushkumarofficial06@gmail.com";
const PHONE_DISPLAY = "+91 78510 63316";
const PHONE_TEL = "tel:+917851063316";

const NAV_LINKS = [
  ["Video Ads", "#work"],
  ["Product Images", "#static-ads"],
  ["Featured Edits", "#stories"],
  ["Outcomes", "#outcomes"],
  ["Pricing", "#pricing"],
  ["Contact", "#contact"],
] as const;

const PACKAGE_LABELS: Record<Exclude<PackageKey, "">, Record<Currency, string>> = {
  "single-image": {
    INR: "Single / Per-Image Shoot (₹99/image)",
    USD: "Single / Per-Image Shoot ($5/image)",
  },
  "image-pack": {
    INR: "10-15 Image Campaign Pack (₹799-₹1,199)",
    USD: "10-15 Image Campaign Pack ($45-$65)",
  },
  combo: {
    INR: "Video + Image Custom Combo",
    USD: "Video + Image Custom Combo",
  },
  validation: {
    INR: "3-Ad Validation Batch (₹2,999)",
    USD: "3-Ad Validation Batch ($149)",
  },
  sprint: {
    INR: "Starter Creative Testing Sprint (₹14,999)",
    USD: "Starter Creative Testing Sprint ($349)",
  },
  retainer: {
    INR: "Monthly Creative Retainer (₹29,999/mo)",
    USD: "Monthly Creative Retainer ($799/mo)",
  },
  custom: {
    INR: "Custom Multi-SKU Catalog / Festive Campaign",
    USD: "Custom Multi-SKU Catalog / Festive Campaign",
  },
};

function Index() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [showAll, setShowAll] = useState(false);
  const [imageFilter, setImageFilter] = useState<ImageFilterCategory>("All");
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  const [currency, setCurrency] = useState<Currency>("INR");
  const [pricingTab, setPricingTab] = useState<PricingTab>("video");
  const [selectedPackage, setSelectedPackage] = useState<PackageKey>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqs, setOpenFaqs] = useState<Record<number, boolean>>({});
  const [submittedBrief, setSubmittedBrief] = useState<{
    waUrl: string;
    mailUrl: string;
  } | null>(null);

  const filtered = useMemo(
    () => (filter === "All" ? VIDEO_WORK : VIDEO_WORK.filter((w) => w.category === filter)),
    [filter],
  );

  const visible = useMemo(
    () => (filter === "All" && !showAll ? filtered.slice(0, INITIAL_VISIBLE_ADS) : filtered),
    [filter, filtered, showAll],
  );

  const showNextVideoSlot = filter !== "All" || showAll;

  const filteredImages = useMemo(
    () =>
      imageFilter === "All"
        ? IMAGE_PORTFOLIO
        : IMAGE_PORTFOLIO.filter((item) => item.category === imageFilter),
    [imageFilter],
  );

  const activeTiers = useMemo(() => {
    if (pricingTab === "images") return IMAGE_TIERS;
    if (pricingTab === "combos") return COMBO_TIERS;
    return VIDEO_TIERS;
  }, [pricingTab]);

  const comparison = useMemo(
    () => ({
      columns: ["Compare", "Physical Studio", "Agency", "Kush Kumar Studio"],
      rows: [
        [
          "Cost",
          currency === "INR" ? "₹40,000 to ₹80,000/day" : "$500 to $1,500/day",
          currency === "INR" ? "₹30,000+/mo retainer" : "$1,000+/mo retainer",
          currency === "INR" ? "₹99/img or ₹2,999 video start" : "$5/img or $149 video start",
        ],
        [
          "Output",
          "Stills or one slow cut",
          "Fixed template reels",
          "3 vertical ads + studio stills",
        ],
        ["Speed", "2 to 3 weeks", "10 to 14 days", "24 hours from photos"],
        ["Details", "One physical setup", "Generic template crops", "Fabric, stone, label locked"],
        ["Contact", "Photographer handoff", "Account relay", "Direct with Kush"],
      ],
    }),
    [currency],
  );

  const faqs = useMemo(
    () =>
      [
        [
          "Do I need to courier product samples?",
          "No. Clear website or phone photos of your product are enough to produce both 9:16 video ads and studio product photography.",
        ],
        [
          "Will my packaging, logo, fabric border, or stone setting change?",
          "Your references guide every frame. We lock exact product details and review them with you before final delivery.",
        ],
        [
          "How does the 24-hour ad delivery work?",
          `Share 2 to 3 photos of one hero product. Starting at ${currency === "INR" ? "₹2,999" : "$149"}, we shape three opening hooks, produce three 9:16 video ads, and deliver within 24 hours for less than a physical shoot.`,
        ],
        [
          "Can you make ads in Hindi, Marathi, Hinglish, or English?",
          "Yes. Script and voice direction can be produced for English, Hindi, Hinglish, or Marathi audiences.",
        ],
        [
          "Are revisions included?",
          "Every 24-hour order includes a focused revision pass on pacing, captions, voice direction, lighting, or opening framing.",
        ],
      ] as const,
    [currency],
  );

  function selectPackage(pkg: Exclude<PackageKey, "">) {
    setSelectedPackage(pkg);
  }

  function handleSelectAndScroll(pkg: Exclude<PackageKey, "">) {
    setSelectedPackage(pkg);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function toggleFaq(index: number) {
    setOpenFaqs((prev) => ({ ...prev, [index]: !prev[index] }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const link = String(data.get("link") ?? "").trim();
    const goal = String(data.get("goal") ?? "").trim();
    const pkgKey = (String(data.get("budget") ?? "") || "custom") as Exclude<PackageKey, "">;
    const packageLabel = PACKAGE_LABELS[pkgKey]?.[currency] ?? pkgKey;

    const message = [
      "Hi Kush, I would like to start a 24-hour creative production project.",
      `Name: ${name}`,
      `Brand / Product: ${link}`,
      `Package: ${packageLabel}`,
      `Goal: ${goal}`,
    ].join("\n");

    const waUrl = `${WHATSAPP}?text=${encodeURIComponent(message)}`;
    const mailUrl = `mailto:${EMAIL}?subject=${encodeURIComponent(`Project Brief: ${name}`)}&body=${encodeURIComponent(message)}`;
    setSubmittedBrief({ waUrl, mailUrl });
    window.open(waUrl, "_blank", "noopener,noreferrer");
    form.reset();
  }

  return (
    <div className="editorial-page min-h-dvh">
      <ScrollSpine />

      <header
        className="sticky top-0 z-[var(--z-sticky-nav)] border-b"
        style={{
          backgroundColor: "var(--color-paper)",
          borderColor: "var(--color-rule)",
        }}
      >
        <div className="container flex min-h-16 items-center justify-between gap-4">
          <a
            href="#top"
            aria-label="Kush Kumar home"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap"
          >
            <span
              className="text-2xl leading-none"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-ink)",
              }}
            >
              Kush Kumar
            </span>
          </a>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 text-[0.875rem] lg:flex"
            style={{ color: "var(--color-ink-2)" }}
          >
            {NAV_LINKS.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="inline-flex min-h-[44px] items-center whitespace-nowrap transition-colors duration-150 hover:text-[var(--color-accent)]"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <div
              role="group"
              aria-label="Select pricing currency"
              className="inline-flex items-center border p-0.5"
              style={{
                borderColor: "var(--color-rule)",
                borderRadius: "var(--radius-pill)",
                backgroundColor: "var(--color-paper-2)",
              }}
            >
              {(["INR", "USD"] as Currency[]).map((c, idx) => {
                const active = currency === c;
                return (
                  <span key={c} className="inline-flex items-center">
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className="px-0.5 text-[0.8125rem]"
                        style={{ color: "var(--color-rule-2)" }}
                      >
                        |
                      </span>
                    )}
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCurrency(c)}
                      className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap px-3 text-[0.8125rem] font-medium transition-colors duration-150"
                      style={{
                        borderRadius: "var(--radius-pill)",
                        backgroundColor: active ? "var(--color-paper-3)" : "transparent",
                        color: active ? "var(--color-accent)" : "var(--color-muted)",
                      }}
                    >
                      {c}
                    </button>
                  </span>
                );
              })}
            </div>

            <a
              href="#contact"
              onClick={() => selectPackage("validation")}
              className="btn btn--secondary hidden sm:inline-flex"
            >
              Start 24-Hour Ads
            </a>

            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border lg:hidden"
              style={{
                borderColor: "var(--color-rule-2)",
                borderRadius: "var(--radius-pill)",
                color: "var(--color-ink)",
              }}
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t px-4 py-3 lg:hidden"
            style={{
              backgroundColor: "var(--color-paper-2)",
              borderColor: "var(--color-rule)",
            }}
          >
            <div className="flex flex-wrap gap-3">
              {NAV_LINKS.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-[44px] items-center whitespace-nowrap px-3 text-[0.875rem]"
                  style={{ color: "var(--color-ink-2)" }}
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main id="main-content">
        <section
          id="top"
          className="scroll-mt-24 flex min-h-[min(calc(100dvh-65px),800px)] items-center py-4 lg:py-6"
        >
          <div className="container grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,490px)] lg:gap-12">
            <div className="min-w-0">
              <h1 style={{ color: "var(--color-ink)" }}>
                <span className="verb">Turn</span> Product Photos Into High-Converting Video Ads
                &amp; Campaign Stills.
              </h1>

              <p className="lead mt-3.5">
                Get 9:16 commercial video ads and studio product or campaign images delivered within
                24 hours without shipping products, for less than regular studio shoots.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  onClick={() => selectPackage("validation")}
                  className="btn btn--primary"
                >
                  Start 24-Hour Ads
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn btn--secondary">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Kush
                </a>

                <a
                  href="#work"
                  className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-2 text-[0.875rem] font-medium transition-colors duration-150 hover:text-[var(--color-accent)]"
                  style={{ color: "var(--color-ink-2)" }}
                >
                  Watch Reels
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <dl
                className="mt-6 grid max-w-lg grid-cols-3 border-t pt-4"
                style={{ borderColor: "var(--color-rule)" }}
              >
                <div className="pr-4">
                  <dt
                    className="text-[1.5rem] leading-none num"
                    style={{
                      fontFamily: "var(--font-outlier)",
                      color: "var(--color-accent)",
                    }}
                  >
                    24h
                  </dt>
                  <dd
                    className="mt-1.5 text-[0.8125rem] leading-snug"
                    style={{ color: "var(--color-muted)" }}
                  >
                    First delivery
                  </dd>
                </div>
                <div className="border-l px-4" style={{ borderColor: "var(--color-rule)" }}>
                  <dt className="inline-flex items-baseline gap-1.5 text-[1.5rem] leading-none">
                    <span
                      className="num"
                      style={{
                        fontFamily: "var(--font-outlier)",
                        color: "var(--color-ink)",
                      }}
                    >
                      3
                    </span>
                    <span
                      className="text-[1.125rem] font-medium"
                      style={{
                        fontFamily: "var(--font-body)",
                        color: "var(--color-ink)",
                      }}
                    >
                      hooks
                    </span>
                  </dt>
                  <dd
                    className="mt-1.5 text-[0.8125rem] leading-snug"
                    style={{ color: "var(--color-muted)" }}
                  >
                    Per SKU campaign
                  </dd>
                </div>
                <div className="border-l pl-4" style={{ borderColor: "var(--color-rule)" }}>
                  <dt
                    className="text-[1.5rem] leading-none num"
                    style={{
                      fontFamily: "var(--font-outlier)",
                      color: "var(--color-ink)",
                    }}
                  >
                    0
                  </dt>
                  <dd
                    className="mt-1.5 text-[0.8125rem] leading-snug"
                    style={{ color: "var(--color-muted)" }}
                  >
                    Samples mailed
                  </dd>
                </div>
              </dl>
            </div>

            <figure className="hero-visual m-0 w-full min-w-0">
              <StudioStage3D
                videoSrc={HERO_SHOWCASE.src}
                posterSrc={HERO_SHOWCASE.poster}
                title={HERO_SHOWCASE.title}
                plates={HERO_PLATES}
              />
            </figure>
          </div>
        </section>

        <section
          id="work"
          className="hairline-top scroll-mt-24"
          style={{ paddingBlock: "var(--section-gap)" }}
        >
          <div className="container">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2 style={{ color: "var(--color-ink)" }}>Vertical Video Ads Built From Photos</h2>
                <p className="lead mt-3">
                  Select a product category and press play on real 9:16 commercials.
                </p>
              </div>
              <a
                href="#static-ads"
                className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap text-[0.875rem] font-medium transition-colors duration-150 hover:text-[var(--color-accent)]"
                style={{ color: "var(--color-ink-2)" }}
              >
                Product &amp; Campaign Photography
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div
              role="group"
              aria-label="Filter video ads by category"
              className="mt-8 flex flex-wrap gap-2"
            >
              {FILTERS.map((f) => {
                const active = filter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(f)}
                    className="inline-flex min-h-[44px] max-h-[52px] items-center justify-center whitespace-nowrap border px-4 text-[0.875rem] font-medium transition-colors duration-150"
                    style={{
                      borderRadius: "var(--radius-pill)",
                      backgroundColor: active ? "var(--color-accent)" : "var(--color-paper-2)",
                      borderColor: active ? "var(--color-accent)" : "var(--color-rule)",
                      color: active ? "var(--color-accent-ink)" : "var(--color-ink-2)",
                    }}
                  >
                    {f}
                  </button>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-6">
              {visible.map((w) => (
                <div
                  key={w.title}
                  className="flex w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                >
                  <VideoCard item={w} className="w-full" />
                </div>
              ))}
              {showNextVideoSlot && (
                <div className="flex w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                  <NextProjectCard
                    onSelect={() => handleSelectAndScroll("validation")}
                    className="w-full"
                  />
                </div>
              )}
            </div>

            {filter === "All" && filtered.length > INITIAL_VISIBLE_ADS && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="btn btn--secondary"
                >
                  {showAll
                    ? `Show Featured ${INITIAL_VISIBLE_ADS} Video Ads`
                    : `Show All ${filtered.length} Video Ads`}
                </button>
              </div>
            )}
          </div>
        </section>

        <section
          id="static-ads"
          className="studio-band scroll-mt-24"
          style={{ paddingBlock: "var(--section-gap-s)" }}
        >
          <div className="container">
            <div>
              <h2 style={{ color: "var(--color-ink)" }}>Product &amp; Campaign Photography</h2>
              <p className="lead mt-3">
                High-resolution e-commerce catalog plates, editorial lifestyle scenes, and on-model
                campaign stills delivered from your product photos.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter product photography by style"
              className="mt-8 flex flex-wrap gap-2"
            >
              {IMAGE_FILTERS.map((category) => {
                const active = imageFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setImageFilter(category);
                      setActiveLightboxIndex(null);
                    }}
                    className="inline-flex min-h-[44px] max-h-[52px] items-center justify-center whitespace-nowrap border px-4 text-[0.875rem] font-medium transition-colors duration-150"
                    style={{
                      borderRadius: "var(--radius-pill)",
                      backgroundColor: active ? "var(--color-accent)" : "var(--color-paper)",
                      borderColor: active ? "var(--color-accent)" : "var(--color-rule)",
                      color: active ? "var(--color-accent-ink)" : "var(--color-ink-2)",
                    }}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-6">
              {filteredImages.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                >
                  <ImageGalleryCard
                    item={item}
                    className="w-full"
                    onZoom={() => setActiveLightboxIndex(idx)}
                    onPlaceholderSelect={() => handleSelectAndScroll("image-pack")}
                  />
                </div>
              ))}
            </div>

            <ImageLightbox
              items={filteredImages}
              activeIndex={activeLightboxIndex}
              onClose={() => setActiveLightboxIndex(null)}
              onSelectIndex={setActiveLightboxIndex}
            />
          </div>
        </section>

        <section
          id="stories"
          className="scroll-mt-24"
          style={{ paddingBlock: "var(--section-gap)" }}
        >
          <div className="container">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 style={{ color: "var(--color-ink)" }}>Featured Voice-Led Edits</h2>
              <p className="lead">
                Selected spoken-hook and founder-pacing showcase edits from the main library, built
                for natural voice delivery and close product proof.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-6">
              {CREATOR_STORIES.map((item) => (
                <div
                  key={`story-${item.title}`}
                  className="flex w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                >
                  <VideoCard item={item} className="w-full" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="outcomes"
          className="hairline-top scroll-mt-24"
          style={{ paddingBlock: "var(--section-gap-l)" }}
        >
          <div className="container">
            <div className="mb-10">
              <h2 style={{ color: "var(--color-ink)" }}>What We Build In 24 Hours</h2>
              <p className="lead mt-3">
                Three custom openings and campaign stills per SKU within 24 hours, for less than
                regular studio shoots.
              </p>
            </div>

            <OutcomeSwitcher3D stages={OUTCOME_STAGES} />

            <ol
              id="services"
              className="scroll-mt-24 mt-32 grid gap-8 border-t pt-20 md:grid-cols-3"
              style={{ borderColor: "var(--color-rule)" }}
            >
              {WORKFLOW.map(([number, title, body]) => (
                <li key={number} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
                  <span
                    className="pt-1 text-[0.875rem] num"
                    style={{
                      fontFamily: "var(--font-outlier)",
                      color: "var(--color-accent)",
                    }}
                  >
                    {number}
                  </span>
                  <div className="min-w-0">
                    <h3 style={{ color: "var(--color-ink)" }}>{title}</h3>
                    <p
                      className="mt-2 text-[0.9375rem] leading-relaxed"
                      style={{ color: "var(--color-ink-2)" }}
                    >
                      {body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div
              id="why"
              className="scroll-mt-24 mt-36 border-t pt-20"
              style={{ borderColor: "var(--color-rule)" }}
            >
              <h2 className="mb-8" style={{ color: "var(--color-ink)" }}>
                Studio Shoot vs. Agency vs. Kush Kumar
              </h2>

              <div
                className="hidden overflow-x-auto border-y md:block"
                style={{ borderColor: "var(--color-rule)" }}
              >
                <table className="w-full text-left text-[0.9375rem]">
                  <thead>
                    <tr className="border-b" style={{ borderColor: "var(--color-rule)" }}>
                      {comparison.columns.map((col, i) => (
                        <th
                          key={col}
                          className="px-4 py-4 font-medium"
                          style={{
                            color: i === 3 ? "var(--color-accent)" : "var(--color-muted)",
                          }}
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.rows.map((row) => (
                      <tr
                        key={row[0]}
                        className="border-b last:border-0"
                        style={{ borderColor: "var(--color-rule)" }}
                      >
                        {row.map((cell, i) => (
                          <td
                            key={cell}
                            className="px-4 py-4 align-top leading-relaxed"
                            style={{
                              color: i === 0 || i === 3 ? "var(--color-ink)" : "var(--color-ink-2)",
                              fontWeight: i === 0 || i === 3 ? 500 : 400,
                            }}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-4 md:hidden">
                {comparison.rows.map((row) => (
                  <div key={row[0]} className="studio-well p-4">
                    <p className="text-base font-medium" style={{ color: "var(--color-ink)" }}>
                      {row[0]}
                    </p>
                    <dl className="mt-3 space-y-2 text-[0.875rem]">
                      <div className="flex justify-between gap-4">
                        <dt style={{ color: "var(--color-muted)" }}>{comparison.columns[1]}</dt>
                        <dd className="text-right" style={{ color: "var(--color-ink-2)" }}>
                          {row[1]}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt style={{ color: "var(--color-muted)" }}>{comparison.columns[2]}</dt>
                        <dd className="text-right" style={{ color: "var(--color-ink-2)" }}>
                          {row[2]}
                        </dd>
                      </div>
                      <div
                        className="flex justify-between gap-4 border-t pt-2"
                        style={{ borderColor: "var(--color-rule)" }}
                      >
                        <dt style={{ color: "var(--color-accent)" }}>{comparison.columns[3]}</dt>
                        <dd
                          className="text-right font-medium"
                          style={{ color: "var(--color-ink)" }}
                        >
                          {row[3]}
                        </dd>
                      </div>
                    </dl>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="founder"
          className="hairline-top scroll-mt-24"
          style={{ paddingBlock: "var(--section-gap-l)" }}
        >
          <div className="container grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
            <div>
              <h2 style={{ color: "var(--color-ink)" }}>
                “You Work Directly With Me, Not A Hand-Off.”
              </h2>
              <p className="mt-4 text-[0.9375rem]" style={{ color: "var(--color-muted)" }}>
                Jaipur, Rajasthan. Worldwide D2C.
              </p>
            </div>

            <div
              className="space-y-6 lg:border-l lg:pl-12"
              style={{ borderColor: "var(--color-rule)" }}
            >
              <p className="text-base leading-relaxed" style={{ color: "var(--color-ink-2)" }}>
                I’m Kush Kumar in Jaipur. Every 24-hour video ad and product photography order is
                shaped directly with you so ethnic wear, jewellery, skincare, attars, and food stay
                true to your stock without shoot spend.
              </p>

              <dl
                className="grid gap-4 border-t pt-5 sm:grid-cols-2"
                style={{ borderColor: "var(--color-rule)" }}
              >
                <div>
                  <dt className="text-[0.875rem] font-medium" style={{ color: "var(--color-ink)" }}>
                    Category proof
                  </dt>
                  <dd
                    className="mt-1 text-[0.875rem] leading-relaxed"
                    style={{ color: "var(--color-muted)" }}
                  >
                    8 D2C verticals built from catalog photos.
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.875rem] font-medium" style={{ color: "var(--color-ink)" }}>
                    Detail lock
                  </dt>
                  <dd
                    className="mt-1 text-[0.875rem] leading-relaxed"
                    style={{ color: "var(--color-muted)" }}
                  >
                    Labels, weave, and stone settings verified.
                  </dd>
                </div>
              </dl>

              <div
                className="flex flex-wrap gap-6 border-t pt-5 text-[0.9375rem]"
                style={{ borderColor: "var(--color-rule)" }}
              >
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent)]"
                  style={{ color: "var(--color-ink)" }}
                >
                  WhatsApp {PHONE_DISPLAY}
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[var(--color-accent)]"
                  style={{ color: "var(--color-ink)" }}
                >
                  {EMAIL}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          id="pricing"
          className="studio-band scroll-mt-24"
          style={{ paddingBlock: "var(--section-gap-l)" }}
        >
          <div className="container">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2 style={{ color: "var(--color-ink)" }}>Test First. Scale Second.</h2>
                <p className="lead mt-3">
                  Transparent packages for 9:16 video ads, studio product photography, or combined
                  campaign kits.
                </p>
              </div>

              <div
                role="group"
                aria-label="Select pricing currency"
                className="inline-flex items-center border p-1"
                style={{
                  borderColor: "var(--color-rule)",
                  borderRadius: "var(--radius-pill)",
                  backgroundColor: "var(--color-paper)",
                }}
              >
                {(["INR", "USD"] as Currency[]).map((c) => {
                  const active = currency === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCurrency(c)}
                      className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap px-4 text-[0.875rem] font-medium transition-colors duration-150"
                      style={{
                        borderRadius: "var(--radius-pill)",
                        backgroundColor: active ? "var(--color-paper-3)" : "transparent",
                        color: active ? "var(--color-accent)" : "var(--color-muted)",
                      }}
                    >
                      {c === "INR" ? "₹ India" : "$ International"}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Service pricing categories"
              className="mt-8 inline-flex flex-wrap items-center gap-2 border p-1.5"
              style={{
                borderColor: "var(--color-rule)",
                borderRadius: "var(--radius-card)",
                backgroundColor: "var(--color-paper)",
              }}
            >
              {PRICING_TABS.map((tab) => {
                const active = pricingTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`pricing-tab-${tab.id}`}
                    aria-selected={active}
                    aria-controls={`pricing-panel-${tab.id}`}
                    onClick={() => setPricingTab(tab.id)}
                    className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap px-4 text-[0.875rem] font-medium transition-colors duration-150"
                    style={{
                      borderRadius: "calc(var(--radius-card) - 2px)",
                      backgroundColor: active ? "var(--color-paper-3)" : "transparent",
                      color: active ? "var(--color-accent)" : "var(--color-ink-2)",
                      borderBottom: active
                        ? "2px solid var(--color-accent)"
                        : "2px solid transparent",
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              id={`pricing-panel-${pricingTab}`}
              role="tabpanel"
              aria-labelledby={`pricing-tab-${pricingTab}`}
              className="mt-8 grid gap-6 lg:grid-cols-3"
            >
              {activeTiers.map((tier, i) => (
                <Reveal key={`${pricingTab}-${tier.name}`} delay={i * 0.05}>
                  <article
                    className="flex h-full flex-col border p-6 sm:p-7"
                    style={{
                      backgroundColor: "var(--color-paper)",
                      borderColor: tier.popular ? "var(--color-accent)" : "var(--color-rule)",
                      borderRadius: "var(--radius-card)",
                    }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h3 style={{ color: "var(--color-ink)" }}>{tier.name}</h3>
                      {tier.popular && (
                        <span
                          className="inline-flex shrink-0 items-center px-2.5 py-1 text-[0.8125rem] font-medium leading-none whitespace-nowrap"
                          style={{
                            backgroundColor: "var(--color-accent)",
                            color: "var(--color-accent-ink)",
                            borderRadius: "var(--radius-pill)",
                          }}
                        >
                          Most Popular
                        </span>
                      )}
                    </div>

                    <p
                      className={
                        tier.price[currency].length > 18
                          ? "mt-4 text-[1.625rem] leading-tight num"
                          : "mt-4 text-[2.25rem] leading-none num"
                      }
                      style={{
                        fontFamily: "var(--font-display)",
                        color: "var(--color-accent)",
                      }}
                    >
                      {tier.price[currency]}
                    </p>

                    <p
                      className="mt-2 text-[0.8125rem] leading-snug"
                      style={{ color: "var(--color-muted)" }}
                    >
                      {tier.note}
                    </p>

                    <ul
                      className="mt-6 flex-1 space-y-2.5 border-t pt-5 text-[0.875rem]"
                      style={{
                        borderColor: "var(--color-rule)",
                        color: "var(--color-ink-2)",
                      }}
                    >
                      {tier.features.map((feature) => {
                        const text =
                          feature === "platformLine"
                            ? currency === "INR"
                              ? "Formatted for Meta Reels & YouTube Shorts"
                              : "Formatted for Meta Reels, Shorts & TikTok"
                            : feature;
                        return (
                          <li key={feature} className="leading-relaxed">
                            {text}
                          </li>
                        );
                      })}
                    </ul>

                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectAndScroll(tier.key);
                      }}
                      className={
                        tier.popular
                          ? "btn btn--primary mt-6 w-full"
                          : "btn btn--secondary mt-6 w-full"
                      }
                    >
                      {tier.cta}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>

            <p
              className="mx-auto mt-8 max-w-2xl text-center text-[0.9375rem] leading-relaxed"
              style={{ color: "var(--color-ink-2)" }}
            >
              Need a custom mix of Video Ads + Product Images? Pricing adjusts flexibly to your SKU
              count, angles, and campaign requirements.
            </p>
          </div>
        </section>

        <section
          id="faq"
          className="hairline-top scroll-mt-24"
          style={{ paddingBlock: "var(--section-gap)" }}
        >
          <div className="container grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <div>
              <h2 style={{ color: "var(--color-ink)" }}>Before We Begin.</h2>
            </div>

            <div className="divide-y border-y" style={{ borderColor: "var(--color-rule)" }}>
              {faqs.map(([question, answer], idx) => {
                const isOpen = Boolean(openFaqs[idx]);
                const panelId = `faq-answer-${idx}`;
                return (
                  <div key={question} className="py-3" style={{ borderColor: "var(--color-rule)" }}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(idx)}
                      className="flex min-h-[44px] w-full items-center justify-between gap-4 py-2 text-left font-medium transition-colors duration-150 hover:text-[var(--color-accent)]"
                      style={{ color: "var(--color-ink)" }}
                    >
                      <span>{question}</span>
                      <span
                        aria-hidden="true"
                        className="studio-faq-icon h-6 w-6 shrink-0 text-lg leading-none"
                        style={{
                          fontFamily: "var(--font-outlier)",
                          color: "var(--color-accent)",
                        }}
                      >
                        +
                      </span>
                    </button>
                    <div id={panelId} hidden={!isOpen}>
                      <p
                        className="pb-3 pt-1 max-w-2xl text-[0.9375rem] leading-relaxed"
                        style={{ color: "var(--color-ink-2)" }}
                      >
                        {answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="hairline-top scroll-mt-24"
          style={{ paddingBlock: "var(--section-gap-l)" }}
        >
          <div className="container grid gap-12 lg:grid-cols-2">
            <div>
              <h2 style={{ color: "var(--color-ink)" }}>Start Your 24-Hour Production</h2>
              <p className="lead mt-4">
                Share your SKU link and goal. Submitting opens WhatsApp with your selected package
                and brief filled in.
              </p>

              <div className="mt-8 divide-y border-y" style={{ borderColor: "var(--color-rule)" }}>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex min-h-12 items-center gap-3 py-3 text-[0.9375rem] transition-colors duration-150 hover:text-[var(--color-accent)]"
                  style={{ color: "var(--color-ink)" }}
                >
                  <Mail
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                    style={{ color: "var(--color-accent)" }}
                  />
                  {EMAIL}
                </a>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-12 items-center gap-3 py-3 text-[0.9375rem] transition-colors duration-150 hover:text-[var(--color-accent)]"
                  style={{ color: "var(--color-ink)" }}
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                    style={{ color: "var(--color-accent)" }}
                  />
                  WhatsApp {PHONE_DISPLAY}
                </a>
                <a
                  href={PHONE_TEL}
                  className="flex min-h-12 items-center gap-3 py-3 text-[0.9375rem] transition-colors duration-150 hover:text-[var(--color-accent)]"
                  style={{ color: "var(--color-ink)" }}
                >
                  <Phone
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                    style={{ color: "var(--color-accent)" }}
                  />
                  Call {PHONE_DISPLAY}
                </a>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 lg:border-l lg:pl-12"
              style={{ borderColor: "var(--color-rule)" }}
            >
              <label className="block">
                <span
                  className="block text-[0.875rem] font-medium"
                  style={{ color: "var(--color-ink-2)" }}
                >
                  Your name
                </span>
                <input
                  required
                  name="name"
                  autoComplete="name"
                  placeholder="Full name"
                  className="mt-1.5 w-full px-4 text-[0.9375rem]"
                />
              </label>

              <label className="block">
                <span
                  className="block text-[0.875rem] font-medium"
                  style={{ color: "var(--color-ink-2)" }}
                >
                  Brand or product link
                </span>
                <input
                  required
                  name="link"
                  autoComplete="url"
                  placeholder="Website or product URL"
                  className="mt-1.5 w-full px-4 text-[0.9375rem]"
                />
              </label>

              <label className="block">
                <span
                  className="block text-[0.875rem] font-medium"
                  style={{ color: "var(--color-ink-2)" }}
                >
                  What are you looking to make?
                </span>
                <textarea
                  required
                  name="goal"
                  rows={3}
                  placeholder="Video ads, product images, audience, and language"
                  className="mt-1.5 w-full px-4 py-3 text-[0.9375rem]"
                />
              </label>

              <label className="block">
                <span
                  className="block text-[0.875rem] font-medium"
                  style={{ color: "var(--color-ink-2)" }}
                >
                  Package
                </span>
                <select
                  required
                  name="budget"
                  value={selectedPackage}
                  onChange={(e) => setSelectedPackage(e.target.value as PackageKey)}
                  className="mt-1.5 w-full px-4 text-[0.9375rem]"
                >
                  <option value="" disabled>
                    Select a package
                  </option>
                  <option value="single-image">{PACKAGE_LABELS["single-image"][currency]}</option>
                  <option value="image-pack">{PACKAGE_LABELS["image-pack"][currency]}</option>
                  <option value="combo">{PACKAGE_LABELS.combo[currency]}</option>
                  <option value="validation">{PACKAGE_LABELS.validation[currency]}</option>
                  <option value="sprint">{PACKAGE_LABELS.sprint[currency]}</option>
                  <option value="retainer">{PACKAGE_LABELS.retainer[currency]}</option>
                  <option value="custom">{PACKAGE_LABELS.custom[currency]}</option>
                </select>
              </label>

              <button type="submit" className="btn btn--primary w-full">
                Send Brief via WhatsApp
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {submittedBrief && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-wrap items-center justify-between gap-3 border px-4 py-3 text-[0.875rem]"
                  style={{
                    backgroundColor: "var(--color-paper-2)",
                    borderColor: "var(--color-accent)",
                    borderRadius: "var(--radius-card)",
                    color: "var(--color-ink-2)",
                  }}
                >
                  <span>Your brief is ready to open in WhatsApp or email.</span>
                  <div className="flex gap-4">
                    <a
                      href={submittedBrief.waUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium underline"
                      style={{ color: "var(--color-accent)" }}
                    >
                      Open WhatsApp
                    </a>
                    <a
                      href={submittedBrief.mailUrl}
                      className="font-medium underline"
                      style={{ color: "var(--color-ink)" }}
                    >
                      Send via Email
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer
        className="border-t"
        style={{
          borderColor: "var(--color-rule)",
          backgroundColor: "var(--color-paper)",
        }}
      >
        <div className="container flex flex-wrap items-center justify-between gap-4 py-8 text-[0.875rem]">
          <span style={{ color: "var(--color-ink-2)" }}>
            © 2026 Kush Kumar, D2C Video Ad &amp; Commercial Studio
          </span>
          <span style={{ color: "var(--color-muted)" }}>Jaipur, Rajasthan, India</span>
        </div>
      </footer>
    </div>
  );
}
