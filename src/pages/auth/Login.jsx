import React, { useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Card from "../../components/common/Card";
import Badge from "../../components/common/Badge";
import InlineLoader from "../../components/common/InlineLoader";
import { ModalHeader, ModalWrapper } from "../../components/common/Modal";
import { useLanguage } from "../../context/LanguageContext";
import SmartField from "../../components/common/SmartField";
import { isEmpty, isValidIdentifier, isValidPassword } from "../../utils/validators";

function Login() {
  const { t, lang, isRTL } = useLanguage();
  const isAr = lang === "ar";
  const navigate = useNavigate();

  const [accountType, setAccountType] = useState("buyer");
  const [form, setForm] = useState({ identifier: "", password: "", remember: true });
  const [error, setError] = useState("");
  const [submitCount, setSubmitCount] = useState(0);

  // Forgot password flow (3-step modals) – matching dashboard modal style
  const [forgotStep, setForgotStep] = useState(null); // null | "phone" | "otp" | "newPass"
  const [resetPhone, setResetPhone] = useState("");

  const benefits = useMemo(() => {
    if (accountType === "company") {
      return isAr
        ? [
            "إدارة المنتجات والأسعار بطريقة منظمة",
            "استقبال الطلبات وتتبعها بدون فوضى",
            "تقارير مبسطة لمتابعة الأداء",
          ]
        : [
            "Manage products & pricing in one place",
            "Receive and track orders cleanly",
            "Simple reports to follow performance",
          ];
    }
    return isAr
      ? [
          "البحث وطلب الأدوية بسرعة",
          "حفظ الطلبات السابقة والفواتير",
          "التعامل مع أكثر من مورد عبر منصة واحدة",
        ]
      : [
          "Search and order faster",
          "Keep invoices and order history",
          "Work with multiple suppliers in one platform",
        ];
  }, [accountType, isAr]);

  const onSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSubmitCount((c) => c + 1);

    // Field-level validation (design-only)
    if (isEmpty(form.identifier) || isEmpty(form.password)) {
      setError(isAr ? "يرجى إكمال الحقول المطلوبة." : "Please complete the required fields.");
      return;
    }
    if (!isValidIdentifier(form.identifier)) {
      setError(isAr ? "تحقق من رقم الهاتف أو البريد." : "Please check phone/email format.");
      return;
    }
    if (!isValidPassword(form.password)) {
      setError(isAr ? "كلمة المرور غير مطابقة للمتطلبات." : "Password does not meet requirements.");
      return;
    }
    // Standalone public/auth project: demo navigation.
    navigate("/");
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Info card */}
        <Card className="p-5 md:p-8">
          <div className={"space-y-2 " + (isRTL ? "text-right" : "text-left")}>
            <div className="flex items-center justify-between gap-3">
              <h1 className="text-lg md:text-xl font-extrabold text-neutral-950">{t("loginTitle")}</h1>
              <Badge>{isAr ? "B2B" : "B2B"}</Badge>
            </div>
            <p className="text-sm text-neutral-700">
              {isAr
                ? "اختر نوع الحساب لتجربة أوضح — الاختيار يساعد في التوجيه فقط."
                : "Choose account type for a tailored experience — it only helps with guidance."}
            </p>
          </div>

          {/* Account type tabs */}
          <div className="mt-5 grid grid-cols-2 gap-2">
            <TypeTab active={accountType === "buyer"} onClick={() => setAccountType("buyer")}
              icon="🏥"
            >
              {t("buyer")}
            </TypeTab>
            <TypeTab active={accountType === "company"} onClick={() => setAccountType("company")}
              icon="🏭"
            >
              {t("company")}
            </TypeTab>
          </div>

          <div className="mt-5 rounded-2xl border border-neutral-200 bg-white p-5">
            <p className="text-xs font-semibold text-neutral-950">
              {accountType === "company" ? (isAr ? "ماذا ستحصل كشركة؟" : "What you get as a company") : (isAr ? "ماذا ستحصل كمشتري؟" : "What you get as a buyer")}
            </p>
            <ul className={"mt-3 space-y-2 text-sm text-neutral-700 " + (isRTL ? "pr-4" : "pl-4") + " list-disc"}>
              {benefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>

            <div className="mt-4 text-xs text-neutral-500">
              {isAr
                ? "لن نعرض منتجات أو أسعار عامة — المنصة مخصصة لأعمال فقط."
                : "No public pricing — the platform is for businesses only."}
            </div>
          </div>
        </Card>

        {/* Form card */}
        <Card className="p-5 md:p-8">
          <form onSubmit={onSubmit} className="space-y-3">
            <div className={"space-y-1 " + (isRTL ? "text-right" : "text-left")}>
              <p className="text-sm font-semibold text-neutral-950">{isAr ? "بيانات الدخول" : "Credentials"}</p>
              <p className="text-xs text-neutral-600">
                {isAr ? "استخدم رقم الهاتف أو البريد." : "Use your phone number or email."}
              </p>
            </div>

            <SmartField
              label={t("phoneOrEmail")}
              value={form.identifier}
              onChange={(v) => setForm((p) => ({ ...p, identifier: v }))}
              placeholder={isAr ? "09xxxxxxxx أو example@mail.com" : "09xxxxxxxx or example@mail.com"}
              autoComplete="username"
              inputMode="text"
              required
              submitCount={submitCount}
              validate={(val, { isAr }) => {
                if (isEmpty(val)) return { ok: false, message: isAr ? "هذا الحقل مطلوب." : "This field is required." };
                if (!isValidIdentifier(val)) {
                  return {
                    ok: false,
                    message: isAr ? "أدخل رقم ليبي بصيغة 09xxxxxxxx أو بريد صحيح." : "Enter 09xxxxxxxx or a valid email.",
                  };
                }
                return { ok: true, hint: isAr ? "يمكنك استخدام الهاتف أو البريد." : "You can use phone or email." };
              }}
            />

            <SmartField
              label={t("password")}
              type="password"
              value={form.password}
              onChange={(v) => setForm((p) => ({ ...p, password: v }))}
              placeholder={isAr ? "••••••••" : "••••••••"}
              autoComplete="current-password"
              required
              submitCount={submitCount}
              validate={(val, { isAr }) => {
                if (isEmpty(val)) return { ok: false, message: isAr ? "كلمة المرور مطلوبة." : "Password is required." };
                if (!isValidPassword(val)) {
                  return {
                    ok: false,
                    message: isAr ? "8 أحرف+ وبها رقم وحرف وبدون مسافات." : "8+ chars, with a letter & number, no spaces.",
                  };
                }
                return { ok: true, hint: isAr ? "نصيحة: تجنب كلمات المرور الشائعة." : "Tip: avoid common passwords." };
              }}
            />

            <div className="flex items-center justify-between gap-3">
              <label className="inline-flex items-center gap-2 text-xs text-neutral-600">
                <input
                  type="checkbox"
                  checked={form.remember}
                  onChange={(e) => setForm((p) => ({ ...p, remember: e.target.checked }))}
                  className="rounded border-neutral-300"
                />
                {t("rememberMe")}
              </label>
              <button
                type="button"
                onClick={() => setForgotStep("phone")}
                className="text-xs text-neutral-700 hover:underline"
              >
                {t("forgotPassword")}
              </button>
            </div>

            {error ? <p className="text-xs text-red-600">{error}</p> : null}

            <button
              type="submit"
              className="h-11 w-full rounded-full bg-neutral-950 text-white font-semibold border border-neutral-950 hover:bg-neutral-900 transition"
            >
              {t("signIn")}
            </button>

            <div className="pt-2 text-xs text-neutral-600 flex items-center justify-between">
              <span>{t("dontHaveAccount")}</span>
              <Link to="/register" className="font-semibold text-neutral-900 hover:underline">
                {t("createAccount")}
              </Link>
            </div>

            <div className="text-[11px] text-neutral-500">
              {isAr
                ? "هذه نسخة تصميم فقط (بدون ربط فعلي)."
                : "Design-only version (no backend)."}
            </div>
          </form>
        </Card>
      </div>

      {/* Forgot password modals */}
      {forgotStep === "phone" && (
        <ForgotPasswordPhoneModal
          isAr={isAr}
          isRTL={isRTL}
          onClose={() => setForgotStep(null)}
          onSubmit={async ({ phone }) => {
            // demo: simulate sending OTP
            await new Promise((res) => setTimeout(res, 900));
            setResetPhone(phone);
            setForgotStep("otp");
          }}
        />
      )}
      {forgotStep === "otp" && (
        <ForgotPasswordOtpModal
          isAr={isAr}
          isRTL={isRTL}
          phone={resetPhone}
          onClose={() => setForgotStep(null)}
          onSubmit={async () => {
            await new Promise((res) => setTimeout(res, 900));
            setForgotStep("newPass");
          }}
        />
      )}
      {forgotStep === "newPass" && (
        <ForgotPasswordNewPassModal
          isAr={isAr}
          isRTL={isRTL}
          onClose={() => setForgotStep(null)}
          onSubmit={async () => {
            await new Promise((res) => setTimeout(res, 900));
            setForgotStep(null);
          }}
        />
      )}
    </div>
  );
}

function TypeTab({ active, children, onClick, icon }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        "h-11 rounded-full border text-sm font-semibold transition inline-flex items-center justify-center gap-2 " +
        (active
          ? "bg-neutral-950 text-white border-neutral-950"
          : "bg-white text-neutral-900 border-neutral-200 hover:bg-neutral-50")
      }
    >
      <span aria-hidden="true">{icon}</span>
      {children}
    </button>
  );
}

export default Login;

/* ========== Forgot Password Modals (matching dashboard Settings style) ========== */

function FPTextInput({ label, value, onChange, type = "text", placeholder }) {
  return (
    <div className="flex flex-col text-xs gap-1">
      <span className="text-neutral-700">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-neutral-200 rounded-xl px-3 py-2 bg-white text-xs focus:outline-none focus:ring focus:ring-neutral-200"
      />
    </div>
  );
}

function ForgotPasswordPhoneModal({ isAr, isRTL, onClose, onSubmit }) {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!phone.trim()) {
      setError(isAr ? "يرجى إدخال رقم الهاتف." : "Please enter your phone number.");
      return;
    }
    try {
      setLoading(true);
      await (onSubmit?.({ phone }) ?? new Promise((res) => setTimeout(res, 900)));
    } catch {
      setError(isAr ? "حدث خطأ أثناء إرسال رمز التحقق." : "Error while sending verification code.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <ModalWrapper onClose={onClose}>
      <ModalHeader title={isAr ? "نسيت كلمة المرور" : "Forgot password"} onClose={onClose} />
      <form onSubmit={handleSubmit} className={"space-y-3 text-xs " + (isRTL ? "text-right" : "text-left")}>
        {error ? (
          <div className="text-[11px] text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">{error}</div>
        ) : null}

        <FPTextInput
          label={isAr ? "رقم الهاتف" : "Phone number"}
          type="tel"
          value={phone}
          onChange={setPhone}
          placeholder={isAr ? "09xxxxxxxx" : "09xxxxxxxx"}
        />
        <p className="text-[11px] text-neutral-600">
          {isAr ? "سيتم إرسال رمز تحقق (OTP) إلى رقم الهاتف." : "An OTP verification code will be sent to your phone."}
        </p>

        <div className="flex gap-2 mt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 border border-neutral-200 rounded-full px-3 py-1.5 text-xs hover:bg-neutral-100"
          >
            {isAr ? "إلغاء" : "Cancel"}
          </button>
          <button
            type="submit"
            className="flex-1 bg-neutral-900 text-white rounded-full px-3 py-1.5 text-xs hover:bg-neutral-800 flex items-center justify-center gap-2"
          >
            {loading && <InlineLoader />}
            {isAr ? "إرسال" : "Send"}
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}

function ForgotPasswordOtpModal({ isAr, isRTL, phone, onClose, onSubmit }) {
  const [code, setCode] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRefs = useRef([]);

  function focusIndex(i) {
    const el = inputRefs.current?.[i];
    if (el) el.focus();
  }

  function handleChange(index, value) {
    const v = (value ?? "").replace(/\D/g, "");
    if (v.length > 1) return;
    const updated = [...code];
    updated[index] = v;
    setCode(updated);
    if (v && index < 3) focusIndex(index + 1);
  }

  function handleKeyDown(index, e) {
    if (e.key === "Backspace") {
      if (code[index]) {
        // clear current
        const updated = [...code];
        updated[index] = "";
        setCode(updated);
      } else if (index > 0) {
        focusIndex(index - 1);
      }
      return;
    }

    if (e.key === "Enter") {
      // If not complete, move to first empty; else submit naturally
      const firstEmpty = code.findIndex((d) => !d);
      if (firstEmpty !== -1) {
        e.preventDefault();
        focusIndex(firstEmpty);
      }
    }

    if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (index > 0) focusIndex(index - 1);
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      if (index < 3) focusIndex(index + 1);
    }
  }

  function handlePaste(e) {
    const text = (e.clipboardData?.getData("text") ?? "").replace(/\D/g, "");
    if (!text) return;
    e.preventDefault();
    const next = ["", "", "", ""];
    for (let i = 0; i < 4; i++) next[i] = text[i] ?? "";
    setCode(next);
    const lastFilled = Math.min(text.length, 4) - 1;
    focusIndex(Math.max(0, lastFilled));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const finalCode = code.join("");
    if (finalCode.length !== 4) {
      setError(isAr ? "أدخل رمز مكوّن من 4 أرقام." : "Enter a 4-digit code.");
      return;
    }
    try {
      setLoading(true);
      await (onSubmit?.({ code: finalCode }) ?? new Promise((res) => setTimeout(res, 900)));
    } catch {
      setError(isAr ? "رمز التحقق غير صحيح." : "Verification code is incorrect.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <ModalWrapper onClose={onClose}>
      <ModalHeader title={isAr ? "رمز التحقق" : "Verification code"} onClose={onClose} />
      <p className={"text-[11px] mb-3 text-neutral-600 " + (isRTL ? "text-right" : "text-left")}>
        {isAr ? `تم إرسال الرمز إلى: ${phone}` : `Code sent to: ${phone}`}
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error ? (
          <div className="text-[11px] text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">{error}</div>
        ) : null}

        <div className={"flex justify-between gap-2 " + (isRTL ? "flex-row-reverse" : "flex-row")}>
          {code.map((digit, i) => (
            <input
              key={i}
              ref={(el) => (inputRefs.current[i] = el)}
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              onPaste={handlePaste}
              className="w-12 h-12 rounded-xl border border-neutral-300 text-center text-lg focus:outline-none focus:ring focus:ring-neutral-200"
            />
          ))}
        </div>
        <button
          type="submit"
          className="w-full bg-neutral-900 text-white rounded-full px-3 py-2 text-xs hover:bg-neutral-800 flex items-center justify-center gap-2"
        >
          {loading && <InlineLoader />}
          {isAr ? "تحقق" : "Verify"}
        </button>
      </form>
    </ModalWrapper>
  );
}

function ForgotPasswordNewPassModal({ isAr, isRTL, onClose, onSubmit }) {
  const [newPass, setNewPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!newPass || !confirm) {
      setError(isAr ? "جميع الحقول مطلوبة." : "All fields required.");
      return;
    }
    if (newPass.length < 6) {
      setError(isAr ? "كلمة المرور يجب أن تكون على الأقل 6 أحرف." : "Password must be at least 6 characters.");
      return;
    }
    if (newPass !== confirm) {
      setError(isAr ? "كلمة المرور غير متطابقة." : "Password confirmation mismatch.");
      return;
    }

    try {
      setLoading(true);
      await (onSubmit?.({ newPassword: newPass }) ?? new Promise((res) => setTimeout(res, 900)));
    } catch {
      setError(isAr ? "حدث خطأ أثناء تعيين كلمة المرور." : "Error while setting new password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <ModalWrapper onClose={onClose}>
      <ModalHeader title={isAr ? "تعيين كلمة مرور جديدة" : "Set new password"} onClose={onClose} />
      <form onSubmit={handleSubmit} className={"space-y-3 text-xs " + (isRTL ? "text-right" : "text-left")}>
        {error ? (
          <div className="text-[11px] text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">{error}</div>
        ) : null}

        <FPTextInput
          label={isAr ? "كلمة المرور الجديدة" : "New password"}
          type="password"
          value={newPass}
          onChange={setNewPass}
          placeholder="••••••••"
        />
        <FPTextInput
          label={isAr ? "تأكيد كلمة المرور" : "Confirm password"}
          type="password"
          value={confirm}
          onChange={setConfirm}
          placeholder="••••••••"
        />
        <button
          type="submit"
          className="w-full bg-neutral-900 text-white rounded-full px-3 py-2 text-xs hover:bg-neutral-800 flex items-center justify-center gap-2"
        >
          {loading && <InlineLoader />}
          {isAr ? "حفظ" : "Save"}
        </button>
      </form>
    </ModalWrapper>
  );
}
