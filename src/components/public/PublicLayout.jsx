import React, { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import PublicTopbar from "./PublicTopbar";
import PublicMobileMenu from "./PublicMobileMenu";
import PublicFooter from "./PublicFooter";

function PublicLayout({ ...props }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t, lang } = useLanguage();
  const location = useLocation();

  // If language changes, force-close the drawer so users don't see it flipping direction.
  useEffect(() => {
    setMobileOpen(false);
  }, [lang]);

  // Provide a small subtitle on mobile for context (same pattern as dashboard)
  const pageTitle = (() => {
    switch (location.pathname) {
      case "/about":
        return t("aboutTitle");
      case "/how-it-works":
        return t("howTitle");
      case "/faq":
        return t("faqTitle");
      case "/contact":
        return t("contactTitle");
      case "/terms":
        return t("termsOfUse");
      case "/privacy":
        return t("privacyPolicy");
      case "/login":
        return t("loginTitle");
      case "/register":
      case "/register/buyer":
      case "/register/company":
        return t("registerTitle");
      default:
        return "";
    }
  })();

  return (
    <div className="min-h-screen flex flex-col">
      <PublicTopbar
        pageTitle={pageTitle}
        mobileOpen={mobileOpen}
        onToggleMenu={() => setMobileOpen((v) => !v)}
      />
      <PublicMobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-3 md:px-6 lg:px-8 py-4 md:py-8">
        <Outlet />
      </main>

      <PublicFooter />
    </div>
  );
}

export default PublicLayout;
