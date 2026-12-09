import { getMixRules, getMixSetting, getPublicTeas } from "@/lib/teas";
import { FAMILY_ORDER, isMixable, type PublicTea } from "@/lib/mix";
import { PHOTOS, teaPhoto } from "@/lib/photos";
import { FREE_SHIP_FROM, SHIPPING_SINGLE, TEA_PRICE } from "@/lib/pricing";
import { formatPrice } from "@/lib/format";
import Link from "next/link";
import type { ReactNode } from "react";
import HeroSlides, { type Slide } from "@/components/shop/HeroSlides";
import OriginRow from "@/components/shop/OriginRow";
import ShopGrid, { type ShopTea } from "@/components/shop/ShopGrid";
import { FLAG_COUNTRIES } from "@/components/shop/Flag";
import MixGenerator from "@/components/MixGenerator";

export const dynamic = "force-dynamic";

const SLIDES: Slide[] = [
  {
    image: PHOTOS.hero,
    alt: "A glass cup of tea surrounded by loose leaves and herbs",
    eyebrow: "The mystery blend",
    title: "Pick a mood. We pick the tea.",
    body: "Pull the lever and we blend 2 to 3 teas from our shelf into a one-of-a-kind pouch, mixed by hand when you order.",
    cta: "Try the blend machine",
    href: "#mix",
  },
  {
    image: PHOTOS.library,
    alt: "Assorted herbal teas and spices on wooden spoons",
    eyebrow: "Individual teas",
    title: "Every tea on our shelf.",
    body: `Know what you like? Buy any tea on its own, from ${formatPrice(TEA_PRICE).replace(".00", "")} a pouch. Free shipping on ${FREE_SHIP_FROM} or more.`,
    cta: "Shop individual teas",
    href: "#shop",
    origin: null,
    filter: null,
  },
  {
    image: PHOTOS.women,
    alt: "A woman preparing herbal tea with dried flowers, herbs and glass teapots",
    eyebrow: "Women's health & wellness",
    title: "Teas women have trusted for generations.",
    body: "Raspberry leaf, fennel, sage, goji and more, brewed across cultures for the cycle, after birth, menopause and everyday care.",
    cta: "Shop women's wellness",
    href: "#shop",
    origin: null,
    filter: "use:g:women",
  },
  {
    image: PHOTOS.origins,
    alt: "Rows of tea bushes on a green hillside",
    eyebrow: "Shop by origin",
    title: "From Yunnan to Darjeeling to Kyoto.",
    body: "Pu-erh, Darjeeling, gyokuro, Earl Grey, Haitian bush teas and more, sold by the pouch.",
    cta: "Where it grows",
    href: "#origins",
  },
  {
    image: PHOTOS.rare,
    alt: "Dried tea leaves in a glass",
    eyebrow: "Rare finds",
    title: "Aged pu-erh. Small-batch oolong.",
    body: "Tasting pouches of the rarer teas on our shelf, so you can try one before you commit.",
    cta: "See rare teas",
    href: "#shop",
    origin: null,
    filter: "rare",
  },
  {
    image: PHOTOS.notes,
    alt: "Close-up of loose dry tea leaves",
    eyebrow: "The Tea Library",
    title: "Know your tea before you steep.",
    body: "Tasting notes, caffeine levels and where each tea comes from, all in one place.",
    cta: "Open the Library",
    href: "/teas",
  },
];

function Step({ n, children }: { n: number; children: ReactNode }) {
  return (
    <li className="flex items-start gap-2.5 text-left">
      <span className="shrink-0 grid place-items-center w-6 h-6 rounded-full bg-[#2b3a28] text-[#eef2e6] text-xs font-semibold mt-px">{n}</span>
      <span className="text-sm text-[#2b3a28] leading-snug">{children}</span>
    </li>
  );
}

function DownArrow() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="nudge-down">
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  );
}

/** Right under the slideshow: the two ways to buy, so nobody has to guess. */
function TwoWays() {
  const cards = [
    {
      n: 1,
      eyebrow: "Can't decide?",
      title: "Get a mystery blend",
      body: "Pull the lever and we match you with a one-of-a-kind blend of 2 to 3 teas. Pick a mood first if you like.",
      cta: "Pull the lever",
      href: "#mix",
    },
    {
      n: 2,
      eyebrow: "Know what you like?",
      title: "Shop individual teas",
      body: "Choose any tea on our shelf and buy it on its own, by the pouch. Filter by country, style or traditional wellness use.",
      cta: "Browse teas",
      href: "#shop",
    },
  ];
  return (
    <section aria-labelledby="two-ways" className="max-w-6xl mx-auto px-5 pt-10 md:pt-14">
      <div className="text-center mb-6">
        <p className="text-[11px] tracking-[0.3em] uppercase text-[#7a5a3c] mb-1">How to shop</p>
        <h2 id="two-ways" className="font-display text-3xl md:text-4xl text-[#2b3a28]">Two ways to find your tea</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-5">
        {cards.map((c) => (
          <a
            key={c.n}
            href={c.href}
            className="group flex items-start gap-4 rounded-3xl bg-[#fbf8f2] ring-1 ring-[#2b3a28]/12 p-5 md:p-7 hover:ring-[#2b3a28]/40 hover:shadow-md transition-all"
          >
            <span className="shrink-0 grid place-items-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#2b3a28] text-[#eef2e6] font-display text-lg md:text-xl">
              {c.n}
            </span>
            <span className="min-w-0">
              <span className="block text-[11px] tracking-[0.25em] uppercase text-[#7a5a3c] mb-1">{c.eyebrow}</span>
              <span className="block font-display text-2xl md:text-3xl text-[#2b3a28] leading-tight mb-1.5">{c.title}</span>
              <span className="block text-sm text-stone-600 leading-relaxed mb-3">{c.body}</span>
              <span className="inline-flex items-center gap-1.5 text-xs tracking-[0.18em] uppercase font-semibold text-[#2b3a28] border-b border-[#2b3a28]/40 group-hover:border-[#2b3a28] pb-0.5">
                {c.cta} <DownArrow />
              </span>
            </span>
          </a>
        ))}
      </div>
      <p className="text-center text-sm text-stone-600 mt-4">
        Want tasting notes and caffeine levels first?{" "}
        <Link href="/teas" className="text-[#2b3a28] font-medium underline underline-offset-2 hover:text-[#7a5a3c]">
          Browse the Tea Library
        </Link>
      </p>
    </section>
  );
}

/** Mixes the shelf so the first rows show a spread of styles and origins, not one country or family. */
function interleave(teas: PublicTea[]): PublicTea[] {
  const groups = new Map<string, PublicTea[]>();
  for (const t of [...teas].sort((a, b) => a.name.localeCompare(b.name))) {
    const g = groups.get(t.family) || [];
    g.push(t);
    groups.set(t.family, g);
  }
  // Within each family, alternate countries so no one origin bunches up.
  const spread = [...groups.values()].map((g) => {
    const byCountry = new Map<string, PublicTea[]>();
    for (const t of g) byCountry.set(t.country || "", [...(byCountry.get(t.country || "") || []), t]);
    const lanes = [...byCountry.values()];
    const out: PublicTea[] = [];
    for (let i = 0; out.length < g.length; i++) for (const l of lanes) if (l[i]) out.push(l[i]);
    return out;
  });
  const order = FAMILY_ORDER.filter((f) => groups.has(f));
  const lanes = [...order.map((f) => spread[[...groups.keys()].indexOf(f)]), ...[...groups.keys()].filter((f) => !order.includes(f)).map((f) => spread[[...groups.keys()].indexOf(f)])];
  const out: PublicTea[] = [];
  for (let i = 0; out.length < teas.length; i++) for (const l of lanes) if (l[i]) out.push(l[i]);
  return out;
}

export default async function Home() {
  let teas: PublicTea[] = [];
  const [rules, setting] = await Promise.all([getMixRules(), getMixSetting()]);
  try {
    teas = await getPublicTeas();
  } catch {
    teas = [];
  }
  const mixable = teas.filter((t) => isMixable(t, rules));
  // Mix-only teas (last few grams) still show, with a note, as long as they can go in a mix.
  const forSale: ShopTea[] = interleave(teas.filter((t) => t.offer || (t.mixOnly && isMixable(t, rules)))).map((t) => ({ ...t, photo: teaPhoto(t) }));
  const origins = FLAG_COUNTRIES.filter((c) => forSale.some((t) => t.country === c)).sort((a, b) =>
    (a === "UK" ? "England" : a).localeCompare(b === "UK" ? "England" : b)
  );

  return (
    <div>
      <HeroSlides slides={SLIDES} />

      <TwoWays />

      <section id="mix" className="scroll-mt-20 mt-12 md:mt-16 bg-[#e4e9da]">
        <div className="max-w-6xl mx-auto px-5 py-12 md:py-16">
          <div className="text-center mb-7">
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#7a5a3c] mb-1">
              Option 1 · Mystery blend
            </p>
            <h2 className="font-display text-3xl md:text-5xl text-[#2b3a28]">The blend machine</h2>
            <p className="text-sm md:text-base text-stone-700 mt-2 max-w-lg mx-auto">
              Not sure what to get? Pull the lever and we&apos;ll match you with a one-of-a-kind blend of 2 to 3 teas from our shelf,
              mixed by hand when you order.
            </p>
            <ol className="mt-5 mx-auto max-w-xl grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-4">
              <Step n={1}>Pick a taste, feel or caffeine level. Optional.</Step>
              <Step n={2}>Pull the lever to see your blend.</Step>
              <Step n={3}>Love it? Add it to your cart. If not, pull again.</Step>
            </ol>
          </div>
          {!setting.isEnabled ? (
            <p className="text-sm text-stone-500 text-center py-10">Custom mixes are paused right now. Check back soon.</p>
          ) : mixable.length < 2 ? (
            <p className="text-sm text-stone-500 text-center py-10">The shelf is being restocked. Check back soon.</p>
          ) : (
            <MixGenerator teas={mixable} rules={rules} setting={setting} />
          )}

          {forSale.length > 0 && (
            <div className="mt-10 text-center">
              <p className="text-sm text-stone-700">Rather pick your own?</p>
              <a
                href="#shop"
                className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#2b3a28] text-[#2b3a28] px-6 py-3 text-xs tracking-[0.18em] uppercase font-semibold hover:bg-[#2b3a28] hover:text-[#f5f7ef] transition-colors"
              >
                Scroll down for individual teas <DownArrow />
              </a>
            </div>
          )}
        </div>
      </section>

      {forSale.length === 0 ? (
        <p className="text-sm text-stone-500 text-center py-16">The shelf is being restocked. Check back soon.</p>
      ) : (
        <ShopGrid teas={forSale} top={<OriginRow origins={origins} />} />
      )}

      {forSale.length > 0 && (
        <p className="max-w-6xl mx-auto px-5 mt-10 text-center text-sm text-stone-600">
          Looking for tasting notes, caffeine levels or a tea that&apos;s sold out?{" "}
          <Link href="/teas" className="text-[#2b3a28] font-medium underline underline-offset-2 hover:text-[#7a5a3c]">
            See the full Tea Library
          </Link>
        </p>
      )}

      <section className="max-w-6xl mx-auto px-5 mt-16 md:mt-24">
        <div className="rounded-3xl bg-[#2b3a28] text-[#eef2e6] px-6 py-8 md:px-10 md:py-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            ["Hand-blended", "Every pouch is weighed and sealed by hand when you order."],
            ["Shipping", `${formatPrice(SHIPPING_SINGLE)} on one pouch, free on ${FREE_SHIP_FROM} or more. US only for now.`],
            ["The library", "Notes, caffeine levels and origins for every tea. Find it in the menu under Tea Library."],
          ].map(([t, d]) => (
            <div key={t}>
              <p className="font-display text-xl text-[#e9dcc6] mb-1">{t}</p>
              <p className="text-sm text-[#cfd9c3] leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
