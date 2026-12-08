import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Mail, Menu, MessageCircle, Phone, X } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";

import kundanSilver from "@/assets/kundan_silver.jpg";
import sareeHeritage from "@/assets/saree_heritage.jpg";
import skinCloseup from "@/assets/skin_closeup.jpg";
import vIndigoBlockPrintSaree from "@/assets/indigo_block_print_saree.mp4";
import {
  OutcomeSwitcher3D,
  Reveal,
  ScrollSpine,
  StudioStage3D,
  type OutcomeStage,
  type StudioStagePlate,
} from "@/components/portfolio/motion";
import { StaticAdCard, VideoCard } from "@/components/portfolio/VideoCard";
import { CREATOR_STORIES, FILTERS, WORK } from "@/data/portfolio-ads";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Kush Kumar | Performance Creative Studio" },
      {
        name: "description",
        content:
          "Turn 2 to 3 existing product photos into three custom 9:16 video ads within 24 hours, for less than regular studio shoots.",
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
          "A founder-led Jaipur studio turning existing product photography into vertical commercial video ads within 24 hours.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://kushkumar.online/" }],
  }),
});

const INITIAL_VISIBLE_ADS = 6;

const VIDEO_WORK = WORK.filter((item) => item.media !== "image");
const STATIC_WORK = WORK.filter((item) => item.media === "image");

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
      "We work from 2 to 3 existing product photos so labels, embroidery, and kundan settings stay authentic in every frame.",
    proof:
      "Verified across 8 D2C categories including ethnic wear, jewellery, skincare, attar, incense, and specialty food.",
    outcome:
      "Zero couriers, zero sample loss, and visual proof reviewed with you before final delivery.",
    imageSrc: skinCloseup,
    imageAlt: "Skincare campaign keyframe preserving real texture and label typography",
  },
  {
    id: "three-hooks",
    step: "02 Three-hook commercial edit",
    title: "Three distinct opening hooks per hero SKU",
    summary:
      "Each cut pairs a different opening angle with close product proof, natural voice direction, and captions.",
    proof:
      "20 vertical 9:16 video commercials and 4 static campaign plates published across our studio archive.",
    outcome:
      "Test three distinct creative directions on Meta Reels and Shorts immediately instead of one single shoot edit.",
    imageSrc: sareeHeritage,
    imageAlt: "Indigo block-print cotton saree still showing accurate motif detail",
  },
  {
    id: "delivery-24h",
    step: "03 24-hour delivery at lower shoot cost",
    title: "Three finished ads within 24 hours",
    summary:
      "Produced directly from existing product photography without booking shoot sets, stylists, or waiting weeks.",
    proof:
      "Starts at ₹2,999 ($36.85) for three custom video ads versus ₹40,000 to ₹80,000 shoot days or ₹30,000+/mo agencies.",
    outcome:
      "Consistent creative testing velocity for founder-led brands at a fraction of regular shoot spend.",
    imageSrc: kundanSilver,
    imageAlt: "Heritage kundan jewellery campaign still with sharp stone detail",
  },
];

const WORKFLOW = [
  ["01", "Share existing photos", "Send 2 to 3 product photos and your brand or SKU link."],
  ["02", "Shape three hooks", "We align on audience, language, and three distinct opening angles."],
  [
    "03",
    "Receive ads in 24h",
    "Your three custom 9:16 ads arrive within 24 hours with a revision pass.",
  ],
] as const;

const COMPARISON = {
  columns: ["Compare", "Physical studio", "Agency", "Kush Kumar Studio"],
  rows: [
    ["Cost", "₹40,000 to ₹80,000/day", "₹30,000+/mo retainer", "₹2,999 start, cheaper than shoots"],
    ["Output", "Stills or one slow cut", "Fixed template reels", "3 vertical ads, 3 hooks"],
    ["Speed", "2 to 3 weeks", "10 to 14 days", "24 hours from photos"],
    ["Details", "One physical setup", "Generic template crops", "Fabric, stone, label locked"],
    ["Contact", "Photographer handoff", "Account relay", "Direct with Kush"],
  ],
};

const TIERS = [
  {
    key: "validation" as const,
    name: "24-Hour 3-Ad Validation",
    popular: true,
    price: { INR: "₹2,999", USD: "$36.85" },
    note: "Cheaper than regular shoots",
    features: ["3 custom 9:16 ads, 3 hooks", "24-hour delivery from photos", "platformLine"],
    cta: "Start 24-hour ads",
  },
  {
    key: "sprint" as const,
    name: "Starter Testing Sprint",
    popular: false,
    price: { INR: "₹14,999", USD: "$189.58" },
    note: "2 hero films, 4 hooks",
    features: [
      "6 video cuts, Hindi or English",
      "4 product still plates",
      "24 to 36 hour delivery",
    ],
    cta: "Choose starter sprint",
  },
  {
    key: "retainer" as const,
    name: "Monthly Creative Retainer",
    popular: false,
    price: { INR: "₹29,999/mo", USD: "$368.63/mo" },
    note: "15 vertical ads monthly",
    features: ["Weekly hook refreshes", "Priority 24-hour launch ads", "Direct with Kush"],
    cta: "Discuss retainer",
  },
];

const FAQS = [
  [
    "Do I need to courier product samples?",
    "No. Clear website or phone photos of your product are enough to get started.",
  ],
  [
    "Will my packaging, logo, fabric border, or stone setting change?",
    "Your references guide every frame. We lock exact product details and review them with you before final delivery.",
  ],
  [
    "How does the ₹2,999 24-hour ad delivery work?",
    "Share 2 to 3 photos of one hero product. We shape three opening hooks, edit three 9:16 video ads, and deliver within 24 hours for less than a physical shoot.",
  ],
  [
    "Can you make ads in Hindi, Marathi, Hinglish, or English?",
    "Yes. Script and voice direction can be produced for English, Hindi, Hinglish, or Marathi audiences.",
  ],
  [
    "Are revisions included?",
    "Every 24-hour validation order includes a focused revision pass on pacing, captions, voice direction, or opening framing.",
  ],
] as const;

type Currency = "INR" | "USD";
type PackageKey = "" | "validation" | "sprint" | "retainer" | "custom";

const WHATSAPP = "https://wa.me/917851063316";
const EMAIL = "kushkumarofficial06@gmail.com";
const PHONE_DISPLAY = "+91 78510 63316";
const PHONE_TEL = "tel:+917851063316";

const NAV_LINKS = [
  ["Video ads", "#work"],
  ["Static ads", "#static-ads"],
  ["Stories", "#stories"],
  ["Outcomes", "#services"],
  ["Pricing", "#pricing"],
  ["Contact", "#contact"],
] as const;

const PACKAGE_LABELS: Record<Exclude<PackageKey, "">, Record<Currency, string>> = {
  validation: {
    INR: "₹2,999: 24-hour 3-ad validation",
    USD: "$36.85: 24-hour 3-ad validation",
  },
  sprint: {
    INR: "₹14,999: Starter 6-ad testing sprint",
    USD: "$189.58: Starter 6-ad testing sprint",
  },
  retainer: {
    INR: "₹29,999/mo: 15-ad monthly retainer",
    USD: "$368.63/mo: 15-ad monthly retainer",
  },
  custom: {
    INR: "Custom multi-SKU festive campaign",
    USD: "Custom multi-SKU festive campaign",
  },
};

function Index() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [showAll, setShowAll] = useState(false);
  const [currency, setCurrency] = useState<Currency>("INR");
  const [selectedPackage, setSelectedPackage] = useState<PackageKey>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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

  function selectPackage(pkg: Exclude<PackageKey, "">) {
    setSelectedPackage(pkg);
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
      "Hi Kush, I would like to start a 24-hour D2C video ad project.",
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
            className="hidden items-center gap-6 text-[0.875rem] lg:flex"
            style={{ color: "var(--color-ink-2)" }}
          >
            {NAV_LINKS.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="whitespace-nowrap transition-colors duration-150 hover:text-[var(--color-accent)]"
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
              {(["INR", "USD"] as Currency[]).map((c) => {
                const active = currency === c;
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCurrency(c)}
                    className="inline-flex min-h-[40px] items-center justify-center whitespace-nowrap px-3 text-[0.8125rem] font-medium transition-colors duration-150"
                    style={{
                      borderRadius: "var(--radius-pill)",
                      backgroundColor: active ? "var(--color-paper-3)" : "transparent",
                      color: active ? "var(--color-accent)" : "var(--color-muted)",
                    }}
                  >
                    {c}
                  </button>
                );
              })}
            </div>

            <a
              href="#contact"
              onClick={() => selectPackage("validation")}
              className="btn btn--secondary hidden sm:inline-flex"
            >
              Start 24-hour ads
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
          className="flex min-h-[min(calc(100dvh-64px),860px)] items-center py-6 lg:py-8"
        >
          <div className="container grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,490px)] lg:gap-12">
            <div className="min-w-0">
              <h1 style={{ color: "var(--color-ink)" }}>
                <span className="verb">turn</span> product photos into{" "}
                <span className="whitespace-nowrap">24-hour</span> video ads.
              </h1>

              <p className="lead mt-4">
                Three Meta-ready commercials delivered in 24 hours, for less than regular shoots.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  onClick={() => selectPackage("validation")}
                  className="btn btn--primary"
                >
                  Start 24-hour ads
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
                  Watch reels
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <dl
                className="mt-7 grid max-w-lg grid-cols-3 border-t pt-4"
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
                  <dt
                    className="text-[1.5rem] leading-none num"
                    style={{
                      fontFamily: "var(--font-outlier)",
                      color: "var(--color-ink)",
                    }}
                  >
                    3 hooks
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
                videoSrc={vIndigoBlockPrintSaree}
                posterSrc={sareeHeritage}
                title="Indigo block-print cotton saree 9:16 studio commercial"
                plates={HERO_PLATES}
              />
            </figure>
          </div>
        </section>

        <section id="work" className="hairline-top" style={{ paddingBlock: "var(--section-gap)" }}>
          <div className="container">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2 style={{ color: "var(--color-ink)" }}>twenty vertical video ads.</h2>
                <p className="lead mt-3">
                  Select a product category and press play on real 9:16 commercials.
                </p>
              </div>
              <a
                href="#static-ads"
                className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap text-[0.875rem] font-medium transition-colors duration-150 hover:text-[var(--color-accent)]"
                style={{ color: "var(--color-ink-2)" }}
              >
                View 4 static campaign plates
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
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

            {visible.length === 0 ? (
              <div className="studio-well mt-10 flex flex-wrap items-center justify-between gap-4 p-6">
                <p className="text-base" style={{ color: "var(--color-ink-2)" }}>
                  {filter} work is currently featured in our static campaign plates section.
                </p>
                <a href="#static-ads" className="btn btn--secondary">
                  View static plates
                </a>
              </div>
            ) : (
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((w) => (
                  <VideoCard key={w.title} item={w} />
                ))}
              </div>
            )}

            {filter === "All" && filtered.length > INITIAL_VISIBLE_ADS && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="btn btn--secondary"
                >
                  {showAll
                    ? `Show featured ${INITIAL_VISIBLE_ADS} video ads`
                    : `Show all ${filtered.length} video ads`}
                </button>
              </div>
            )}
          </div>
        </section>

        <section
          id="static-ads"
          className="studio-band"
          style={{ paddingBlock: "var(--section-gap-s)" }}
        >
          <div className="container">
            <div>
              <h2 style={{ color: "var(--color-ink)" }}>static campaign plates.</h2>
              <p className="lead mt-3">
                Four high-resolution product stills composed for Meta feeds and launch drops.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {STATIC_WORK.map((item) => (
                <StaticAdCard key={item.title} item={item} />
              ))}
            </div>
          </div>
        </section>

        <section id="stories" style={{ paddingBlock: "var(--section-gap)" }}>
          <div className="container">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 style={{ color: "var(--color-ink)" }}>creator stories led by real voices.</h2>
              <p className="lead">
                Spoken openings, natural pacing, and true product proof on camera.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {CREATOR_STORIES.map((item) => (
                <VideoCard key={`story-${item.title}`} item={item} />
              ))}
            </div>
          </div>
        </section>

        <section
          id="services"
          className="hairline-top"
          style={{ paddingBlock: "var(--section-gap-l)" }}
        >
          <div className="container">
            <div className="mb-10">
              <h2 style={{ color: "var(--color-ink)" }}>what we build in 24 hours.</h2>
              <p className="lead mt-3">
                Three custom openings per SKU within 24 hours, for less than regular shoots.
              </p>
            </div>

            <OutcomeSwitcher3D stages={OUTCOME_STAGES} />

            <ol
              className="mt-32 grid gap-8 border-t pt-20 md:grid-cols-3"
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
              className="mt-36 border-t pt-20"
              style={{ borderColor: "var(--color-rule)" }}
            >
              <h3
                className="mb-8"
                style={{
                  color: "var(--color-ink)",
                  fontSize: "var(--text-display-s)",
                  lineHeight: "0.98",
                }}
              >
                studio shoot vs. agency vs. kush kumar.
              </h3>

              <div
                className="hidden overflow-x-auto border-y md:block"
                style={{ borderColor: "var(--color-rule)" }}
              >
                <table className="w-full text-left text-[0.9375rem]">
                  <thead>
                    <tr className="border-b" style={{ borderColor: "var(--color-rule)" }}>
                      {COMPARISON.columns.map((col, i) => (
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
                    {COMPARISON.rows.map((row) => (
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
                              color:
                                i === 0
                                  ? "var(--color-ink)"
                                  : i === 3
                                    ? "var(--color-ink)"
                                    : "var(--color-ink-2)",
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
                {COMPARISON.rows.map((row) => (
                  <div key={row[0]} className="studio-well p-4">
                    <p className="text-base font-medium" style={{ color: "var(--color-ink)" }}>
                      {row[0]}
                    </p>
                    <dl className="mt-3 space-y-2 text-[0.875rem]">
                      <div className="flex justify-between gap-4">
                        <dt style={{ color: "var(--color-muted)" }}>{COMPARISON.columns[1]}</dt>
                        <dd className="text-right" style={{ color: "var(--color-ink-2)" }}>
                          {row[1]}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt style={{ color: "var(--color-muted)" }}>{COMPARISON.columns[2]}</dt>
                        <dd className="text-right" style={{ color: "var(--color-ink-2)" }}>
                          {row[2]}
                        </dd>
                      </div>
                      <div
                        className="flex justify-between gap-4 border-t pt-2"
                        style={{ borderColor: "var(--color-rule)" }}
                      >
                        <dt style={{ color: "var(--color-accent)" }}>{COMPARISON.columns[3]}</dt>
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
          className="hairline-top"
          style={{ paddingBlock: "var(--section-gap-l)" }}
        >
          <div className="container grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
            <div>
              <h2 style={{ color: "var(--color-ink)" }}>
                “you work directly with me, not a hand-off.”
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
                I’m Kush Kumar in Jaipur. Every 24-hour order is shaped directly with you so ethnic
                wear, jewellery, skincare, attars, and food stay true to your stock without shoot
                spend.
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
                  className="transition-colors duration-150 hover:text-[var(--color-accent)]"
                  style={{ color: "var(--color-ink)" }}
                >
                  WhatsApp {PHONE_DISPLAY}
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="transition-colors duration-150 hover:text-[var(--color-accent)]"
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
          className="studio-band"
          style={{ paddingBlock: "var(--section-gap-l)" }}
        >
          <div className="container">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 style={{ color: "var(--color-ink)" }}>test first. scale second.</h2>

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

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {TIERS.map((tier, i) => (
                <Reveal key={tier.key} delay={i * 0.05}>
                  <article
                    className="flex h-full flex-col border p-6 sm:p-7"
                    style={{
                      backgroundColor: "var(--color-paper)",
                      borderColor: tier.popular ? "var(--color-accent)" : "var(--color-rule)",
                      borderRadius: "var(--radius-card)",
                    }}
                  >
                    <h3 style={{ color: "var(--color-ink)" }}>{tier.name}</h3>

                    <p
                      className="mt-4 text-[2.25rem] leading-none num"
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
                              ? "Meta, Reels, YouTube Shorts"
                              : "Meta, Reels, Shorts, TikTok"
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
                      onClick={() => selectPackage(tier.key)}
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
          </div>
        </section>

        <section id="contact" style={{ paddingBlock: "var(--section-gap-l)" }}>
          <div className="container">
            <div id="faq" className="grid gap-10 pb-40 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
              <div>
                <h2 style={{ color: "var(--color-ink)" }}>before we begin.</h2>
              </div>

              <div className="divide-y border-y" style={{ borderColor: "var(--color-rule)" }}>
                {FAQS.map(([question, answer]) => (
                  <details
                    key={question}
                    className="group py-5"
                    style={{ borderColor: "var(--color-rule)" }}
                  >
                    <summary
                      className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 font-medium"
                      style={{ color: "var(--color-ink)" }}
                    >
                      <span>{question}</span>
                      <span
                        aria-hidden="true"
                        className="text-base"
                        style={{
                          fontFamily: "var(--font-outlier)",
                          color: "var(--color-accent)",
                        }}
                      >
                        +
                      </span>
                    </summary>
                    <p
                      className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed"
                      style={{ color: "var(--color-ink-2)" }}
                    >
                      {answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            <div
              className="grid gap-12 border-t pt-40 lg:grid-cols-2"
              style={{ borderColor: "var(--color-rule)" }}
            >
              <div>
                <h2 style={{ color: "var(--color-ink)" }}>start your 24-hour ad delivery.</h2>
                <p className="lead mt-4">
                  Share your SKU link and goal. Submitting opens WhatsApp with your brief filled in.
                </p>

                <div
                  className="mt-8 divide-y border-y"
                  style={{ borderColor: "var(--color-rule)" }}
                >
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
                    placeholder="Product, audience, and language"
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
                    <option value="validation">{PACKAGE_LABELS.validation[currency]}</option>
                    <option value="sprint">{PACKAGE_LABELS.sprint[currency]}</option>
                    <option value="retainer">{PACKAGE_LABELS.retainer[currency]}</option>
                    <option value="custom">{PACKAGE_LABELS.custom[currency]}</option>
                  </select>
                </label>

                <button type="submit" className="btn btn--primary w-full">
                  Send brief via WhatsApp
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
