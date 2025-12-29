import React, { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";

/**
 * Accordion item
 * - Black/white, dashboard-like
 * - Useful on mobile when converting content into collapsible lists
 */
export function AccordionItem({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const { isRTL } = useLanguage();

  return (
    <div className="border border-neutral-200 rounded-2xl bg-white shadow-sm overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={
          "w-full px-4 py-3 flex items-center justify-between gap-3 text-sm font-semibold " +
          "hover:bg-neutral-50 transition"
        }
        aria-expanded={open}
      >
        <span className="text-neutral-900">{title}</span>
        <span
          className={
            "shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full border border-neutral-200 " +
            "text-neutral-700"
          }
          aria-hidden="true"
        >
          {/* Chevron */}
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={
              "transition-transform duration-200 " +
              (open ? "rotate-180" : "rotate-0")
            }
          >
            <path
              d="M6 9l6 6 6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>
      {open ? (
        <div className={"px-4 pb-4 text-sm text-neutral-700 " + (isRTL ? "text-right" : "text-left")}>
          {children}
        </div>
      ) : null}
    </div>
  );
}
