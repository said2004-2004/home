import React from "react";

export function ModalWrapper({ children, onClose }) {
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-4 md:p-5">
          {children}
        </div>
      </div>
    </div>
  );
}

export function ModalHeader({ title, onClose }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h3 className="text-sm font-semibold text-neutral-900">{title}</h3>
      <button
        onClick={onClose}
        className="text-lg px-2 py-1 rounded-full hover:bg-neutral-100"
        aria-label="Close"
      >
        ✕
      </button>
    </div>
  );
}
