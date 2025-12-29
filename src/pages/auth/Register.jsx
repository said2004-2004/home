import React from "react";
import { Link } from "react-router-dom";
import Card from "../../components/common/Card";
import { useLanguage } from "../../context/LanguageContext";

function Register() {
  const { t, isRTL } = useLanguage();

  return (
    <div className="space-y-4">
      <Card className="p-5 md:p-8">
        <div className={`space-y-2 ${isRTL ? "text-right" : "text-left"}`}>
          <h1 className="text-lg md:text-xl font-extrabold text-neutral-950">{t("registerTitle")}</h1>
          <p className="text-sm text-neutral-700">{t("chooseAccountType")}</p>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
          <SelectCard
            to="/register/buyer"
            title={t("buyer")}
            subtitle={t("buyerTypeHint")}
          />
          <SelectCard
            to="/register/company"
            title={t("company")}
            subtitle={t("companyTypeHint")}
          />
        </div>

        <div className="mt-6 text-xs text-neutral-600 flex items-center justify-between">
          <span>{t("haveAccount")}</span>
          <Link to="/login" className="font-semibold text-neutral-900 hover:underline">
            {t("signIn")}
          </Link>
        </div>
      </Card>
    </div>
  );
}

function SelectCard({ to, title, subtitle }) {
  return (
    <Link
      to={to}
      className="group border border-neutral-200 bg-white rounded-2xl p-5 shadow-sm hover:bg-neutral-50 transition"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-extrabold text-neutral-950">{title}</p>
          <p className="text-xs text-neutral-600 mt-1">{subtitle}</p>
        </div>
        <span className="shrink-0 w-9 h-9 rounded-full border border-neutral-200 bg-white inline-flex items-center justify-center group-hover:bg-white">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </Link>
  );
}

export default Register;
