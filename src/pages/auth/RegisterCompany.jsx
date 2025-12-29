import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Card from "../../components/common/Card";
import { useLanguage } from "../../context/LanguageContext";
import SmartField from "../../components/common/SmartField";
import { isEmpty, isValidEmail, isValidPhoneLY, isValidPassword, minLen } from "../../utils/validators";

function RegisterCompany() {
  const { t, lang, isRTL } = useLanguage();
  const isAr = lang === "ar";
  const navigate = useNavigate();

  const steps = useMemo(() => [
    { key: "basic", label: t("stepBasic") },
    { key: "company", label: t("stepCompany") },
    { key: "docs", label: t("stepDocs") },
    { key: "review", label: t("stepReview") },
  ], [t]);

  const [active, setActive] = useState(0);
  const [maxReached, setMaxReached] = useState(0);
  const [error, setError] = useState("");
  const [stepAttempts, setStepAttempts] = useState({ 0: 0, 1: 0, 2: 0, 3: 0 });
  const [form, setForm] = useState({
    name: "",
    city: "",
    phone: "",
    email: "",
    password: "",

    kind: "supplier",
    manager: "",
    jobTitle: "",
  });
  const [docs, setDocs] = useState([]);

  // --- Step validation (used for both Next + direct stepper navigation)
  const validateStep0 = () => {
    if (isEmpty(form.name) || isEmpty(form.city) || isEmpty(form.phone) || isEmpty(form.email) || isEmpty(form.password)) {
      return { ok: false, msg: isAr ? "يرجى إكمال الحقول المطلوبة" : "Please fill the required fields" };
    }
    if (!minLen(form.name, 2)) return { ok: false, msg: isAr ? "اسم الشركة قصير جدًا." : "Company name is too short." };
    if (!isValidPhoneLY(form.phone)) return { ok: false, msg: isAr ? "رقم الهاتف غير صحيح (09xxxxxxxx)." : "Invalid phone (09xxxxxxxx)." };
    if (!isValidEmail(form.email)) return { ok: false, msg: isAr ? "تحقق من البريد الإلكتروني." : "Please check the email." };
    if (!isValidPassword(form.password)) return { ok: false, msg: isAr ? "كلمة المرور غير مطابقة للمتطلبات." : "Password does not meet requirements." };
    return { ok: true, msg: "" };
  };

  const validateStep1 = () => {
    if (isEmpty(form.manager)) return { ok: false, msg: isAr ? "يرجى إدخال مسؤول الحساب" : "Please enter the account manager" };
    if (!minLen(form.manager, 2)) return { ok: false, msg: isAr ? "اكتب اسم مسؤول الحساب بشكل أوضح." : "Please enter a clearer manager name." };
    return { ok: true, msg: "" };
  };

  const validateStep2 = () => {
    if (!docs.length) return { ok: false, msg: isAr ? "رفع المستندات إجباري لتفعيل الحساب" : "Documents are required to activate the account" };
    return { ok: true, msg: "" };
  };

  // Keep validations in one place so the locking logic applies to *all* steps.
  const stepValidators = useMemo(
    () => [validateStep0, validateStep1, validateStep2],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [form.name, form.city, form.phone, form.email, form.password, form.manager, docs.length]
  );

  const validateUpTo = (targetIdx) => {
    // Validate steps 0..targetIdx-1 (anything required BEFORE entering target step).
    for (let i = 0; i < Math.min(targetIdx, stepValidators.length); i++) {
      const v = stepValidators[i]();
      if (!v.ok) return { idx: i, msg: v.msg };
    }
    return { idx: -1, msg: "" };
  };

  const firstInvalidStep = () => validateUpTo(stepValidators.length);

  // If user clears required data after going back, automatically lock *all* later steps.
  useEffect(() => {
    const invalid = firstInvalidStep();
    if (invalid.idx === -1) return;

    // Cap maxReached so user can't jump forward via the stepper when required data is missing.
    setMaxReached((prev) => Math.min(prev, invalid.idx));

    // If user is currently on a later step, bring them back to the first invalid step.
    setActive((prev) => (prev > invalid.idx ? invalid.idx : prev));
  }, [
    form.name,
    form.city,
    form.phone,
    form.email,
    form.password,
    form.manager,
    docs.length,
  ]);

  const companyKinds = useMemo(
    () => [
      { value: "supplier", label: t("supplier") },
      { value: "distributor", label: t("distributor") },
      { value: "manufacturer", label: t("manufacturer") },
    ],
    [t]
  );

  const goNext = () => {
    setError("");

    // Validate the current step before allowing Next.
    if (active < stepValidators.length) {
      setStepAttempts((p) => ({ ...p, [active]: (p[active] || 0) + 1 }));
      const v = stepValidators[active]();
      if (!v.ok) {
        setError(v.msg);
        return;
      }
    }

    setActive((v) => {
      const next = Math.min(v + 1, steps.length - 1);
      setMaxReached((m) => Math.max(m, next));
      return next;
    });
  };

  const goBack = () => {
    setError("");
    setActive((v) => Math.max(v - 1, 0));
  };

  const submit = () => {
    setError("");
    // Final safety: make sure all required steps are still valid before submit.
    setStepAttempts((p) => {
      const next = { ...p };
      for (let i = 0; i < stepValidators.length; i++) next[i] = (next[i] || 0) + 1;
      return next;
    });

    const invalid = validateUpTo(steps.length);
    if (invalid.idx !== -1) {
      setError(invalid.msg);
      setMaxReached((m) => Math.min(m, invalid.idx));
      setActive(invalid.idx);
      return;
    }

    // Demo: show pending
    navigate("/pending");
  };

  const progress = Math.round(((active + 1) / steps.length) * 100);

  return (
    <div className="w-full max-w-3xl mx-auto space-y-4">
      <Card className="p-5 md:p-8">
        <div className={`space-y-2 ${isRTL ? "text-right" : "text-left"}`}>
          <h1 className="text-lg md:text-xl font-extrabold text-neutral-950">{t("companyRegisterTitle")}</h1>
          <p className="text-sm text-neutral-700">
            {isAr ? "تسجيل متعدد المراحل لتجربة منظمة." : "Multi-step registration for a structured experience."}
          </p>
        </div>

        {/* Stepper */}
        <div className="mt-6 space-y-3">
          <div className="flex items-center gap-2">
            {steps.map((s, idx) => (
              <button
                key={s.key}
                type="button"
                onClick={() => {
                  setError("");

                  // Prevent skipping steps: allow only reached steps
                  if (idx > maxReached) return;

                  // If moving forward via stepper, make sure required data in ALL previous steps still exists.
                  if (idx > active) {
                    // Trigger field alerts for the required steps we are trying to pass (single state update).
                    setStepAttempts((p) => {
                      const next = { ...p };
                      for (let i = 0; i < Math.min(idx, stepValidators.length); i++) {
                        next[i] = (next[i] || 0) + 1;
                      }
                      return next;
                    });

                    const invalid = validateUpTo(idx);
                    if (invalid.idx !== -1) {
                      setError(invalid.msg);
                      setMaxReached((m) => Math.min(m, invalid.idx));
                      setActive(invalid.idx);
                      return;
                    }
                  }

                  setActive(idx);
                }}
                className={
                  "flex-1 h-10 rounded-full border text-xs font-semibold transition px-2 " +
                  (idx === active
                    ? "bg-neutral-950 text-white border-neutral-950"
                    : idx < active
                    ? "bg-white text-neutral-900 border-neutral-200 hover:bg-neutral-50"
                    : "bg-white text-neutral-500 border-neutral-200 hover:bg-neutral-50")
                }
                aria-current={idx === active ? "step" : undefined}
              >
                <span className="hidden sm:inline">{s.label}</span>
                <span className="sm:hidden">{idx + 1}</span>
              </button>
            ))}
          </div>

          {/* Progress bar */}
          <div className="h-2 rounded-full bg-neutral-200 overflow-hidden">
            <div className="h-full bg-neutral-950" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-[11px] text-neutral-500">
            {isAr ? `التقدم: ${progress}%` : `Progress: ${progress}%`}
          </p>
        </div>

        {/* Step content */}
        <div className="mt-6">
          {active === 0 ? (
            <StepBasic form={form} setForm={setForm} t={t} isAr={isAr} submitCount={stepAttempts[0] || 0} />
          ) : null}

          {active === 1 ? (
            <StepCompany form={form} setForm={setForm} kinds={companyKinds} t={t} submitCount={stepAttempts[1] || 0} />
          ) : null}

          {active === 2 ? (
            <StepDocs docs={docs} setDocs={setDocs} t={t} isAr={isAr} />
          ) : null}

          {active === 3 ? (
            <StepReview form={form} docs={docs} t={t} isAr={isAr} />
          ) : null}
        </div>

        {error ? <p className="mt-3 text-xs text-red-600">{error}</p> : null}

        {/* Navigation */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-2">
          <Link
            to="/register"
            className="h-11 rounded-full bg-white text-neutral-950 font-semibold border border-neutral-200 hover:bg-neutral-50 transition inline-flex items-center justify-center"
          >
            {isAr ? "إلغاء" : "Cancel"}
          </Link>

          <button
            type="button"
            onClick={goBack}
            className={
              "h-11 rounded-full font-semibold border transition " +
              (active === 0
                ? "bg-white text-neutral-400 border-neutral-200 cursor-not-allowed"
                : "bg-white text-neutral-950 border-neutral-200 hover:bg-neutral-50")
            }
            disabled={active === 0}
          >
            {t("back")}
          </button>

          {active < 3 ? (
            <button
              type="button"
              onClick={goNext}
              className="h-11 rounded-full bg-neutral-950 text-white font-semibold border border-neutral-950 hover:bg-neutral-900 transition"
            >
              {t("next")}
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              className="h-11 rounded-full bg-neutral-950 text-white font-semibold border border-neutral-950 hover:bg-neutral-900 transition"
            >
              {t("submit")}
            </button>
          )}
        </div>

        <p className="mt-4 text-[11px] text-neutral-500">
          {isAr
            ? "ملاحظة: هذه خطوات تسجيل ضمن التصميم فقط — يمكن ربطها لاحقًا مع API للتحقق." 
            : "Note: Design-only registration — connect later to your API for verification."}
        </p>
      </Card>
    </div>
  );
}

function StepBasic({ form, setForm, t, isAr, submitCount = 0 }) {
  return (
    <div className="border border-neutral-200 rounded-2xl p-5 bg-white space-y-3">
      <p className="text-xs font-semibold text-neutral-950">{t("stepBasic")}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <SmartField
          label={t("facilityName")}
          value={form.name}
          onChange={(v) => setForm((p) => ({ ...p, name: v }))}
          placeholder={isAr ? "مثال: شركة الأمل" : "e.g. Al Amal"}
          required
          autoComplete="organization"
          submitCount={submitCount}
          validate={(val, { isAr }) => {
            if (isEmpty(val)) return { ok: false, message: isAr ? "هذا الحقل مطلوب." : "This field is required." };
            if (!minLen(val, 2)) return { ok: false, message: isAr ? "اكتب اسمًا أوضح (حرفين+)." : "Enter at least 2 characters." };
            return { ok: true, hint: isAr ? "استخدم الاسم الرسمي إن توفر." : "Use the official company name if available." };
          }}
        />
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
            return { ok: true };
          }}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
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
            return { ok: true, hint: isAr ? "يفضل رقم للتواصل/واتساب." : "Use a reachable number (WhatsApp ok)." };
          }}
        />
        <SmartField
          label={t("email")}
          value={form.email}
          onChange={(v) => setForm((p) => ({ ...p, email: v }))}
          placeholder={isAr ? "example@mail.com" : "example@mail.com"}
          required
          autoComplete="email"
          inputMode="email"
          submitCount={submitCount}
          validate={(val, { isAr }) => {
            if (isEmpty(val)) return { ok: false, message: isAr ? "البريد مطلوب." : "Email is required." };
            if (!isValidEmail(val)) return { ok: false, message: isAr ? "البريد غير صحيح." : "Invalid email." };
            return { ok: true, hint: isAr ? "سيُستخدم للتواصل واسترجاع الحساب." : "Used for contact and recovery." };
          }}
        />
      </div>
      <SmartField
        label={t("password")}
        type="password"
        value={form.password}
        onChange={(v) => setForm((p) => ({ ...p, password: v }))}
        placeholder="••••••••"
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
          return { ok: true, hint: isAr ? "كلمة قوية = حماية أفضل." : "Stronger passwords = better security." };
        }}
      />
    </div>
  );
}

function StepCompany({ form, setForm, kinds, t, submitCount = 0 }) {
  return (
    <div className="border border-neutral-200 rounded-2xl p-5 bg-white space-y-3">
      <p className="text-xs font-semibold text-neutral-950">{t("stepCompany")}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-semibold text-neutral-700">{t("companyKind")}</label>
          <select
            value={form.kind}
            onChange={(e) => setForm((p) => ({ ...p, kind: e.target.value }))}
            className="mt-1 w-full px-4 py-3 rounded-2xl border border-neutral-200 bg-white text-sm outline-none focus:ring-2 focus:ring-neutral-200"
          >
            {kinds.map((k) => (
              <option key={k.value} value={k.value}>
                {k.label}
              </option>
            ))}
          </select>
        </div>
        <SmartField
          label={t("accountManager")}
          value={form.manager}
          onChange={(v) => setForm((p) => ({ ...p, manager: v }))}
          placeholder=""
          required
          autoComplete="name"
          submitCount={submitCount}
          validate={(val, { isAr }) => {
            if (isEmpty(val)) return { ok: false, message: isAr ? "هذا الحقل مطلوب." : "This field is required." };
            if (!minLen(val, 2)) return { ok: false, message: isAr ? "اكتب اسمًا أوضح (حرفين+)." : "Enter at least 2 characters." };
            return { ok: true, hint: isAr ? "مثال: أحمد محمد" : "e.g. Ahmed Mohamed" };
          }}
        />
      </div>

      <SmartField
        label={`${t("jobTitle")} (${t("optional")})`}
        value={form.jobTitle}
        onChange={(v) => setForm((p) => ({ ...p, jobTitle: v }))}
        placeholder=""
        autoComplete="organization-title"
        submitCount={submitCount}
        validate={(val, { isAr }) => {
          if (isEmpty(val)) return { ok: true, hint: isAr ? "اختياري — يساعد في الترتيب الداخلي." : "Optional — helps internal routing." };
          if (!minLen(val, 2)) return { ok: false, message: isAr ? "اكتب مسمى وظيفي واضح." : "Enter a clearer job title." };
          return { ok: true };
        }}
      />
    </div>
  );
}

function StepDocs({ docs, setDocs, t, isAr }) {
  const openFile = (file) => {
    const url = URL.createObjectURL(file);
    window.open(url, "_blank", "noopener,noreferrer");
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
    <div className="border border-neutral-200 rounded-2xl p-5 bg-white space-y-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold text-neutral-950">{t("uploadDocs")}</p>
        <div className="flex items-center gap-3">
          {docs.length ? (
            <button
              type="button"
              onClick={clearAll}
              className="text-xs font-semibold text-neutral-900 hover:underline"
            >
              {isAr ? "حذف الكل" : "Clear all"}
            </button>
          ) : null}
          <span className="text-xs text-neutral-500">{t("required")}</span>
        </div>
      </div>

      <div className="border border-neutral-200 rounded-2xl p-4 bg-white space-y-3">
        {/* Add more */}
        <label className="block">
          <div className="cursor-pointer border border-dashed border-neutral-300 rounded-2xl p-4 hover:bg-neutral-50 transition">
            <p className="text-sm text-neutral-700">{t("uploadHint")}</p>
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
        ) : (
          <p className="text-xs text-neutral-500">{isAr ? "لم يتم رفع ملفات بعد." : "No files uploaded yet."}</p>
        )}
      </div>
    </div>
  );
}

function StepReview({ form, docs, t, isAr }) {
  const kindLabel =
    form.kind === "supplier"
      ? t("supplier")
      : form.kind === "distributor"
      ? t("distributor")
      : t("manufacturer");

  return (
    <div className="border border-neutral-200 rounded-2xl p-5 bg-white space-y-4">
      <p className="text-xs font-semibold text-neutral-950">{t("reviewAndSubmit")}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Summary label={t("facilityName")} value={form.name} />
        <Summary label={t("city")} value={form.city} />
        <Summary label={t("phone")} value={form.phone} />
        <Summary label={t("email")} value={form.email} />
        <Summary label={t("companyKind")} value={kindLabel} />
        <Summary label={t("accountManager")} value={form.manager} />
      </div>

      <div className="border border-neutral-200 rounded-2xl p-4">
        <p className="text-xs font-semibold text-neutral-950 mb-2">{t("uploadDocs")}</p>
        <ul className="text-xs text-neutral-700 list-disc pl-5">
          {docs.map((f) => (
            <li key={f.name}>{f.name}</li>
          ))}
        </ul>
      </div>

      <p className="text-[11px] text-neutral-500">
        {isAr
          ? "بالضغط على إرسال، سيتم تحويل الحساب إلى قيد المراجعة حتى يتم التحقق." 
          : "After submitting, your account will be set to pending review until verification."}
      </p>
    </div>
  );
}

function Summary({ label, value }) {
  return (
    <div className="border border-neutral-200 rounded-2xl p-4">
      <p className="text-xs text-neutral-500">{label}</p>
      <p className="text-sm font-semibold text-neutral-900 mt-1 break-words">{value || "-"}</p>
    </div>
  );
}

export default RegisterCompany;
