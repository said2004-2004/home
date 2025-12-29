import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../../components/common/Card";
import PillButton from "../../components/common/PillButton";
import { useLanguage } from "../../context/LanguageContext";

/**
 * Landing — upgraded (medical-only) with:
 * - stronger liquid-glass (iOS-like) accents
 * - more obvious (non-static) orange-tinted animated gradient
 * - clearer image slots (placeholders you will replace later)
 * - a simple medical slider (no external assets required)
 *
 * NOTE: social icons are NOT touched (they live in the footer).
 */
function Landing() {
  const { t, isRTL } = useLanguage();

  const stats = useMemo(
    () => [
      { label: t("lpStatSuppliers"), value: t("lpStatSuppliersValue") },
      { label: t("lpStatBuyers"), value: t("lpStatBuyersValue") },
      { label: t("lpStatCoverage"), value: t("lpStatCoverageValue") },
      { label: t("lpStatSupport"), value: t("lpStatSupportValue") },
    ],
    [t]
  );

  const actions = useMemo(
    () => [
      {
        title: t("lpActionBrowseTitle"),
        desc: t("lpActionBrowseDesc"),
        cta: t("lpActionBrowseCta"),
        to: "/register",
      },
      {
        title: t("lpActionSupplierTitle"),
        desc: t("lpActionSupplierDesc"),
        cta: t("lpActionSupplierCta"),
        to: "/register/company",
      },
      {
        title: t("lpActionBuyerTitle"),
        desc: t("lpActionBuyerDesc"),
        cta: t("lpActionBuyerCta"),
        to: "/register/buyer",
      },
    ],
    [t]
  );

    const gallery = useMemo(
    () => [
      { hint: t("lpImgHintA"), hint2: t("lpImgDescA") },
      { hint: t("lpImgHintB"), hint2: t("lpImgDescB") },
      { hint: t("lpImgHintC"), hint2: t("lpImgDescC") },
      { hint: t("lpImgHintD"), hint2: t("lpImgDescD") },
      { hint: t("lpImgHintE"), hint2: t("lpImgDescE") },
      { hint: t("lpImgHintF"), hint2: t("lpImgDescF") },
    ],
    [t]
  );

  // Slider (pure placeholders — you will replace with real images later)
    const slides = useMemo(
    () => [
      { title: t("lpImgTitleA"), subtitle: t("lpImgDescA") },
      { title: t("lpImgTitleB"), subtitle: t("lpImgDescB") },
      { title: t("lpImgTitleC"), subtitle: t("lpImgDescC") },
      { title: t("lpImgTitleD"), subtitle: t("lpImgDescD") },
    ],
    [t]
  );

  const [slideIndex, setSlideIndex] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    // auto-advance (keeps it alive/noticeable; not static)
    intervalRef.current = window.setInterval(() => {
      setSlideIndex((i) => (i + 1) % slides.length);
    }, 4800);
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [slides.length]);

  const goTo = (i) => setSlideIndex((i + slides.length) % slides.length);

  return (
    <div className="w-full max-w-6xl mx-auto px-3 md:px-6 lg:px-8 py-6 md:py-10">
      {/* HERO */}
      <Card className="relative overflow-hidden rounded-3xl border-neutral-200 bg-white/55 backdrop-blur-2xl">
        {/* animated liquid glass blobs (includes ORANGE) */}
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full blur-3xl opacity-65 liquid-blob-1 blob-float-1" />
        <div className="absolute -bottom-28 -right-28 w-96 h-96 rounded-full blur-3xl opacity-60 liquid-blob-2 blob-float-2" />
        <div className="absolute top-12 right-16 w-72 h-72 rounded-full blur-3xl opacity-55 liquid-blob-orange blob-float-3" />
        <div className="absolute inset-0 pointer-events-none liquid-animated-bg" />
        <div className="absolute inset-0 pointer-events-none shimmer" />

        <div className="relative p-6 md:p-10">
          <div className={"grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-stretch " + (isRTL ? "text-right" : "text-left")}>
            {/* Left (copy + CTAs) */}
            <div className="flex flex-col justify-between">
              <div>
                <div className={"text-xs font-bold tracking-wide text-neutral-700 " + (isRTL ? "justify-end" : "justify-start")}>
                  {t("lpKicker")}
                </div>
                <div className="mt-2 text-3xl md:text-5xl font-black tracking-tight text-neutral-950 leading-[1.08]">
                  {t("lpHeadline")}
                </div>
                <div className="mt-3 text-base md:text-lg text-neutral-800 leading-relaxed">
                  {t("lpSubheadline")}
                </div>

                {/* CTAs */}
                <div className={"mt-5 flex flex-wrap gap-3 " + (isRTL ? "justify-end" : "justify-start")}>
                  <Link to="/register">
                    <PillButton className="landing-cta landing-cta-primary">
                      {t("lpPrimaryCta")}
                    </PillButton>
                  </Link>
                  <Link to="/how-it-works">
                    <PillButton className="landing-cta landing-cta-secondary">
                      {t("lpSecondaryCta")}
                    </PillButton>
                  </Link>
                  <Link to="/contact">
                    <PillButton className="landing-cta landing-cta-ghost">
                      {t("lpTertiaryCta")}
                    </PillButton>
                  </Link>
                </div>
              </div>

              {/* Stats */}
              <div className="mt-6 md:mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {stats.map((s, i) => (
                  <div key={i} className="rounded-2xl border border-white/60 bg-white/55 backdrop-blur-xl px-4 py-3 hover:shadow-sm transition-shadow">
                    <div className="text-xs md:text-sm font-semibold uppercase tracking-wide text-neutral-700">{s.label}</div>
                    <div className="text-xl md:text-2xl font-extrabold text-neutral-950 mt-1">{s.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right (hero image slot) */}
            <div className="flex flex-col gap-3">
              <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/40 backdrop-blur-2xl liquid-frame liquid-frame-strong">
                <div className="h-56 md:h-72 flex items-center justify-center relative">
                  <div className="text-center px-6">
                    <div className="text-lg md:text-xl font-black tracking-tight text-neutral-950">{t("lpHeroImgHint")}</div>
                    <div className="text-sm text-neutral-700 mt-1 leading-relaxed">{t("lpHeroImgHint2")}</div>
                  </div>

                  {/* subtle "glass lens" and orange ring */}
                  <div className="absolute inset-0 pointer-events-none glass-highlight" />
                  <div className="absolute inset-0 pointer-events-none liquid-ring" />
                </div>
              </div>

              {/* small medical badges */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/70 bg-white/55 backdrop-blur-xl px-4 py-3 hover:-translate-y-0.5 transition-transform">
                  <div className="text-sm font-extrabold text-neutral-950">{t("lpBadge1Title")}</div>
                  <div className="text-sm text-neutral-700 mt-1 leading-relaxed">{t("lpBadge1Desc")}</div>
                </div>
                <div className="rounded-2xl border border-white/70 bg-white/55 backdrop-blur-xl px-4 py-3 hover:-translate-y-0.5 transition-transform">
                  <div className="text-sm font-extrabold text-neutral-950">{t("lpBadge2Title")}</div>
                  <div className="text-sm text-neutral-700 mt-1 leading-relaxed">{t("lpBadge2Desc")}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* SLIDER — Medical images */}
      <div className="mt-7 md:mt-10">
        <div className={"text-sm font-extrabold text-neutral-950 " + (isRTL ? "text-right" : "text-left")}>
          {t("lpGalleryTitle")}
        </div>
        <div className={"text-xs text-neutral-700 mt-1 " + (isRTL ? "text-right" : "text-left")}>
          {t("lpGalleryDesc")}
        </div>

        <div className="mt-4 relative">
          <Card className="relative overflow-hidden rounded-3xl border-neutral-200 bg-white/55 backdrop-blur-2xl">
            <div className="absolute inset-0 pointer-events-none liquid-animated-bg soft-mask" />
            <div className="relative p-5 md:p-6">
              <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_.6fr] gap-4 items-stretch">
                {/* Slide viewport */}
                <div className="relative">
                  <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/35 backdrop-blur-2xl liquid-frame liquid-frame-strong">
                    <div className="h-52 md:h-64 flex items-center justify-center relative">
                      <div className="text-center px-6">
                        <div className="text-sm md:text-base font-extrabold text-neutral-950">{slides[slideIndex].title}</div>
                        <div className="text-[11px] md:text-xs text-neutral-700 mt-1">{slides[slideIndex].subtitle}</div>
                        <div className="text-[10px] text-neutral-600 mt-3">{t("lpHeroImgHint2")}</div>
                      </div>
                      <div className="absolute inset-0 pointer-events-none glass-highlight" />
                      <div className="absolute inset-0 pointer-events-none liquid-ring" />
                    </div>
                  </div>

                  {/* arrows */}
                  <button
                    type="button"
                    className={"slider-arrow " + (isRTL ? "right-3" : "left-3")}
                    aria-label="Previous"
                    onClick={() => goTo(slideIndex - 1)}
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className={"slider-arrow " + (isRTL ? "left-3" : "right-3")}
                    aria-label="Next"
                    onClick={() => goTo(slideIndex + 1)}
                  >
                    ›
                  </button>
                </div>

                {/* Slide list (quick select) */}
                <div className="flex flex-col gap-3">
                  {slides.map((s, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => goTo(i)}
                      className={
                        "text-left rounded-2xl border backdrop-blur-xl px-4 py-3 transition-all " +
                        (i === slideIndex
                          ? "border-orange-300 bg-white/65 shadow-sm"
                          : "border-white/60 bg-white/50 hover:bg-white/60")
                      }
                    >
                      <div className="text-sm font-extrabold text-neutral-950">{s.title}</div>
                      <div className="text-sm text-neutral-700 mt-1 leading-relaxed">{s.subtitle}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* dots */}
              <div className={"mt-4 flex gap-2 " + (isRTL ? "justify-end" : "justify-start")}>
                {slides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Slide ${i + 1}`}
                    onClick={() => goTo(i)}
                    className={"dot " + (i === slideIndex ? "dot-on" : "dot-off")}
                  />
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Action cards */}
      <div className="mt-7 md:mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
        {actions.map((a, i) => (
          <Card key={i} className="rounded-3xl border-neutral-200 bg-white/55 backdrop-blur-2xl hover:-translate-y-0.5 transition-transform">
            <div className="p-5">
              <div className="text-sm font-extrabold text-neutral-950">{a.title}</div>
              <div className="text-sm text-neutral-700 mt-2 leading-relaxed">{a.desc}</div>
              <div className={"mt-4 " + (isRTL ? "text-right" : "text-left")}>
                <Link to={a.to}>
                  <PillButton className="landing-cta landing-cta-secondary">{a.cta}</PillButton>
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* MEDICAL GALLERY (more image slots) */}
      <div className="mt-7 md:mt-10">
        <div className={"text-sm font-extrabold text-neutral-950 " + (isRTL ? "text-right" : "text-left")}>
          {t("lpGalleryTitle")}
        </div>
        <div className={"text-xs text-neutral-700 mt-1 " + (isRTL ? "text-right" : "text-left")}>
          {t("lpGalleryDesc")}
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {gallery.map((g, i) => (
            <Card key={i} className="rounded-3xl overflow-hidden border-neutral-200 bg-white/55 backdrop-blur-2xl hover:-translate-y-0.5 transition-transform">
              <div className="p-5">
                <div className="rounded-3xl border border-white/70 bg-white/35 backdrop-blur-2xl overflow-hidden liquid-frame liquid-frame-strong">
                  <div className="h-44 md:h-48 flex items-center justify-center relative">
                    <div className="text-center px-4">
                      <div className="text-sm font-extrabold text-neutral-950">{g.hint}</div>
                      <div className="text-sm text-neutral-700 mt-1 leading-relaxed">{g.hint2}</div>
                    </div>
                    <div className="absolute inset-0 pointer-events-none glass-highlight" />
                    <div className="absolute inset-0 pointer-events-none liquid-ring" />
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* EXTRA MEDICAL SECTION */}
      <div className="mt-7 md:mt-10">
        <Card className="relative overflow-hidden rounded-3xl border-neutral-200 bg-white/55 backdrop-blur-2xl">
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl opacity-55 liquid-blob-3 blob-float-2" />
          <div className="absolute inset-0 pointer-events-none shimmer" />

          <div className="relative p-6 md:p-8">
            <div className={"grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 " + (isRTL ? "text-right" : "text-left")}>
              <div>
                <div className="text-base md:text-lg font-black tracking-tight text-neutral-950">{t("lpClinicalTitle")}</div>
                <div className="text-sm md:text-base text-neutral-700 mt-2 leading-relaxed">{t("lpClinicalDesc")}</div>

                <div className="mt-5 flex flex-wrap gap-2 justify-center">
                  <Link to="/about">
                    <PillButton className="landing-cta landing-cta-ghost">{t("about")}</PillButton>
                  </Link>
                  <Link to="/faq">
                    <PillButton className="landing-cta landing-cta-ghost">{t("faq")}</PillButton>
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <div className="rounded-2xl border border-white/70 bg-white/50 backdrop-blur-xl px-4 py-3">
  <div className="flex gap-3">
    <span className="mt-2 h-2 w-2 rounded-full bg-orange-500/90 shadow-[0_0_0_3px_rgba(251,146,60,0.18)]"></span>
    <div className="min-w-0">
      <div className="text-sm font-extrabold text-neutral-950">{t("lpClinical1Title")}</div>
      <div className="text-sm text-neutral-700 mt-1 leading-relaxed">{t("lpClinical1Desc")}</div>
    </div>
  </div>
</div>
                <div className="rounded-2xl border border-white/70 bg-white/50 backdrop-blur-xl px-4 py-3">
  <div className="flex gap-3">
    <span className="mt-2 h-2 w-2 rounded-full bg-orange-500/90 shadow-[0_0_0_3px_rgba(251,146,60,0.18)]"></span>
    <div className="min-w-0">
      <div className="text-sm font-extrabold text-neutral-950">{t("lpClinical2Title")}</div>
      <div className="text-sm text-neutral-700 mt-1 leading-relaxed">{t("lpClinical2Desc")}</div>
    </div>
  </div>
</div>
                <div className="rounded-2xl border border-white/70 bg-white/50 backdrop-blur-xl px-4 py-3">
  <div className="flex gap-3">
    <span className="mt-2 h-2 w-2 rounded-full bg-orange-500/90 shadow-[0_0_0_3px_rgba(251,146,60,0.18)]"></span>
    <div className="min-w-0">
      <div className="text-sm font-extrabold text-neutral-950">{t("lpClinical3Title")}</div>
      <div className="text-sm text-neutral-700 mt-1 leading-relaxed">{t("lpClinical3Desc")}</div>
    </div>
  </div>
</div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Local styles for liquid glass */}
      <style>{`
        /* stronger, more noticeable (orange-included) animated gradient */
        .liquid-animated-bg {
          background: linear-gradient(135deg,
            rgba(251,146,60,0.24) 0%,
            rgba(59,130,246,0.18) 35%,
            rgba(16,185,129,0.14) 65%,
            rgba(251,146,60,0.22) 100%);
          background-size: 220% 220%;
          animation: liquidShift 9.5s ease-in-out infinite;
          opacity: .9;
        }
        @keyframes liquidShift {
          0%   { background-position: 0% 20%; filter: saturate(1.05); }
          50%  { background-position: 100% 80%; filter: saturate(1.2); }
          100% { background-position: 0% 20%; filter: saturate(1.05); }
        }

        .liquid-blob-1 { background: radial-gradient(circle at 30% 30%, rgba(59,130,246,0.28), transparent 60%); }
        .liquid-blob-2 { background: radial-gradient(circle at 70% 60%, rgba(16,185,129,0.22), transparent 62%); }
        .liquid-blob-3 { background: radial-gradient(circle at 40% 50%, rgba(99,102,241,0.22), transparent 62%); }
        .liquid-blob-orange { background: radial-gradient(circle at 45% 35%, rgba(251,146,60,0.32), transparent 62%); }

        .blob-float-1 { animation: blobFloat1 7.5s ease-in-out infinite; }
        .blob-float-2 { animation: blobFloat2 8.2s ease-in-out infinite; }
        .blob-float-3 { animation: blobFloat3 9.0s ease-in-out infinite; }
        @keyframes blobFloat1 { 0%{ transform: translate(0,0) scale(1);} 50%{ transform: translate(18px,10px) scale(1.05);} 100%{ transform: translate(0,0) scale(1);} }
        @keyframes blobFloat2 { 0%{ transform: translate(0,0) scale(1);} 50%{ transform: translate(-16px,-12px) scale(1.06);} 100%{ transform: translate(0,0) scale(1);} }
        @keyframes blobFloat3 { 0%{ transform: translate(0,0) scale(1);} 50%{ transform: translate(12px,-18px) scale(1.07);} 100%{ transform: translate(0,0) scale(1);} }

        .shimmer {
          background: linear-gradient(120deg, transparent 0%, rgba(255,255,255,.62) 35%, transparent 70%);
          animation: shimmerMove 3.6s ease-in-out infinite;
          mix-blend-mode: overlay;
        }
        @keyframes shimmerMove {
          0% { transform: translateX(-35%); opacity: .35; }
          50% { transform: translateX(35%); opacity: .6; }
          100% { transform: translateX(-35%); opacity: .35; }
        }

        /* liquid glass frames (stronger, iOS-like) */
        .liquid-frame { box-shadow: 0 10px 35px rgba(0,0,0,0.07); }
        .liquid-frame-strong {
          box-shadow:
            0 18px 60px rgba(0,0,0,0.10),
            0 0 0 1px rgba(255,255,255,0.35) inset;
        }
        .liquid-ring{
          background: radial-gradient(circle at 50% 40%, rgba(251,146,60,0.20), transparent 60%);
          mix-blend-mode: multiply;
          opacity: .9;
        }

        .glass-highlight{
          background: radial-gradient(circle at 30% 20%, rgba(255,255,255,0.72), transparent 55%);
          opacity: 0.55;
        }

        /* CTA buttons (more premium) */
        .landing-cta{
          padding: 10px 14px;
          font-weight: 800;
          border-radius: 9999px;
          border: 1px solid rgba(255,255,255,0.65);
          backdrop-filter: blur(16px);
          transition: transform .25s ease, box-shadow .25s ease, background-color .25s ease, border-color .25s ease;
          will-change: transform;
        }
        .landing-cta:hover{ transform: translateY(-1px); box-shadow: 0 10px 25px rgba(0,0,0,0.10); }
        .landing-cta:active{ transform: translateY(0px) scale(.99); }

        .landing-cta-primary{
          background: linear-gradient(135deg, rgba(251,146,60,0.95), rgba(249,115,22,0.92));
          color: rgba(0,0,0,0.92);
          border-color: rgba(251,146,60,0.55);
        }
        .landing-cta-secondary{
          background: rgba(255,255,255,0.60);
          color: rgba(0,0,0,0.92);
        }
        .landing-cta-ghost{
          background: rgba(255,255,255,0.35);
          color: rgba(0,0,0,0.92);
        }

        /* slider ui */
        .slider-arrow{
          position:absolute;
          top:50%;
          transform: translateY(-50%);
          width: 38px;
          height: 38px;
          border-radius: 9999px;
          border: 1px solid rgba(255,255,255,0.7);
          background: rgba(255,255,255,0.55);
          backdrop-filter: blur(16px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.10);
          display:flex;
          align-items:center;
          justify-content:center;
          font-size: 22px;
          font-weight: 900;
          color: rgba(0,0,0,0.8);
          transition: transform .2s ease, background-color .2s ease;
        }
        .slider-arrow:hover{ transform: translateY(-50%) scale(1.06); background: rgba(255,255,255,0.70); }

        .dot{
          width: 9px;
          height: 9px;
          border-radius: 9999px;
          border: 1px solid rgba(0,0,0,0.18);
          transition: transform .2s ease, background-color .2s ease;
        }
        .dot-on{ background: rgba(249,115,22,0.95); border-color: rgba(249,115,22,0.55); transform: scale(1.2); }
        .dot-off{ background: rgba(0,0,0,0.08); }
        .dot:hover{ transform: scale(1.25); }

        .soft-mask{ mask-image: radial-gradient(circle at 40% 10%, black 30%, transparent 72%); opacity:.55; }
      `}</style>
    </div>
  );
}

export default Landing;