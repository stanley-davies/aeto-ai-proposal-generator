export type DiffLine = { kind: "meta" | "del" | "add"; text: string };

export type DiffTab = {
  id: string;
  label: string;
  /** Filename stem shared by the hero command line and the diff headers. */
  slug: string;
  lines: DiffLine[];
};

/**
 * Real unified-diff output. Header lines, hunk range, then `-`/`+` bodies —
 * exactly what `git diff --no-index <old> <new>` prints.
 */
function build(id: string, label: string, slug: string, dels: string[], adds: string[]): DiffTab {
  return {
    id,
    label,
    slug,
    lines: [
      { kind: "meta", text: `--- a/${slug}-proposal-old.md` },
      { kind: "meta", text: `+++ b/${slug}-proposal-aeto.md` },
      { kind: "meta", text: `@@ -1,${dels.length} +1,${adds.length} @@` },
      ...dels.map((text) => ({ kind: "del" as const, text: `- ${text}` })),
      ...adds.map((text) => ({ kind: "add" as const, text: `+ ${text}` })),
    ],
  };
}

export const TABS: DiffTab[] = [
  build(
    "webapp",
    "Web app",
    "webapp",
    [
      "We'll build your web app in roughly 6–8 weeks.",
      "Price: $8,000 (happy to discuss)",
      "Includes unlimited revisions until you're satisfied",
    ],
    [
      "Phase 1 — Discovery & wireframes · Week 1–2 · $1,600",
      "Phase 2 — Core build: Next.js, Postgres, Stripe · Week 3–6 · $4,800",
      "Phase 3 — QA, deployment & handover · Week 7–8 · $1,600",
      "Two revision rounds included; further changes at $95/hr",
      "Full IP transfers to you on final payment",
    ],
  ),
  build(
    "mobile",
    "Mobile app",
    "mobile",
    [
      "iOS and Android app, about 10 weeks.",
      "Price: $14,000, payable on completion",
      "App Store submission and any tweaks you need are included",
    ],
    [
      "Phase 1 — Discovery & UX flows · Week 1–2 · $2,800",
      "Phase 2 — React Native build: Expo, Supabase auth · Week 3–7 · $7,000",
      "Phase 3 — Push notifications & offline sync · Week 8–9 · $2,800",
      "Phase 4 — Store submission (Apple + Google) & handover · Week 10 · $1,400",
      "40% deposit, then payment on each phase sign-off",
    ],
  ),
  build(
    "ecommerce",
    "E-commerce",
    "ecommerce",
    [
      "New online store, live in about 5 weeks.",
      "Price: $6,500 all in",
      "We'll migrate your products and make it look great",
    ],
    [
      "Phase 1 — Catalogue audit & migration plan · Week 1 · $1,300",
      "Phase 2 — Storefront: Next.js + Shopify Storefront API · Week 2–4 · $3,250",
      "Phase 3 — Checkout, payments & tax configuration · Week 4 · $1,300",
      "Phase 4 — Launch, 301 redirects & 30 days monitoring · Week 5 · $650",
      "Product photography and copy supplied by you; two revision rounds",
    ],
  ),
];
