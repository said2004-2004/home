import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

/**
 * PublicTopbar
 * - Same visual language as Dashboard Topbar
 * - Desktop: show nav links + auth buttons
 * - Mobile: burger + language on opposite corners, mirrored with RTL
 * - Language toggle closes the mobile drawer first so users don't see the UI flip
 */
function PublicTopbar({ pageTitle, onToggleMenu, mobileOpen }) {
  const { lang, toggleLang, isRTL, t } = useLanguage();
  const isAr = lang === "ar";
  const [isSwitchingLang, setIsSwitchingLang] = useState(false);

  const brand = {
    nameAr: "منصة الأدوية",
    nameEn: "Pharma Platform",
    logoTextAr: "طب",
    logoTextEn: "PP",
  };

  const logoText = isAr ? brand.logoTextAr : brand.logoTextEn;
  const brandName = isAr ? brand.nameAr : brand.nameEn;

  const nav = [
    { to: "/", label: t("home") },
    { to: "/about", label: t("about") },
    { to: "/how-it-works", label: t("howItWorks") },
    { to: "/faq", label: t("faq") },
    { to: "/contact", label: t("contact") },
  ];

  const menuButton = (
    <button
      type="button"
      onClick={() => onToggleMenu && onToggleMenu()}
      className={
        "md:hidden shrink-0 inline-flex items-center justify-center " +
        "w-10 h-10 rounded-full border border-neutral-200 bg-white " +
        "shadow-sm active:scale-[0.98] transition"
      }
      aria-label={
        mobileOpen
          ? isAr
            ? "إغلاق القائمة"
            : "Close menu"
          : isAr
          ? "فتح القائمة"
          : "Open menu"
      }
    >
      <span className="sr-only">{isAr ? "القائمة" : "Menu"}</span>
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M4 7h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M4 17h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </button>
  );

  const handleToggleLang = () => {
    // UX requirement:
    // - Do not let users see the drawer/header "flip" direction while switching language.
    // - If the drawer is open, close it first, wait for the close animation, then toggle language.
    // - Briefly fade the corner icons during the switch.
    setIsSwitchingLang(true);

    const SWITCH_DELAY_MS = 340; // should be >= drawer close transition duration
    const FADE_OUT_MS = 420;

    if (mobileOpen && onToggleMenu) {
      onToggleMenu();
      window.setTimeout(() => {
        toggleLang();
      }, SWITCH_DELAY_MS);
      window.setTimeout(() => {
        setIsSwitchingLang(false);
      }, FADE_OUT_MS);
      return;
    }

    toggleLang();
    window.setTimeout(() => setIsSwitchingLang(false), 120);
  };

  const langButtonMobile = (
    <button
      type="button"
      onClick={handleToggleLang}
      className={
        "md:hidden shrink-0 inline-flex items-center justify-center " +
        "w-10 h-10 rounded-full border border-neutral-200 bg-white " +
        "shadow-sm active:scale-[0.98] transition"
      }
      aria-label={isAr ? "تبديل اللغة" : "Switch language"}
    >
      <span className="text-base" aria-hidden="true">
        🌐
      </span>
    </button>
  );

  const langButtonDesktop = (
    <button
      type="button"
      onClick={handleToggleLang}
      className={
        "hidden md:inline-flex shrink-0 items-center gap-2 " +
        "h-10 px-3 rounded-full border border-neutral-200 bg-white " +
        "text-sm font-medium hover:bg-neutral-50 transition"
      }
      aria-label={isAr ? "تبديل اللغة" : "Switch language"}
    >
      <span className="text-base">🌐</span>
      <span className="hidden sm:inline">{isAr ? "EN" : "AR"}</span>
    </button>
  );

  return (
    <header className="md:static h-14 md:h-16 border-b border-neutral-200 bg-white flex items-center justify-center">
      <div
        className={
          "w-full max-w-6xl px-3 md:px-6 lg:px-8 relative flex items-center gap-3"
        }
      >
        {/* Mobile corners (explicit, no layout flipping artifacts) */}
        <div
          className={
            "md:hidden absolute top-1/2 -translate-y-1/2 left-3 transition-opacity duration-200 " +
            (isSwitchingLang ? "opacity-0" : "opacity-100")
          }
        >
          {isRTL ? langButtonMobile : menuButton}
        </div>

        <div
          className={
            "md:hidden absolute top-1/2 -translate-y-1/2 right-3 transition-opacity duration-200 " +
            (isSwitchingLang ? "opacity-0" : "opacity-100")
          }
        >
          {isRTL ? menuButton : langButtonMobile}
        </div>

        {/* Brand + subtitle (centered on mobile, start on desktop) */}
        <div
          className={
            "flex-1 md:flex-none flex items-center gap-3 min-w-0 justify-center md:justify-start px-12 md:px-0 "}
        >
          <div className="shrink-0 w-9 h-9 md:w-10 md:h-10 rounded-2xl bg-neutral-950 text-white flex items-center justify-center font-bold">
            {logoText}
          </div>
          <div className={"min-w-0 " + (isRTL ? "text-right" : "text-left")}>
            <p className="font-semibold text-sm md:text-base truncate">{brandName}</p>
            {pageTitle ? <p className="text-[11px] text-neutral-500 md:hidden truncate">{pageTitle}</p> : null}
          </div>
        </div>

        {/* Mobile buttons rendered in absolute corners above */}

        {/* Desktop nav */}
        <nav className={"hidden md:flex items-center gap-2 " + (isRTL ? "mr-auto" : "ml-auto")}>
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                [
                  "px-3 py-2 rounded-full border text-xs font-medium transition",
                  isActive
                    ? "bg-neutral-950 text-white border-neutral-950"
                    : "bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50",
                ].join(" ")
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop auth buttons */}
        <div className="hidden md:flex items-center gap-2">
          <NavLink
            to="/login"
            className={({ isActive }) =>
              [
                "h-10 px-4 rounded-full border text-sm font-semibold inline-flex items-center justify-center transition",
                isActive
                  ? "bg-neutral-950 text-white border-neutral-950"
                  : "bg-white text-neutral-900 border-neutral-200 hover:bg-neutral-50",
              ].join(" ")
            }
          >
            {t("signIn")}
          </NavLink>
          <NavLink
            to="/register"
            className={({ isActive }) =>
              [
                "h-10 px-4 rounded-full border text-sm font-semibold inline-flex items-center justify-center transition",
                isActive
                  ? "bg-neutral-950 text-white border-neutral-950"
                  : "bg-neutral-950 text-white border-neutral-950 hover:bg-neutral-900",
              ].join(" ")
            }
          >
            {t("createAccount")}
          </NavLink>
        </div>

        {/* Desktop language switch */}
        {langButtonDesktop}
      </div>
    </header>
  );
}

export default PublicTopbar;
