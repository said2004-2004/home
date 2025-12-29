import React, { useEffect, useMemo } from "react";
import { NavLink } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

function PublicMobileMenu({ open, onClose }) {
  const { isRTL, t, lang } = useLanguage();
  const isAr = lang === "ar";

  const links = useMemo(
    () => [
      { to: "/", label: t("home") },
      { to: "/about", label: t("about") },
      { to: "/how-it-works", label: t("howItWorks") },
      { to: "/faq", label: t("faq") },
      { to: "/contact", label: t("contact") },
    ],
    [t]
  );

  // Lock scroll while menu is open
  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  return (
    <div
      className={[
        "fixed inset-0 z-40 md:hidden",
        open ? "pointer-events-auto" : "pointer-events-none",
      ].join(" ")}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div
        className={[
          "absolute inset-0 bg-black/50 backdrop-blur-[2px]",
          "transition-opacity duration-300 ease-out",
          open ? "opacity-100" : "opacity-0",
        ].join(" ")}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        className={[
          "absolute inset-y-0 w-[19rem] max-w-[85vw] bg-neutral-950 shadow-2xl",
          "transition-transform duration-300 ease-[cubic-bezier(0.2,0.9,0.2,1)]",
          // Arabic (RTL): open from the RIGHT (slides right -> left)
          // English (LTR): open from the LEFT (slides left -> right)
          isRTL ? "right-0" : "left-0",
          open ? "translate-x-0" : isRTL ? "translate-x-full" : "-translate-x-full",
        ].join(" ")}
      >
        <button
          type="button"
          onClick={onClose}
          className={[
            "absolute top-3",
            isRTL ? "left-3" : "right-3",
            "w-10 h-10 rounded-2xl border border-neutral-800",
            "inline-flex items-center justify-center",
            "text-neutral-200 hover:bg-neutral-900 transition",
          ].join(" ")}
          aria-label={isAr ? "إغلاق" : "Close"}
        >
          ✕
        </button>

        <div className="p-4 pt-14">
          <div className="mb-4">
            <div className="text-sm font-bold text-white">{t("appNamePublic")}</div>
            <div className="text-xs text-neutral-400 mt-1">{t("publicTaglineShort")}</div>
          </div>

          {/* Primary nav (vertical) */}
          <div className={"flex flex-col gap-2 " + (isRTL ? "text-right" : "text-left")}
          >
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={onClose}
                className={({ isActive }) =>
                  [
                    "px-4 py-3 rounded-2xl border text-sm font-medium transition",
                    isActive
                      ? "bg-white text-neutral-950 border-white"
                      : "bg-neutral-950 text-neutral-200 border-neutral-800 hover:bg-neutral-900",
                  ].join(" ")
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>

          <div className="mt-6 border-t border-neutral-800 pt-4" />

          {/* Auth links */}
          <div className={"grid grid-cols-1 gap-2 " + (isRTL ? "text-right" : "text-left")}
          >
            <NavLink
              to="/login"
              onClick={onClose}
              className={({ isActive }) =>
                [
                  "px-4 py-3 rounded-2xl border text-sm font-semibold transition text-center",
                  isActive
                    ? "bg-white text-neutral-950 border-white"
                    : "bg-neutral-950 text-neutral-200 border-neutral-800 hover:bg-neutral-900",
                ].join(" ")
              }
            >
              {t("signIn")}
            </NavLink>

            <NavLink
              to="/register"
              onClick={onClose}
              className="px-4 py-3 rounded-2xl border border-white bg-white text-neutral-950 hover:bg-neutral-100 transition text-center text-sm font-semibold"
            >
              {t("createAccount")}
            </NavLink>
          </div>

          <div className="mt-6 border-t border-neutral-800 pt-4">
            <div className="text-xs text-neutral-400">
              {t("legalInFooterHint")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PublicMobileMenu;
