import React, { useMemo, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";

/**
 * SmartField
 * - Shows helpful, field-specific hints
 * - Validates on blur and on submit attempts
 * - Keeps existing design (Tailwind classes) with subtle feedback
 */
export default function SmartField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  autoComplete,
  inputMode,
  name,
  // Validation
  validate, // (value, { isAr }) => { ok: boolean, message?: string, hint?: string, severity?: 'error'|'info' }
  submitCount = 0,
}) {
  const { lang, isRTL } = useLanguage();
  const isAr = lang === "ar";
  const [touched, setTouched] = useState(false);

  const result = useMemo(() => {
    if (!validate) return { ok: true };
    return validate(value, { isAr });
  }, [validate, value, isAr]);

  const shouldShow = touched || submitCount > 0;
  const hasError = shouldShow && result && result.ok === false;

  const inputClass =
    "mt-1 w-full px-4 py-3 rounded-2xl border bg-white text-sm outline-none focus:ring-2 focus:ring-neutral-200 " +
    (hasError ? "border-red-300 focus:ring-red-100" : "border-neutral-200");

  return (
    <div>
      <label className="text-xs font-semibold text-neutral-700">
        {label} {required ? <span className="text-neutral-400">*</span> : null}
      </label>

      <input
        name={name}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => setTouched(true)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={hasError ? "true" : "false"}
        className={inputClass}
      />

      {/* Feedback */}
      {hasError ? (
        <p className={"mt-1 text-[11px] text-red-600 " + (isRTL ? "text-right" : "text-left")}>⚠️ {result.message}</p>
      ) : result?.hint ? (
        <p className={"mt-1 text-[11px] text-neutral-500 " + (isRTL ? "text-right" : "text-left")}>💡 {result.hint}</p>
      ) : null}
    </div>
  );
}
