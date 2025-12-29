import React from "react";
import { Link } from "react-router-dom";
import Card from "../../components/common/Card";
import { useLanguage } from "../../context/LanguageContext";

function Pending() {
  const { t, isRTL, lang } = useLanguage();
  const isAr = lang === "ar";

  return (
    <div className="w-full max-w-xl mx-auto">
      <Card className="p-5 md:p-8">
        <div className={`space-y-2 ${isRTL ? "text-right" : "text-left"}`}>
          <h1 className="text-lg md:text-xl font-extrabold text-neutral-950">{t("pendingTitle")}</h1>
          <p className="text-sm text-neutral-700">{t("pendingText")}</p>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2">
          <Link
            to="/"
            className="h-11 rounded-full bg-white text-neutral-950 font-semibold border border-neutral-200 hover:bg-neutral-50 transition inline-flex items-center justify-center"
          >
            {t("backToHome")}
          </Link>
          <Link
            to="/login"
            className="h-11 rounded-full bg-neutral-950 text-white font-semibold border border-neutral-950 hover:bg-neutral-900 transition inline-flex items-center justify-center"
          >
            {t("signIn")}
          </Link>
        </div>

        <div className="mt-4 border border-neutral-200 rounded-2xl p-4 bg-white">
  <p className="text-xs text-neutral-600">
    {isAr ? (
      <>
        يمكن التواصل عبر{" "}
        <a
          href="https://wa.me/218930922464?text=مرحبا"
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-600 font-medium hover:underline"
        >
          قناتنا في الواتساب
        </a>
      </>
    ) : (
      <>
        You can get in touch through our{" "}
        <a
          href="https://wa.me/218930922464?text=Hello"
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-600 font-medium hover:underline"
        >
          WhatsApp channel
        </a>
      </>
    )}
  </p>
</div>

      </Card>
    </div>
  );
}

export default Pending;
