"use client";

import { useMemo } from "react";
import { USE_GROUPS, USE_ORDER, USE_TAGS, groupValue, matchesUse } from "@/lib/traditionalUses";

/** Short chip labels for the groups, so the row fits a phone. */
const SHORT: Record<string, string> = {
  women: "Women's health",
  cold: "Colds & cold season",
  cleanse: "Blood wash & cleanse",
  digest: "Digestion",
  calm: "Calm & sleep",
  energy: "Energy & focus",
  ritual: "Tonics & rituals",
};

function chip(active: boolean, accent = false) {
  if (active) return "bg-[#2b3a28] text-[#f5f7ef] border-[#2b3a28]";
  if (accent) return "bg-[#f3e6e4] border-[#9a5b54]/40 text-[#6f3b35] hover:border-[#9a5b54]";
  return "border-[#2b3a28]/20 text-[#2b3a28] hover:border-[#2b3a28]";
}

/**
 * Filter by traditional wellness use: one chip per group (women's health first),
 * the group's single uses once a group is picked, and a dropdown with every use.
 */
export default function UseFilter({
  teas,
  value,
  onChange,
  label = "Traditional wellness use",
}: {
  teas: { uses: string[] }[];
  value: string | null;
  onChange: (v: string | null) => void;
  label?: string;
}) {
  const counts = useMemo(() => {
    const c = new Map<string, number>();
    for (const g of USE_GROUPS) c.set(groupValue(g.key), teas.filter((t) => matchesUse(t.uses, groupValue(g.key))).length);
    for (const k of USE_ORDER) c.set(k, teas.filter((t) => t.uses.includes(k)).length);
    return c;
  }, [teas]);

  const groups = USE_GROUPS.filter((g) => (counts.get(groupValue(g.key)) || 0) > 0);
  const activeGroup = value ? (value.startsWith("g:") ? value.slice(2) : USE_TAGS[value]?.group) : null;
  const subUses = activeGroup ? USE_ORDER.filter((k) => USE_TAGS[k].group === activeGroup && (counts.get(k) || 0) > 0) : [];
  const groupInfo = USE_GROUPS.find((g) => g.key === activeGroup);

  if (groups.length === 0) return null;

  return (
    <div className="mb-5">
      <div className="flex items-center justify-between gap-3 mb-2">
        <p className="text-[11px] tracking-[0.25em] uppercase text-[#7a5a3c]">{label}</p>
        <label className="relative shrink-0">
          <span className="sr-only">Every traditional use</span>
          <select
            value={value || ""}
            onChange={(e) => onChange(e.target.value || null)}
            className="appearance-none rounded-full border border-[#2b3a28]/25 bg-white/70 pl-3 pr-8 py-1.5 text-[12.5px] text-[#2b3a28] max-w-[46vw] sm:max-w-none truncate focus:outline-none focus:ring-2 focus:ring-[#7a5a3c]/40"
          >
            <option value="">All uses ({teas.length})</option>
            {groups.map((g) => (
              <optgroup key={g.key} label={g.label}>
                <option value={groupValue(g.key)}>
                  All: {g.label} ({counts.get(groupValue(g.key))})
                </option>
                {USE_ORDER.filter((k) => USE_TAGS[k].group === g.key && (counts.get(k) || 0) > 0).map((k) => (
                  <option key={k} value={k}>
                    {USE_TAGS[k].label} ({counts.get(k)})
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#2b3a28]">
            <path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </label>
      </div>

      <div className="-mx-5 px-5 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
        <button
          type="button"
          aria-pressed={!value}
          onClick={() => onChange(null)}
          className={`shrink-0 rounded-full px-3.5 py-2 text-[13px] border transition-colors ${chip(!value)}`}
        >
          All uses
        </button>
        {groups.map((g) => {
          const v = groupValue(g.key);
          const active = activeGroup === g.key;
          return (
            <button
              key={g.key}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(active && value === v ? null : v)}
              className={`shrink-0 rounded-full px-3.5 py-2 text-[13px] border transition-colors ${chip(active, g.key === "women")}`}
            >
              {SHORT[g.key] || g.label}
              <span className={`ml-1.5 text-[11px] ${active ? "text-[#cfd9c3]" : "text-stone-500"}`}>{counts.get(v)}</span>
            </button>
          );
        })}
      </div>

      {groupInfo && subUses.length > 0 && (
        <div className="mt-1.5 rounded-2xl bg-white/60 ring-1 ring-[#2b3a28]/10 px-3.5 py-3">
          <p className="text-[12.5px] text-stone-600 leading-snug mb-2">{groupInfo.blurb}</p>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              aria-pressed={value === groupValue(groupInfo.key)}
              onClick={() => onChange(groupValue(groupInfo.key))}
              className={`rounded-full px-3 py-1.5 text-[12.5px] border transition-colors ${chip(value === groupValue(groupInfo.key))}`}
            >
              All
            </button>
            {subUses.map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={value === k}
                onClick={() => onChange(value === k ? groupValue(groupInfo.key) : k)}
                className={`rounded-full px-3 py-1.5 text-[12.5px] border transition-colors ${chip(value === k)}`}
              >
                {USE_TAGS[k].label}
                <span className={`ml-1 text-[11px] ${value === k ? "text-[#cfd9c3]" : "text-stone-500"}`}>{counts.get(k)}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/** Reads ?use= from the address: a group key (women, cold, cleanse...) or a single use. */
export function readUseFromSearch(search: string): string | null {
  const raw = new URLSearchParams(search).get("use");
  if (!raw) return null;
  if (USE_GROUPS.some((g) => g.key === raw)) return groupValue(raw);
  if (raw.startsWith("g:") && USE_GROUPS.some((g) => g.key === raw.slice(2))) return raw;
  return USE_TAGS[raw] ? raw : null;
}

/** Writes the use filter into the address without reloading, so a filtered shelf can be shared. */
export function writeUseToUrl(value: string | null) {
  const url = new URL(window.location.href);
  if (!value) url.searchParams.delete("use");
  else url.searchParams.set("use", value.startsWith("g:") ? value.slice(2) : value);
  window.history.replaceState(window.history.state, "", url.toString());
}
