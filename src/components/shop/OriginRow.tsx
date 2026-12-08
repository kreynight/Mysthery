"use client";

import Flag from "@/components/shop/Flag";
import { setOrigin, useCart } from "@/lib/cart";

const LABEL: Record<string, string> = { UK: "England", USA: "USA" };

export default function OriginRow({ origins }: { origins: string[] }) {
  const { origin } = useCart();
  const pick = (c: string | null) => {
    setOrigin(c);
  };
  const all: (string | null)[] = [null, ...origins];

  return (
    <div id="origins" className="scroll-mt-24 mb-5">
      <p className="text-[11px] tracking-[0.25em] uppercase text-[#7a5a3c] mb-2">Where it grows</p>
      <div className="-mx-5 flex gap-4 md:gap-6 overflow-x-auto px-5 pb-2 snap-x [scrollbar-width:none]">
        {all.map((country) => {
          const active = origin === country;
          return (
            <button
              key={country || "all"}
              type="button"
              onClick={() => pick(country)}
              aria-pressed={active}
              className="snap-start shrink-0 flex flex-col items-center gap-2 w-[68px] group"
            >
              <span
                className={`rounded-full p-1 transition-all ${
                  active ? "ring-2 ring-[#7a5a3c] ring-offset-2 ring-offset-[#eef2e6]" : "ring-1 ring-[#2b3a28]/15 group-hover:ring-[#7a5a3c]/60"
                }`}
              >
                <Flag country={country} size={52} className="block rounded-full" />
              </span>
              <span className="text-[13px] text-[#2b3a28] leading-tight">{country ? LABEL[country] || country : "All teas"}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
