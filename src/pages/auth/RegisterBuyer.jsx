import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Card from "../../components/common/Card";
import { AccordionItem } from "../../components/common/Accordion";
import { useLanguage } from "../../context/LanguageContext";
import SmartField from "../../components/common/SmartField";
import { isEmpty, isValidEmail, isValidPhoneLY, isValidPassword, minLen } from "../../utils/validators";

function RegisterBuyer() {
  const { t, lang, isRTL } = useLanguage();
  const isAr = lang === "ar";
  const navigate = useNavigate();

  const buyerTypes = useMemo(
    () => [
      { value: "pharmacy", label: t("pharmacy") },
      { value: "clinic", label: t("clinic") },
      { value: "lab", label: t("lab") },
      { value: "trader", label: t("trader") },
    ],
    [t]
  );

  const [form, setForm] = useState({
    buyerType: "pharmacy",
    name: "",
    city: "",
    phone: "",
    email: "",
    password: "",
  });
  const [docs, setDocs] = useState([]);
  const [error, setError] = useState("");
  const [submitCount, setSubmitCount] = useState(0);

  const onSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSubmitCount((c) => c + 1);

    // Basic validation (design-only)
    if (isEmpty(form.name) || isEmpty(form.city) || isEmpty(form.phone) || isEmpty(form.password)) {
      setError(isAr ? "يرجى إكمال الحقول المطلوبة" : "Please fill the required fields");
      return;
    }
    if (!minLen(form.name, 2)) {
      setError(isAr ? "اسم المنشأة قصير جدًا." : "Facility name is too short.");
      return;
    }
    if (!isValidPhoneLY(form.phone)) {
      setError(isAr ? "رقم الهاتف غير صحيح (09xxxxxxxx)." : "Invalid phone (09xxxxxxxx)." );
      return;
    }
    if (!isEmpty(form.email) && !isValidEmail(form.email)) {
      setError(isAr ? "تحقق من البريد الإلكتروني." : "Please check the email." );
      return;
    }
    if (!isValidPassword(form.password)) {
      setError(isAr ? "كلمة المرور غير مطابقة للمتطلبات." : "Password does not meet requirements." );
      return;
    }
    // Standalone public/auth project: go to home after registration.
    navigate("/pending");
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <Card className="p-5 md:p-8">
        <div className={`space-y-2 ${isRTL ? "text-right" : "text-left"}`}>
          <h1 className="text-lg md:text-xl font-extrabold text-neutral-950">{t("buyerRegisterTitle")}</h1>
          <p className="text-sm text-neutral-700">{t("buyerTypeHint")}</p>
        </div>

        <form onSubmit={onSubmit} className="mt-6 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-neutral-700">{t("buyerType")}</label>
              <select
                value={form.buyerType}
                onChange={(e) => setForm((p) => ({ ...p, buyerType: e.target.value }))}
                className="mt-1 w-full px-4 py-3 rounded-2xl border border-neutral-200 bg-white text-sm outline-none focus:ring-2 focus:ring-neutral-200"
              >
                {buyerTypes.map((x) => (
                  <option key={x.value} value={x.value}>
                    {x.label}
                  </option>
                ))}
              </select>
            </div>
            <SmartField
              label={t("facilityName")}
              value={form.name}
              onChange={(v) => setForm((p) => ({ ...p, name: v }))}
              placeholder={isAr ? "مثال: صيدلية الشفاء" : "e.g. Al Shifa Pharmacy"}
              required
              autoComplete="organization"
              submitCount={submitCount}
              validate={(val, { isAr }) => {
                if (isEmpty(val)) return { ok: false, message: isAr ? "هذا الحقل مطلوب." : "This field is required." };
                if (!minLen(val, 2)) return { ok: false, message: isAr ? "اكتب اسمًا أوضح (حرفين+)." : "Enter at least 2 characters." };
                return { ok: true, hint: isAr ? "استخدم الاسم الرسمي إن توفر." : "Use the official name if available." };
              }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <SmartField
              label={t("city")}
              value={form.city}
              onChange={(v) => setForm((p) => ({ ...p, city: v }))}
              placeholder={isAr ? "طرابلس" : "Tripoli"}
              required
              autoComplete="address-level2"
              submitCount={submitCount}
              validate={(val, { isAr }) => {
                if (isEmpty(val)) return { ok: false, message: isAr ? "المدينة مطلوبة." : "City is required." };
                if (!minLen(val, 2)) return { ok: false, message: isAr ? "اكتب اسم المدينة بشكل صحيح." : "Enter a valid city name." };
                return { ok: true, hint: isAr ? "مثال: طرابلس / مصراتة / بنغازي" : "e.g. Tripoli / Misrata / Benghazi" };
              }}
            />
            <SmartField
              label={t("phone")}
              value={form.phone}
              onChange={(v) => setForm((p) => ({ ...p, phone: v }))}
              placeholder={isAr ? "09xxxxxxxx" : "09xxxxxxxx"}
              required
              autoComplete="tel"
              inputMode="tel"
              submitCount={submitCount}
              validate={(val, { isAr }) => {
                if (isEmpty(val)) return { ok: false, message: isAr ? "رقم الهاتف مطلوب." : "Phone is required." };
                if (!isValidPhoneLY(val)) return { ok: false, message: isAr ? "الصيغة: 09xxxxxxxx" : "Format: 09xxxxxxxx" };
                return { ok: true, hint: isAr ? "تأكد أنه رقم للتواصل/واتساب." : "Use a reachable number (WhatsApp ok)." };
              }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <SmartField
              label={`${t("email")} (${t("optional")})`}
              value={form.email}
              onChange={(v) => setForm((p) => ({ ...p, email: v }))}
              placeholder={isAr ? "example@mail.com" : "example@mail.com"}
              autoComplete="email"
              inputMode="email"
              submitCount={submitCount}
              validate={(val, { isAr }) => {
                if (isEmpty(val)) return { ok: true, hint: isAr ? "اختياري — يفيد لاسترجاع الحساب." : "Optional — helps with recovery." };
                if (!isValidEmail(val)) return { ok: false, message: isAr ? "البريد غير صحيح." : "Invalid email." };
                return { ok: true };
              }}
            />
            <SmartField
              label={t("password")}
              type="password"
              value={form.password}
              onChange={(v) => setForm((p) => ({ ...p, password: v }))}
              placeholder={isAr ? "••••••••" : "••••••••"}
              required
              autoComplete="new-password"
              submitCount={submitCount}
              validate={(val, { isAr }) => {
                if (isEmpty(val)) return { ok: false, message: isAr ? "كلمة المرور مطلوبة." : "Password is required." };
                if (!isValidPassword(val)) {
                  return {
                    ok: false,
                    message: isAr ? "8 أحرف+ وبها رقم وحرف وبدون مسافات." : "8+ chars, with a letter & number, no spaces.",
                  };
                }
                return { ok: true, hint: isAr ? "يفضل عدم استخدام تاريخ ميلاد." : "Avoid birthdays/common words." };
              }}
            />
          </div>

          {/* Documents (collapsible on mobile if needed) */}
          <div className="md:hidden">
            <AccordionItem title={t("uploadDocs")}>
              <DocsUpload docs={docs} setDocs={setDocs} hint={t("docsOptionalHint")} />
            </AccordionItem>
          </div>
          <div className="hidden md:block border border-neutral-200 rounded-2xl p-5 bg-white">
            <DocsUpload docs={docs} setDocs={setDocs} hint={t("docsOptionalHint")} />
          </div>

          {error ? <p className="text-xs text-red-600">{error}</p> : null}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Link
              to="/register"
              className="h-11 rounded-full bg-white text-neutral-950 font-semibold border border-neutral-200 hover:bg-neutral-50 transition inline-flex items-center justify-center"
            >
              {t("back")}
            </Link>
            <button
              type="submit"
              className="h-11 rounded-full bg-neutral-950 text-white font-semibold border border-neutral-950 hover:bg-neutral-900 transition"
            >
              {t("submit")}
            </button>
          </div>

          <p className="text-[11px] text-neutral-500">
            {isAr
              ? "ملاحظة: هذه صفحة تصميم (بدون ربط فعلي). سيتم ربط التسجيل لاحقًا مع الخادم وقاعدة البيانات." 
              : "Note: Design-only (no backend). You can connect it later to your API/database."}
          </p>
        </form>
      </Card>
    </div>
  );
}

function DocsUpload({ docs, setDocs, hint }) {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const openFile = (file) => {
    const url = URL.createObjectURL(file);
    window.open(url, "_blank", "noopener,noreferrer");
    // We intentionally do not revoke immediately to avoid blank tabs in some browsers.
    window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
  };

  const onAddFiles = (files) => {
    if (!files.length) return;
    setDocs((prev) => [...prev, ...files]);
  };

  const replaceAt = (idx, file) => {
    if (!file) return;
    setDocs((prev) => prev.map((f, i) => (i === idx ? file : f)));
  };

  const removeAt = (idx) => {
    setDocs((prev) => prev.filter((_, i) => i !== idx));
  };

  const clearAll = () => setDocs([]);

  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold text-neutral-950">{docs.length ? "✔" : ""} {hint}</p>
      <div className="border border-neutral-200 rounded-2xl p-4 bg-white space-y-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs text-neutral-600">{isAr ? "(اختياري)" : "(Optional)"}</p>
          {docs.length ? (
            <button
              type="button"
              onClick={clearAll}
              className="text-xs font-semibold text-neutral-900 hover:underline"
            >
              {isAr ? "حذف الكل" : "Clear all"}
            </button>
          ) : null}
        </div>

        {/* Drop zone */}
        <label className="block">
          <div className="cursor-pointer border border-dashed border-neutral-300 rounded-2xl p-4 hover:bg-neutral-50 transition">
            <p className="text-sm text-neutral-700">
              {isAr ? "اضغط أو اسحب الملفات هنا" : "Click or drag files here"}
            </p>
            <p className="text-xs text-neutral-500 mt-1">Images / PDF</p>
            <p className="text-[11px] text-neutral-500 mt-1">
              {isAr ? "يمكنك إضافة أكثر من ملف." : "You can add multiple files."}
            </p>
          </div>
          <input
            type="file"
            multiple
            accept="image/*,application/pdf"
            className="hidden"
            onChange={(e) => {
              const files = Array.from(e.target.files || []);
              onAddFiles(files);
              e.target.value = "";
            }}
          />
        </label>

        {/* (No replace-all) */}

        {docs.length ? (
          <div className="space-y-2">
            <p className="text-xs text-neutral-600">{isAr ? "الملفات المرفوعة:" : "Uploaded files:"}</p>
            <div className="space-y-2">
              {docs.map((f, idx) => (
                <div
                  key={`${f.name}-${idx}`}
                  className="flex items-center justify-between gap-2 border border-neutral-200 rounded-2xl px-3 py-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-neutral-900 truncate">{f.name}</p>
                    <p className="text-[11px] text-neutral-500 truncate">{f.type || (isAr ? "ملف" : "File")}</p>
                  </div>
                  <div className="shrink-0 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openFile(f)}
                      className="h-8 px-3 rounded-full border border-neutral-200 bg-white text-xs font-semibold hover:bg-neutral-50 transition"
                    >
                      {isAr ? "عرض" : "View"}
                    </button>

                    {/* Replace single */}
                    <label className="inline-flex">
                      <span className="sr-only">{isAr ? "استبدال" : "Replace"}</span>
                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        className="hidden"
                        onChange={(e) => {
                          const file = (e.target.files || [])[0];
                          replaceAt(idx, file);
                          e.target.value = "";
                        }}
                      />
                      <span className="h-8 px-3 rounded-full border border-neutral-200 bg-white text-xs font-semibold inline-flex items-center justify-center hover:bg-neutral-50 transition cursor-pointer">
                        {isAr ? "استبدال" : "Replace"}
                      </span>
                    </label>

                    <button
                      type="button"
                      onClick={() => removeAt(idx)}
                      className="h-8 px-3 rounded-full border border-neutral-200 bg-white text-xs font-semibold hover:bg-neutral-50 transition"
                    >
                      {isAr ? "حذف" : "Remove"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default RegisterBuyer;
