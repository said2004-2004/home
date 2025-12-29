import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

function SocialIcon({ label, href, colorClass, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group relative inline-flex items-center justify-center"
      aria-label={label}
    >
      {/* Tooltip label */}
      <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-semibold px-2.5 py-1 rounded-full border border-neutral-200 bg-white/80 backdrop-blur-md text-neutral-900 opacity-0 translate-y-1 scale-95 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100">
        {label}
      </span>

      {/* Icon button */}
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-neutral-200 bg-white/70 backdrop-blur-md text-neutral-950 transition-all duration-200 group-hover:scale-110 group-hover:shadow-[0_18px_50px_-30px_rgba(0,0,0,0.55)]">
        <span className={`transition-colors duration-200 group-hover:${colorClass}`}>
          {children}
        </span>
      </span>
    </a>
  );
}

function FbSvg(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5" {...props}>
      <path d="M13.5 21v-7h2.3l.4-2.7h-2.7V9.6c0-.8.2-1.3 1.4-1.3H16V5.9c-.2 0-1 0-2 0-2 0-3.5 1.2-3.5 3.6V11H8.5V14h2V21h3Z" />
    </svg>
  );
}

function DiscordSvg(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5" {...props}>
      <path d="M19.6 5.6A16.3 16.3 0 0 0 15.8 4c-.2.4-.4.8-.6 1.2a14.8 14.8 0 0 0-4.4 0L10.2 4A16.3 16.3 0 0 0 6.4 5.6C4 9.1 3.4 12.5 3.7 15.8a16.5 16.5 0 0 0 5 2.6c.4-.6.8-1.3 1-2a9.4 9.4 0 0 1-1.6-.8l.4-.3c3 1.4 6.1 1.4 9 0l.4.3c-.5.3-1 .6-1.6.8.3.7.6 1.4 1 2a16.5 16.5 0 0 0 5-2.6c.4-3.8-.8-7.2-2.7-10.2ZM9.3 13.7c-.7 0-1.2-.6-1.2-1.3s.5-1.3 1.2-1.3 1.2.6 1.2 1.3-.5 1.3-1.2 1.3Zm5.4 0c-.7 0-1.2-.6-1.2-1.3s.5-1.3 1.2-1.3 1.2.6 1.2 1.3-.5 1.3-1.2 1.3Z" />
    </svg>
  );
}

function InstagramSvg(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5" {...props}>
      <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm9 2h-9A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4Zm-4.5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5Zm5-2.3a1 1 0 1 1-1 1 1 1 0 0 1 1-1Z" />
    </svg>
  );
}

function PublicFooter() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="w-full max-w-6xl mx-auto px-3 md:px-6 lg:px-8 py-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-neutral-500">© {new Date().getFullYear()} {t("appName")}</p>

          {/* Secondary (legal) links in footer only */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <Link to="/terms" className="text-neutral-600 hover:text-neutral-900 underline-offset-4 hover:underline">
              {t("termsOfUse")}
            </Link>
            <Link to="/privacy" className="text-neutral-600 hover:text-neutral-900 underline-offset-4 hover:underline">
              {t("privacyPolicy")}
            </Link>
          </div>
        </div>

        {/* Social icons (modern, black by default + hover color + tooltip) */}
        <div className="mt-5 flex items-center justify-center gap-3">
          <SocialIcon label={t("facebook")} href="https://www.facebook.com/share/1GNs9TNEtQ/" colorClass="text-[#1877F2]">
            <FbSvg />
          </SocialIcon>
          <SocialIcon label={t("discord")} href="https://discord.gg/4PKQSY4M" colorClass="text-[#5865F2]">
            <DiscordSvg />
          </SocialIcon>
          <SocialIcon label={t("instagram")} href="#" colorClass="text-[#E1306C]">
            <InstagramSvg />
          </SocialIcon>
        </div>
      </div>
    </footer>
  );
}

export default PublicFooter;
