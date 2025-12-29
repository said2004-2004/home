import React, { useState } from "react";
import Card from "../../components/common/Card";
import { useLanguage } from "../../context/LanguageContext";

function Contact() {
  const { t, isRTL } = useLanguage();
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    // Demo only (no backend). Keep UI consistent.
    setSent(true);
    setTimeout(() => setSent(false), 2500);
    setForm({ name: "", phone: "", email: "", message: "" });
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <Card className="p-5 md:p-8">
        <div className={`space-y-2 ${isRTL ? "text-right" : "text-left"}`}>
          <h1 className="text-lg md:text-xl font-extrabold text-neutral-950">{t("contactTitle")}</h1>
          <p className="text-sm text-neutral-700">{t("contactSubtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {/* Form */}
          <div className="border border-neutral-200 rounded-2xl p-4 bg-white/70">
            <form onSubmit={onSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-neutral-950">{t("name")}</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder={t("namePlaceholder")}
                  className="mt-1 w-full px-3 py-3 rounded-2xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-emerald-500/30"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-neutral-950">{t("phone")}</label>
                <input
                  value={form.phone}
                  onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                  placeholder={t("phonePlaceholder")}
                  className="mt-1 w-full px-3 py-3 rounded-2xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-emerald-500/30"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-neutral-950">{t("email")}</label>
                <input
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder={t("emailPlaceholder")}
                  className="mt-1 w-full px-3 py-3 rounded-2xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-emerald-500/30"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-neutral-950">{t("message")}</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  placeholder={t("messagePlaceholder")}
                  className="mt-1 w-full min-h-[120px] px-3 py-3 rounded-2xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-emerald-500/30"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full px-4 py-3 rounded-2xl bg-neutral-950 text-white font-semibold hover:bg-neutral-900 transition"
              >
                {sent ? t("sent") : t("send")}
              </button>

              <p className="text-xs text-neutral-600">{t("contactHint")}</p>
            </form>
          </div>

          {/* Info */}
          <div className="space-y-3">
            <div className="border border-neutral-200 rounded-2xl p-4 bg-white/70">
              <p className="text-xs font-semibold text-neutral-950 mb-1">{t("contactMethodsTitle")}</p>
              <div className="text-sm text-neutral-700 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span>{t("contactPhoneLabel")}</span>
                  <span className="font-semibold text-neutral-900">{t("contactPhoneValue")}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span>{t("contactEmailLabel")}</span>
                  <span className="font-semibold text-neutral-900">{t("contactEmailValue")}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span>{t("contactCityLabel")}</span>
                  <span className="font-semibold text-neutral-900">{t("contactCityValue")}</span>
                </div>
              </div>
            </div>

            <div className="border border-neutral-200 rounded-2xl p-4 bg-white/70">
              <p className="text-xs font-semibold text-neutral-950 mb-1">{t("supportHoursTitle")}</p>
              <p className="text-sm text-neutral-700 leading-relaxed">{t("supportHoursBody")}</p>
            </div>

            <div className="border border-neutral-200 rounded-2xl p-4 bg-white/70">
              <p className="text-xs font-semibold text-neutral-950 mb-1">{t("contactNoteTitle")}</p>
              <p className="text-sm text-neutral-700 leading-relaxed">{t("contactNoteBody")}</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default Contact;
