import React from "react";
import PillButton from "./PillButton";

export default function ConfirmModal({
  open,
  title,
  description,
  confirmText,
  cancelText,
  danger = false,
  loading = false,
  onConfirm,
  onClose,
  icon,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/40"
        onClick={loading ? undefined : onClose}
      />

      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-neutral-200 overflow-hidden">
          <div className="p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-2xl border border-neutral-200 bg-neutral-50 flex items-center justify-center text-lg">
                {icon || "⚠️"}
              </div>

              <div className="flex-1">
                <h3 className="text-sm font-semibold text-neutral-900">
                  {title}
                </h3>
                {description ? (
                  <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                    {description}
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-neutral-200 flex gap-2">
            <PillButton className="flex-1" onClick={onClose} disabled={loading}>
              {cancelText || "إلغاء"}
            </PillButton>

            <button
              onClick={onConfirm}
              disabled={loading}
              className={`flex-1 rounded-full px-3 py-1.5 text-xs border transition disabled:opacity-70 ${
                danger
                  ? "border-neutral-900 bg-neutral-900 text-white hover:bg-black"
                  : "border-neutral-200 hover:bg-neutral-100"
              }`}
            >
              {loading ? "..." : confirmText || "تأكيد"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
