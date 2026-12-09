"use client";

import Image from "next/image";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import Flag from "@/components/shop/Flag";
import { FAMILIES, type PublicTea } from "@/lib/mix";
import { formatPrice } from "@/lib/format";
import { addTea, setOrigin, useCart } from "@/lib/cart";
import type { TeaPhoto } from "@/lib/photos";
import UseFilter, { readUseFromSearch, writeUseToUrl } from "@/components/shop/UseFilter";
import { TRADITION_NOTE, groupValue, isUseValue, matchesUse, labelForUse, labelsForUses } from "@/lib/traditionalUses";

export type ShopTea = PublicTea & { photo: TeaPhoto };

const FIRST = 12;
const LABEL: Record<string, string> = { UK: "England" };

function price(cents: number) {
  return formatPrice(cents).replace(".00", "");
}

/** Sends a mix-only tea to the blend machine, which pulls a mix with it inside. */
export function blendWith(teaId: string) {
  window.dispatchEvent(new CustomEvent("mystherie:blend-with", { detail: teaId }));
  document.getElementById("mix")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Card({ tea, priority }: { tea: ShopTea; priority: boolean }) {
  if (!tea.offer) return <MixOnlyCard tea={tea} priority={priority} />;
  return <SingleCard tea={tea} priority={priority} />;
}

function Photo({ tea, priority }: { tea: ShopTea; priority: boolean }) {
  return (
    <Image
      src={tea.photo.src}
      alt={tea.photo.own ? tea.name : ""}
      fill
      priority={priority}
      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
      className="object-cover transition-transform duration-700 group-hover:scale-105"
      style={{ objectPosition: tea.photo.position }}
    />
  );
}

/** A tea down to its last few grams: shown with a note, and offered only inside a mix. */
function MixOnlyCard({ tea, priority }: { tea: ShopTea; priority: boolean }) {
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#dfe6d3]">
        <Photo tea={tea} priority={priority} />
        <div className="absolute top-2 left-2 flex flex-wrap gap-1">
          <span className="rounded-full bg-[#7a5a3c] text-[#fbf6ef] text-[9.5px] tracking-wider uppercase px-2 py-1">Mix only</span>
        </div>
        {tea.country && (
          <span className="absolute top-2 right-2 rounded-full bg-[#fbf6ef]/90 p-0.5 shadow-sm" title={tea.country}>
            <Flag country={tea.country} size={22} className="block rounded-full" />
          </span>
        )}
        <button
          type="button"
          onClick={() => blendWith(tea.id)}
          aria-label={`Blend ${tea.name} into a Mysthérie mix`}
          className="absolute bottom-2 right-2 h-10 min-w-10 px-3 rounded-full bg-[#fbf6ef] text-[#2b3a28] text-xs font-semibold tracking-wide shadow-md ring-1 ring-[#2b3a28]/20 hover:bg-white transition-colors"
        >
          Blend it
        </button>
      </div>
      <div className="pt-2.5 px-0.5">
        <h3 className="text-[15px] leading-snug text-[#2b3a28] font-medium">{tea.name}</h3>
        <p className="text-xs text-stone-500 mt-0.5 line-clamp-1">
          {[tea.category, tea.note].filter(Boolean).join(" · ") || FAMILIES[tea.family]?.label}
        </p>
        <p className="text-[12px] leading-snug text-[#5b4532] mt-1">{MIX_ONLY_NOTE}</p>
        <Uses tea={tea} />
      </div>
    </article>
  );
}

/** "Traditionally: ..." and any caution, under a card's name. */
function Uses({ tea }: { tea: ShopTea }) {
  if (tea.uses.length === 0) return null;
  return (
    <>
      <p className="text-[11.5px] leading-snug text-[#3d4a3a] mt-1 line-clamp-2">
        <span className="text-stone-500">Traditionally: </span>
        {labelsForUses(tea.uses).join(" · ")}
      </p>
      {tea.caution && <p className="text-[10.5px] leading-snug text-[#7a5a3c] mt-0.5">{tea.caution}</p>}
    </>
  );
}

export const MIX_ONLY_NOTE = "Last few grams. Available only in a Mysthérie mix.";

function SingleCard({ tea, priority }: { tea: ShopTea; priority: boolean }) {
  const offer = tea.offer!;
  const [added, setAdded] = useState(false);
  const label = offer.tasting ? `${offer.grams} g tasting pouch` : "1 oz pouch";
  const add = () => {
    addTea({ teaId: tea.id, name: tea.name, label, price: offer.price, image: tea.photo.src.startsWith("/") ? tea.photo.src : tea.photo.src.replace("w=800", "w=200") });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#dfe6d3]">
        <Photo tea={tea} priority={priority} />
        <div className="absolute top-2 left-2 flex flex-wrap gap-1">
          {offer.rare && <span className="rounded-full bg-[#7a5a3c] text-[#fbf6ef] text-[9.5px] tracking-wider uppercase px-2 py-1">Rare</span>}
          {offer.tasting && <span className="rounded-full bg-[#fbf6ef]/90 text-[#5b4532] text-[9.5px] tracking-wider uppercase px-2 py-1">Tasting size</span>}
        </div>
        {tea.country && (
          <span className="absolute top-2 right-2 rounded-full bg-[#fbf6ef]/90 p-0.5 shadow-sm" title={tea.country}>
            <Flag country={tea.country} size={22} className="block rounded-full" />
          </span>
        )}
        <button
          type="button"
          onClick={add}
          aria-label={`Add ${tea.name} to cart, ${price(offer.price)}`}
          className="absolute bottom-2 right-2 h-10 min-w-10 px-3 rounded-full bg-[#2b3a28] text-[#f5f7ef] text-xs font-semibold tracking-wide shadow-md hover:bg-[#1e2a1c] transition-colors"
        >
          {added ? "Added ✓" : "+ Add"}
        </button>
      </div>
      <div className="pt-2.5 px-0.5">
        <h3 className="text-[15px] leading-snug text-[#2b3a28] font-medium">{tea.name}</h3>
        <p className="text-xs text-stone-500 mt-0.5 line-clamp-1">
          {[tea.category, tea.note].filter(Boolean).join(" · ") || FAMILIES[tea.family]?.label}
        </p>
        <p className="text-sm text-[#5b4532] font-semibold mt-1">
          {price(offer.price)} <span className="text-[11px] font-normal text-stone-500">· {offer.tasting ? `${offer.grams} g` : "1 oz"}</span>
        </p>
        <Uses tea={tea} />
      </div>
    </article>
  );
}

/** Jumps to the tea grid with a filter set, e.g. from a hero slide: "rare", or a use like "use:g:women". */
export function showShop(filter: string | null) {
  window.dispatchEvent(new CustomEvent("mystherie:shop-filter", { detail: filter }));
}

const RARE = "__rare";

export default function ShopGrid({ teas, top }: { teas: ShopTea[]; top?: ReactNode }) {
  const { origin } = useCart();
  const [family, setFamily] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [use, setUseState] = useState<string | null>(null);

  const setUse = (v: string | null) => {
    setUseState(v);
    setShowAll(false);
    writeUseToUrl(v);
  };

  // A link like /?use=women#shop opens the shelf already filtered.
  useEffect(() => {
    const v = readUseFromSearch(window.location.search);
    if (!v) return;
    const t = window.setTimeout(() => {
      setUseState(v);
      document.getElementById("shop")?.scrollIntoView({ block: "start" });
    }, 250);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const on = (e: Event) => {
      const f = (e as CustomEvent<string | null>).detail;
      if (f && f.startsWith("use:")) {
        const v = f.slice(4);
        setFamily(null);
        setUseState(isUseValue(v) ? v : null);
        writeUseToUrl(isUseValue(v) ? v : null);
      } else {
        setFamily(f === "rare" ? RARE : null);
        setUseState(null);
        writeUseToUrl(null);
      }
      setShowAll(false);
    };
    window.addEventListener("mystherie:shop-filter", on);
    return () => window.removeEventListener("mystherie:shop-filter", on);
  }, []);

  const families = useMemo(() => {
    const seen = new Map<string, number>();
    for (const t of teas) if (!origin || t.country === origin) seen.set(t.family, (seen.get(t.family) || 0) + 1);
    return [...seen.entries()].filter(([f]) => FAMILIES[f] && f !== "unverified").sort((a, b) => b[1] - a[1]);
  }, [teas, origin]);

  const hasRare = teas.some((t) => t.offer?.rare && (!origin || t.country === origin));
  const styled = teas.filter(
    (t) => (!origin || t.country === origin) && (!family || (family === RARE ? !!t.offer?.rare : t.family === family))
  );
  const list = styled.filter((t) => matchesUse(t.uses, use));
  const womenCount = teas.filter((t) => matchesUse(t.uses, groupValue("women"))).length;
  const anyFilter = !!origin || !!family || !!use;
  const shown = showAll ? list : list.slice(0, FIRST);

  return (
    <section id="shop" className="max-w-6xl mx-auto px-5 pt-12 md:pt-20 scroll-mt-20">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-2">
        <div>
          <p className="text-[11px] tracking-[0.3em] uppercase text-[#7a5a3c] mb-1">
            Option 2 · Individual teas
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-[#2b3a28]">
            {origin ? `Teas from ${LABEL[origin] || origin}` : use ? labelForUse(use) : "Shop individual teas"}
          </h2>
        </div>
        {origin && (
          <button type="button" onClick={() => setOrigin(null)} className="text-xs text-stone-600 underline underline-offset-2">
            Show all origins
          </button>
        )}
      </div>
      <p className="text-sm text-stone-600 max-w-xl mb-6">
        Know what you like? Every tea on our shelf, by the pouch. Tap <span className="font-semibold text-[#2b3a28]">+ Add</span> to put
        one in your cart. Filter by where it grows, by style or by traditional wellness use. Teas marked Mix only are down to their
        last few grams and go into a mystery blend instead.
      </p>

      {womenCount > 0 && (
        <div className="mb-7 rounded-3xl bg-[#f3e6e4] ring-1 ring-[#9a5b54]/20 px-5 py-5 md:px-7 md:py-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
          <div className="flex-1">
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#9a5b54] mb-1">Spotlight</p>
            <h3 className="font-display text-2xl md:text-3xl text-[#4a2a26] leading-tight">Women&apos;s health &amp; wellness</h3>
            <p className="text-sm text-[#5e3f3a] mt-1.5 max-w-xl leading-relaxed">
              Raspberry leaf, fennel, sage, goji and more: teas women across Europe, Asia, the Mediterranean and the Americas have
              brewed for the cycle, the weeks after birth, menopause and everyday care.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setFamily(null);
              setUse(groupValue("women"));
              document.getElementById("shop-filters")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="shrink-0 self-start md:self-auto rounded-full bg-[#6f3b35] text-[#fbf3f1] px-6 py-3 text-xs tracking-[0.18em] uppercase font-semibold hover:bg-[#5a2f2a] transition-colors"
          >
            Shop women&apos;s wellness · {womenCount}
          </button>
        </div>
      )}

      {top}

      <div id="shop-filters" className="scroll-mt-20" />
      <UseFilter teas={teas.filter((t) => !origin || t.country === origin)} value={use} onChange={setUse} />

      <p className="text-[11px] tracking-[0.25em] uppercase text-[#7a5a3c] mb-2">Style</p>
      <div className="-mx-5 px-5 flex gap-2 overflow-x-auto pb-4 [scrollbar-width:none]">
        {[{ key: null as string | null, label: "All" }, ...(hasRare ? [{ key: RARE, label: "Rare finds" }] : []), ...families.map(([f]) => ({ key: f, label: FAMILIES[f].label }))].map((c) => (
          <button
            key={c.key || "all"}
            type="button"
            aria-pressed={family === c.key}
            onClick={() => {
              setFamily(c.key);
              setShowAll(false);
            }}
            className={`shrink-0 rounded-full px-3.5 py-2 text-[13px] border transition-colors ${
              family === c.key ? "bg-[#2b3a28] text-[#f5f7ef] border-[#2b3a28]" : "border-[#2b3a28]/20 text-[#2b3a28] hover:border-[#2b3a28]"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {anyFilter && list.length > 0 && (
        <p className="text-[12px] text-stone-500 -mt-1 mb-4">
          {list.length} {list.length === 1 ? "tea" : "teas"} match.{" "}
          <button
            type="button"
            onClick={() => {
              setOrigin(null);
              setFamily(null);
              setUse(null);
            }}
            className="underline underline-offset-2 hover:text-[#2b3a28]"
          >
            Clear filters
          </button>
        </p>
      )}

      {list.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-sm text-stone-500">No teas match all of these filters right now.</p>
          <button
            type="button"
            onClick={() => {
              setOrigin(null);
              setFamily(null);
              setUse(null);
            }}
            className="mt-2 text-sm text-[#2b3a28] underline underline-offset-2"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-7 md:gap-x-5 md:gap-y-10">
          {shown.map((t, n) => (
            <Card key={t.id} tea={t} priority={n < 4} />
          ))}
        </div>
      )}

      {list.length > shown.length && (
        <div className="text-center mt-10">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="rounded-full border border-[#2b3a28] text-[#2b3a28] px-8 py-3.5 text-xs tracking-[0.2em] uppercase hover:bg-[#2b3a28] hover:text-[#f5f7ef] transition-colors"
          >
            View all teas
          </button>
        </div>
      )}

      <p className="mt-10 max-w-3xl text-[11px] leading-relaxed text-stone-500">{TRADITION_NOTE}</p>
    </section>
  );
}
