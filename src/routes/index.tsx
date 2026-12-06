import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  ArrowDown,
  ArrowUpRight,
  Clapperboard,
  Layers,
  Lock,
  Mail,
  MessageCircle,
  Mic,
  Phone,
  Sparkles,
} from "lucide-react";

import { VideoCard } from "@/components/portfolio/VideoCard";
import { Reveal } from "@/components/portfolio/motion";
import sareeHeritage from "@/assets/saree_heritage.jpg";
import kundanSilver from "@/assets/kundan_silver.jpg";
import skinCloseup from "@/assets/skin_closeup.jpg";
import vIndigoBlockPrintSaree from "@/assets/indigo_block_print_saree.mp4";
import { CREATOR_STORIES, FILTERS, WORK } from "@/data/portfolio-ads";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Kush Kumar — Performance Creative Studio" },
      {
        name: "description",
        content:
          "Turn 2–3 existing product photos into three considered 9:16 commercial films in 48 hours. A Jaipur creative studio for founder-led D2C brands.",
      },
      { name: "robots", content: "index, follow" },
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
          "A founder-led Jaipur studio turning existing product photography into polished vertical campaign films, delivered in 48 hours.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://kushkumar.online/" }],
  }),
});

/* Existing contact details kept 100% intact */
const INITIAL_VISIBLE_ADS = 9;

const CAPABILITIES = [
  {
    icon: Clapperboard,
    number: "01",
    title: "Three distinct openings for every product",
    body: "A problem-led start, a sensory detail, and a customer or founder point of view—three ways into the same story, ready to test.",
    image: skinCloseup,
  },
  {
    icon: Lock,
    number: "02",
    title: "Product details stay in focus",
    body: "Fabric, jewellery settings, bottle labels, and packaging remain true to the references you share.",
    image: sareeHeritage,
  },
  {
    icon: Mic,
    number: "03",
    title: "A story with a beginning and a reason to act",
    body: "A spoken opening leads into close product details, natural voice direction, and a clear closing invitation.",
    image: kundanSilver,
  },
  {
    icon: Layers,
    number: "04",
    title: "Ready for the way people watch",
    body: "Vertical-first films with considered pacing, captions, sound, and versions suited to Reels, Shorts, and paid social.",
  },
];

const WORKFLOW = [
  ["01", "Share the product", "Send 2–3 existing product photos and a link to your brand or best-selling item."],
  ["02", "Shape the story", "We agree the audience, three opening angles, and the product details that matter most."],
  ["03", "Receive your films", "Your first three vertical ads arrive within 48 hours for review and a focused revision pass."],
] as const;

const DIAGNOSIS = [
  {
    title: "The physical-shoot spend",
    body: "A studio day can mean coordinating samples, couriers, models, stylists, and a location—then receiving static images or a single cut with no opening-angle plan. The process is hard to repeat when a new launch needs fresh creative.",
  },
  {
    title: "The self-serve or agency trade-off",
    body: "Generic templates can miss the very details that make a product yours. Larger retainers can bring a longer commitment and a slower production cycle when you need new creative quickly.",
  },
  {
    title: "A smaller, focused studio alternative",
    body: "Share existing product photos, then work directly with Kush to shape three different opening angles and receive three vertical ads in 48 hours—without shipping stock or taking on a retainer.",
  },
];

const COMPARISON = {
  columns: ["What matters", "Physical studio", "Traditional agency", "Kush Kumar Studio"],
  rows: [
    ["Upfront cost & commitment", "₹40,000–₹80,000 per shoot day", "₹30,000+/mo; often a multi-month commitment", "₹2,999 one-time validation batch; no retainer lock-in"],
    ["What you receive", "Static catalog photos or one slow reel", "Campaign templates and agency-managed delivery", "3 custom 9:16 video ads with 3 distinct opening hooks"],
    ["Turnaround", "Often 2–3 weeks with booking and shipping", "Typically 10–14 days per campaign cycle", "48 hours from existing product photos"],
    ["Product detail", "Strong in stills, within one physical setup", "Depends on the supplied template and crop", "Your fabric, stone setting, and label details stay central"],
    ["Who you work with", "Photographer at shoot and file handoff", "Account or campaign team", "Direct founder-to-founder collaboration with Kush"],
  ],
};

const TIERS = [
  {
    key: "validation" as const,
    name: "48-Hour 3-Ad Validation Batch",
    badge: "TEST FIRST, SCALE SECOND",
    popular: true,
    price: { INR: "₹2,999", USD: "$36.85" },
    note: "One-time batch · No retainer lock-in",
    features: [
      "3 custom 9:16 vertical commercial video ads (20–30 seconds)",
      "3 distinct opening hooks for Meta testing",
      "Product, fabric, stone, and label details kept true to your references",
      "Spoken hook, close-up product proof, voice direction, sound, and captions",
      "Delivered within 48 hours from 2–3 existing product photos",
      "platformLine",
    ],
    cta: "Start the validation batch",
  },
  {
    key: "sprint" as const,
    name: "Starter Creative Testing Sprint",
    badge: null,
    popular: false,
    price: { INR: "₹14,999", USD: "$189.58" },
    note: "2 hero concepts + 4 modular hooks · 6 ad assets",
    features: [
      "2 complete hero video concepts with 4 modular hook variations",
      "4-plate product still set: studio, ingredient, in-use, and lifestyle",
      "English, Hinglish, or Hindi script and voice direction",
      "Delivered within 48–72 hours",
    ],
    cta: "Choose the starter sprint",
  },
  {
    key: "retainer" as const,
    name: "Monthly Performance Creative Retainer",
    badge: null,
    popular: false,
    price: { INR: "₹29,999/mo", USD: "$368.63/mo" },
    note: "Ongoing creative production · Monthly",
    features: [
      "15 custom 9:16 commercial video ads each month",
      "Weekly opening-hook refreshes",
      "Priority 48-hour turnaround for launches and festive drops",
      "Direct founder communication with Kush",
    ],
    cta: "Discuss a monthly retainer",
  },
];

const FAQS = [
  ["Do I need to courier product samples?", "No. Clear website or phone photos of your product are enough to get started."],
  ["Will my packaging, logo, fabric border, or stone setting change?", "Your references guide the work. We keep the exact product details in focus and review them before delivery."],
  ["How does the ₹2,999 48-hour batch work?", "Share photos of one hero product. We shape three opening angles, produce three vertical video ads, and deliver the first pass within 48 hours."],
  ["Can you make ads in Hindi, Marathi, Hinglish, or English?", "Yes. Script and voice direction can be shaped for English, Hindi, Hinglish, or Marathi audiences."],
  ["Are revisions included?", "The validation batch includes a focused revision pass for pacing, captions, voice direction, or the opening framing."],
] as const;

type Currency = "INR" | "USD";
type PackageKey = "" | "validation" | "sprint" | "retainer" | "custom";

const WHATSAPP = "https://wa.me/917073777605";
const EMAIL = "kushkumarofficial06@gmail.com";
const PHONE_DISPLAY = "+91 70737 77605";
const PHONE_TEL = "tel:+917073777605";

const NAV_LINKS = [
  ["Selected Work", "#work"],
  ["How It Works", "#services"],
  ["Pricing", "#pricing"],
  ["Contact", "#contact"],
] as const;

const PACKAGE_LABELS: Record<Exclude<PackageKey, "">, Record<Currency, string>> = {
  validation: { INR: "₹2,999 — 48-hour 3-ad validation batch", USD: "$36.85 — 48-hour 3-ad validation batch" },
  sprint: { INR: "₹14,999 — Starter 6-ad testing sprint", USD: "$189.58 — Starter 6-ad testing sprint" },
  retainer: { INR: "₹29,999/mo — 15-ad monthly retainer", USD: "$368.63/mo — 15-ad monthly retainer" },
  custom: { INR: "Custom multi-SKU festive campaign", USD: "Custom multi-SKU festive campaign" },
};

function Index() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [showAll, setShowAll] = useState(false);
  const [currency, setCurrency] = useState<Currency>("INR");
  const [selectedPackage, setSelectedPackage] = useState<PackageKey>("");
  const [submittedBrief, setSubmittedBrief] = useState<{ waUrl: string; mailUrl: string } | null>(null);

  const filtered = useMemo(
    () => (filter === "All" ? WORK : WORK.filter((w) => w.category === filter)),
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
      "Hi Kush, I'd like to book a D2C video ad project.",
      `Name: ${name}`,
      `Brand / Product: ${link}`,
      `Package: ${packageLabel}`,
      `Goal: ${goal}`,
    ].join("\n");

    const waUrl = `${WHATSAPP}?text=${encodeURIComponent(message)}`;
    const mailUrl = `mailto:${EMAIL}?subject=${encodeURIComponent(`Project Brief — ${name}`)}&body=${encodeURIComponent(message)}`;
    setSubmittedBrief({ waUrl, mailUrl });
    window.open(waUrl, "_blank", "noopener,noreferrer");
    form.reset();
    toast.success("Brief prepared for WhatsApp", {
      description: "Send the pre-filled message in WhatsApp or use the email button below.",
    });
  }

  return (
    <main className="editorial-page min-h-screen overflow-x-hidden bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-8 lg:px-12">
          <a href="#top" className="shrink-0 leading-tight" aria-label="Kush Kumar home">
            <span className="font-display text-2xl">Kush Kumar</span>
            <span className="mt-0.5 block text-[0.68rem] text-muted-foreground">D2C Video Ad & Commercial Studio · Jaipur, India</span>
          </a>
          <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground sm:text-sm">
            {NAV_LINKS.map(([label, href]) => (
              <a key={href} className="transition-colors hover:text-primary" href={href}>{label}</a>
            ))}
          </nav>
          <div className="flex w-full items-center justify-between gap-3 border-t border-border pt-2.5 lg:w-auto lg:border-0 lg:pt-0">
            <div className="inline-flex border border-border p-0.5" aria-label="Select pricing currency">
              {(["INR", "USD"] as Currency[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={currency === c}
                  onClick={() => setCurrency(c)}
                  className={`px-2 py-1 font-mono text-[0.68rem] transition-colors ${currency === c ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                  {c === "INR" ? "₹ INR" : "$ USD"}
                </button>
              ))}
            </div>
            <Button asChild size="sm" className="rounded-sm bg-primary text-primary-foreground hover:bg-primary/90">
              <a href="#contact" onClick={() => selectPackage("validation")}>Book a 48h batch <ArrowUpRight aria-hidden="true" /></a>
            </Button>
          </div>
        </div>
      </header>

      <section id="top" className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 pb-16 pt-10 sm:px-8 md:grid-cols-[1.08fr_0.92fr] md:gap-14 md:px-12 md:pb-24 md:pt-14">
        <div className="relative z-10">
          <p className="mono-tag inline-flex items-center gap-2 border-l border-primary pl-3 text-primary"><Sparkles aria-hidden="true" className="h-3.5 w-3.5" />For founder-led D2C brands · Jaipur · Working worldwide</p>
          <h1 className="mt-6 max-w-3xl font-sans text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">
            Turn 2–3 existing product photos into <em className="font-display font-normal text-primary">3 scroll-stopping 9:16 video ads</em> in 48 hours.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground">
            Skip weeks coordinating models, studios, and couriers. Share the photos you already have; we keep your fabric weave, jewellery setting, and packaging typography at the heart of vertical ads made for the first three seconds.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild className="h-auto rounded-sm bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              <a href="#contact" onClick={() => selectPackage("validation")}>Start the 48-hour batch ({currency === "INR" ? "₹2,999" : "$36.85"}) <ArrowUpRight aria-hidden="true" /></a>
            </Button>
            <Button asChild variant="outline" className="h-auto rounded-sm border-border bg-transparent px-5 py-3.5 text-sm">
              <a href={WHATSAPP} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" className="h-4 w-4" />WhatsApp Kush directly</a>
            </Button>
            <Button asChild variant="ghost" className="h-auto rounded-sm px-4 py-3.5 text-sm text-muted-foreground hover:text-foreground">
              <a href="#work">View archive <ArrowDown aria-hidden="true" /></a>
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">Detail-lock preview check before final delivery · Focused revision pass included.</p>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-5 text-xs text-muted-foreground">
            {["True-to-reference product details", "3 opening angles per product", "48-hour first delivery", "No inventory shipping"].map((item) => <span key={item} className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-primary" />{item}</span>)}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[460px]">
          <figure className="relative overflow-hidden border border-border bg-card">
            <video
              src={vIndigoBlockPrintSaree}
              poster={sareeHeritage}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Flagship 9:16 D2C campaign film created from product reference photography"
              className="aspect-[9/16] max-h-[540px] w-full bg-background object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/85 to-transparent px-5 pb-5 pt-20 text-background">
              <p className="mono-tag">Real D2C campaign film · Zero physical studio shoot</p>
              <p className="mt-1.5 font-display text-2xl">2–3 product photos in → 3 vertical ads out.</p>
            </figcaption>
          </figure>
          <div className="mt-4 grid grid-cols-3 divide-x divide-border border-y border-border">
            {[
              ["0:00–0:03.5", "The scroll-stopper hook"],
              ["0:03.5–0:24", "True-to-sample proof"],
              ["0:24–0:30", "Direct conversion close"],
            ].map(([time, label]) => <div key={time} className="px-3 py-3"><p className="mono-tag text-primary">{time}</p><p className="mt-1 text-xs leading-5 text-muted-foreground">{label}</p></div>)}
          </div>
        </div>
      </section>

      <section id="work" className="border-y border-border bg-card/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mono-tag text-primary">01 / Selected commercial archive · 9:16 vertical & campaign stills</p>
              <h2 className="mt-4 max-w-4xl font-display text-4xl leading-tight sm:text-5xl">Ads built to stop the thumb—and keep every thread, stone, and label real.</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground">A curated archive across product films, campaign stills, and on-camera stories. Choose a category and press play.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2" aria-label="Filter work by category">
            {FILTERS.map((f) => (
              <Button key={f} type="button" size="sm" variant={filter === f ? "default" : "outline"} aria-pressed={filter === f} onClick={() => setFilter(f)} className={filter === f ? "rounded-sm bg-primary text-primary-foreground" : "rounded-sm border-border bg-transparent text-muted-foreground hover:text-foreground"}>{f}</Button>
            ))}
          </div>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((w) => <VideoCard key={w.title} {...w} />)}
          </div>
          {filter === "All" && filtered.length > INITIAL_VISIBLE_ADS && (
            <div className="mt-10 flex justify-center">
              <Button type="button" variant="outline" onClick={() => setShowAll((prev) => !prev)} className="rounded-sm border-border px-6 py-2.5 text-sm">
                {showAll ? "Show featured 9 ads" : `Show all ${filtered.length} ads`}
              </Button>
            </div>
          )}
        </div>
      </section>

      <section id="stories" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="mono-tag text-primary">People, in their own voice</p>
            <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Creator Stories</h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-muted-foreground">A dedicated edit of spoken creator testimonials, sound hooks, and product demonstrations. Real voices lead; product details follow.</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CREATOR_STORIES.map((item) => <VideoCard key={`story-${item.title}`} {...item} />)}
        </div>
      </section>

      <section id="services" className="border-y border-border bg-card/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="mono-tag text-primary">02 / How delivery works · From product photo to live ad</p>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">No courier delays. No shoot-day choreography. Just considered commercial creative.</h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITIES.map(({ icon: Icon, number, title, body, image }, i) => (
              <Reveal key={number} delay={i * 0.06}>
                <article className="cinema-card group h-full p-5 sm:p-6">
                  {image && (
                    <div className="mb-5 overflow-hidden border border-border">
                      <img
                        src={image}
                        alt={title}
                        loading="lazy"
                        className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <p className="mono-tag text-primary">{number} / Studio practice</p>
                  <Icon aria-hidden="true" className="mt-4 h-6 w-6 text-primary" />
                  <h3 className="mt-4 font-sans text-lg font-semibold leading-snug">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{body}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 border-t border-border pt-6">
            <p className="mono-tag text-muted-foreground">A straightforward three-step process</p>
            <ol className="mt-6 grid gap-6 md:grid-cols-3">
              {WORKFLOW.map(([number, title, body]) => <li key={number} className="border-l border-primary/50 pl-5"><p className="mono-tag text-primary">{number} / Step</p><h3 className="mt-2 font-display text-2xl">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p></li>)}
            </ol>
          </div>
        </div>
      </section>

      <section id="why" className="editorial-paper py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="mono-tag text-primary">03 / The D2C studio-spend paradox</p>
          <h2 className="mt-4 max-w-4xl font-display text-4xl leading-tight sm:text-5xl">Why independent brands struggle to keep creative moving—and a more focused way to make it.</h2>
          <div className="mt-10 grid gap-0 border-y border-border md:grid-cols-3 md:divide-x md:divide-border">
            {DIAGNOSIS.map((item, i) => <article key={item.title} className="py-6 md:px-6 md:first:pl-0 md:last:pr-0"><p className="mono-tag text-primary">0{i + 1} / Field note</p><h3 className="mt-3 font-display text-2xl leading-snug">{item.title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{item.body}</p></article>)}
          </div>
          <div className="mt-14">
            <p className="mono-tag text-primary">A practical comparison</p>
            <div className="mt-4 overflow-x-auto border-y border-border">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead><tr>{COMPARISON.columns.map((col, i) => <th key={col} className={`border-b border-border px-4 py-4 align-bottom font-semibold ${i === 3 ? "text-primary" : "text-muted-foreground"}`}>{col}</th>)}</tr></thead>
                <tbody>{COMPARISON.rows.map((row) => <tr key={row[0]} className="border-b border-border last:border-0">{row.map((cell, i) => <td key={i} className={`px-4 py-4 align-top leading-6 ${i === 0 ? "font-semibold" : i === 3 ? "font-medium" : "text-muted-foreground"}`}>{cell}</td>)}</tr>)}</tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section id="founder" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:px-12">
        <div>
          <p className="mono-tag text-primary">04 / Direct founder accountability</p>
          <p className="mt-4 font-display text-4xl leading-tight sm:text-5xl">“You work directly with me—not a hand-off.”</p>
          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-border pt-6">
            <div>
              <p className="font-display text-2xl text-primary">48 hrs</p>
              <p className="mt-1 text-xs text-muted-foreground">First delivery</p>
            </div>
            <div>
              <p className="font-display text-2xl text-primary">3 hooks</p>
              <p className="mt-1 text-xs text-muted-foreground">Per hero SKU</p>
            </div>
            <div>
              <p className="font-display text-2xl text-primary">0 couriers</p>
              <p className="mt-1 text-xs text-muted-foreground">Photo-to-film</p>
            </div>
          </div>
        </div>
        <div className="lg:border-l lg:border-border lg:pl-10">
          <p className="text-base leading-8 text-muted-foreground">Hi, I’m Kush Kumar, creative director and founder in Jaipur. I built this studio for independent D2C brands across ethnic wear, jewellery, skincare, incense, home living, attars, and specialty food—brands looking for thoughtful commercial creative without a long shoot cycle. For every validation batch, I shape the opening angles, review product details, and share progress with you directly.</p>
          <div className="mt-6 grid gap-3 border-t border-border pt-5 text-xs text-muted-foreground sm:grid-cols-2">
            <div className="border-l border-primary/50 pl-3"><strong className="block text-foreground">Category Proof</strong>Ethnic wear, fine jewellery, incense & artisanal food films built directly from 2–3 catalog images.</div>
            <div className="border-l border-primary/50 pl-3"><strong className="block text-foreground">Detail Lock</strong>We review label spelling, stone settings, and fabric motifs with you before final render.</div>
          </div>
          <div className="mt-7 grid gap-3 border-t border-border pt-5 text-sm sm:grid-cols-2">
            <a className="transition-colors hover:text-primary" href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp · {PHONE_DISPLAY}</a>
            <a className="transition-colors hover:text-primary" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <span className="text-muted-foreground">Jaipur, Rajasthan · Working with D2C brands worldwide</span>
          </div>
        </div>
      </section>

      <section id="pricing" className="border-y border-border bg-card/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div><p className="mono-tag text-primary">05 / Transparent pricing</p><h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Test first. Scale second.</h2><p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">Choose a focused first batch or ongoing creative support. No retainer is required to start.</p></div>
            <div className="inline-flex border border-border p-1" aria-label="Select pricing currency">
              {(["INR", "USD"] as Currency[]).map((c) => <Button key={c} type="button" size="sm" variant={currency === c ? "default" : "ghost"} aria-pressed={currency === c} onClick={() => setCurrency(c)} className={currency === c ? "rounded-sm bg-primary text-primary-foreground" : "rounded-sm text-muted-foreground"}>{c === "INR" ? "₹ India" : "$ International"}</Button>)}
            </div>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {TIERS.map((tier, i) => (
              <Reveal key={tier.name} delay={i * 0.06}>
                <article className={`cinema-card flex h-full flex-col p-6 sm:p-7 ${tier.popular ? "border-primary/70" : ""}`}>
                  {tier.badge && <span className="mono-tag mb-4 w-fit border-b border-primary pb-2 text-primary">{tier.badge}</span>}
                  <h3 className="font-sans text-lg font-semibold leading-snug">{tier.name}</h3>
                  <p className="mt-5 font-display text-4xl"><span className="text-primary">{tier.price[currency]}</span></p>
                  <p className="mono-tag mt-2 text-muted-foreground">{tier.note}</p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {tier.features.map((feature) => {
                      const text =
                        feature === "platformLine"
                          ? currency === "INR"
                            ? "Commercial usage for Meta, Instagram Reels & YouTube Shorts"
                            : "Commercial usage for Meta, Reels, Shorts, and TikTok"
                          : feature;
                      return (
                        <li key={feature} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          {text}
                        </li>
                      );
                    })}
                  </ul>
                  <Button asChild className={`mt-8 h-auto rounded-sm px-5 py-3.5 ${tier.popular ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border border-border bg-transparent text-foreground hover:border-primary"}`} variant={tier.popular ? "default" : "outline"}>
                    <a href="#contact" onClick={() => selectPackage(tier.key)}>{tier.cta} <ArrowUpRight aria-hidden="true" /></a>
                  </Button>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.7fr_1.3fr] lg:px-12">
        <div><p className="mono-tag text-primary">A few useful answers</p><h2 className="mt-3 font-display text-4xl">Before we begin</h2></div>
        <div className="divide-y divide-border border-y border-border">{FAQS.map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium marker:hidden">{question}<span className="font-mono text-primary" aria-hidden="true">+</span></summary><p className="max-w-2xl pt-3 text-sm leading-7 text-muted-foreground">{answer}</p></details>)}</div>
      </section>

      <section id="contact" className="border-t border-border bg-card/40 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
          <div>
            <p className="mono-tag text-primary">06 / Project brief</p>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Ready to give your next product story a better first three seconds?</h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground">Share your product and goal. Submitting opens WhatsApp with your brief pre-filled—or choose email or phone below.</p>
            <div className="mt-8 space-y-3 border-t border-border pt-5">
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 border-b border-border py-3 text-sm transition-colors hover:text-primary"><Mail aria-hidden="true" className="h-4 w-4" />{EMAIL}</a>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="flex items-center gap-3 border-b border-border py-3 text-sm transition-colors hover:text-primary"><MessageCircle aria-hidden="true" className="h-4 w-4" />WhatsApp · {PHONE_DISPLAY}</a>
              <a href={PHONE_TEL} className="flex items-center gap-3 border-b border-border py-3 text-sm transition-colors hover:text-primary"><Phone aria-hidden="true" className="h-4 w-4" />Call · {PHONE_DISPLAY}</a>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <label className="block"><span className="mono-tag text-muted-foreground">Your name</span><input required name="name" placeholder="Name" className="mt-2 w-full rounded-sm border border-border bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary" /></label>
            <label className="block"><span className="mono-tag text-muted-foreground">Brand or product link</span><input required name="link" placeholder="Website / product URL" className="mt-2 w-full rounded-sm border border-border bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary" /></label>
            <label className="block"><span className="mono-tag text-muted-foreground">What are you looking to make?</span><textarea required name="goal" rows={4} placeholder="Product, audience, and campaign goal" className="mt-2 w-full resize-y rounded-sm border border-border bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary" /></label>
            <label className="block"><span className="mono-tag text-muted-foreground">Package</span><select required name="budget" value={selectedPackage} onChange={(e) => setSelectedPackage(e.target.value as PackageKey)} className="mt-2 w-full rounded-sm border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"><option value="" disabled>Select a package</option><option value="validation">{PACKAGE_LABELS.validation[currency]}</option><option value="sprint">{PACKAGE_LABELS.sprint[currency]}</option><option value="retainer">{PACKAGE_LABELS.retainer[currency]}</option><option value="custom">{PACKAGE_LABELS.custom[currency]}</option></select></label>
            <Button type="submit" className="h-auto w-full rounded-sm bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Send project brief via WhatsApp <ArrowUpRight aria-hidden="true" /></Button>
            {submittedBrief && (
              <div className="flex flex-wrap items-center justify-between gap-2 border border-primary/40 bg-background px-4 py-3 text-xs text-muted-foreground">
                <span>If WhatsApp didn’t open automatically:</span>
                <div className="flex gap-3">
                  <a href={submittedBrief.waUrl} target="_blank" rel="noreferrer" className="font-medium text-primary underline">Open WhatsApp</a>
                  <a href={submittedBrief.mailUrl} className="font-medium text-foreground underline">Send via Email</a>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-xs text-muted-foreground sm:px-8 lg:px-12">
        <span>© 2026 Kush Kumar · D2C Video Ad & Commercial Studio</span>
      </footer>
    </main>
  );
}
