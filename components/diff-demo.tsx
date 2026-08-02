"use client";

import { useState } from "react";
import { TABS } from "@/lib/diffs";

/**
 * The hero. Owns the one piece of state on the page: which proposal is shown.
 * The static left-column copy arrives as `children` — server-rendered, never hydrated.
 */
export default function DiffDemo({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState(0);
  const tab = TABS[active];

  return (
    <div className="grid gap-12 lg:grid-cols-[42fr_58fr] lg:items-start lg:gap-14">
      {/* min-w-0: grid children default to min-width:auto, so the `white-space: pre`
          diff lines would otherwise stretch the whole hero past the viewport. */}
      <div className="min-w-0">
        <p className="label">For freelance developers</p>
        <p className="mt-4 text-[0.72rem] sm:text-[0.82rem] whitespace-nowrap overflow-x-auto">
          <span className="text-[color:var(--color-rule)]">$</span> git diff
          --no-index {tab.slug}-proposal-old.md {tab.slug}-proposal-aeto.md
          <span className="cursor" aria-hidden="true" />
        </p>
        {children}
      </div>

      <div className="min-w-0">
        <div role="tablist" aria-label="Example proposals" className="flex gap-6">
          {TABS.map((t, i) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls="diff-panel"
              onClick={() => setActive(i)}
              className={`pb-2 text-[0.82rem] border-b-2 ${
                i === active
                  ? "border-[color:var(--color-ink)] font-bold"
                  : "border-transparent text-[color:var(--color-rule)] hover:text-[color:var(--color-ink)]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-5 border-2 border-[color:var(--color-ink)] rounded-[2px] shadow-flat bg-[color:var(--color-paper)]">
          <div className="flex items-center gap-2 border-b-2 border-[color:var(--color-ink)] px-3 py-2">
            <span className="flex gap-1.5" aria-hidden="true">
              <i className="block size-2.5 rounded-full bg-[color:var(--color-rule)]" />
              <i className="block size-2.5 rounded-full bg-[color:var(--color-rule)]" />
              <i className="block size-2.5 rounded-full bg-[color:var(--color-rule)]" />
            </span>
            <span className="flex-1 text-center text-[0.75rem] text-[color:var(--color-rule)]">
              proposal.diff
            </span>
            <span className="w-[46px]" aria-hidden="true" />
          </div>

          <div id="diff-panel" role="tabpanel" className="overflow-x-auto py-3">
            {tab.lines.map((line, i) => (
              <div
                key={i}
                className={`diff-line ${
                  line.kind === "add" ? "diff-add" : line.kind === "del" ? "diff-del" : ""
                }`}
              >
                <span className="diff-num">{i + 1}</span>
                <span>{line.text}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-4 text-[0.78rem] text-[color:var(--color-rule)]">
          <span className="text-[color:var(--color-accept)]">✓</span> ACCEPTED — client
          viewed 3×, signed in 2 days
        </p>
      </div>
    </div>
  );
}
