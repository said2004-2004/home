import React from "react";

function PillButton({ children, className = "", ...props }) {
  return (
    <button
      className={`px-3 py-1 rounded-full border border-neutral-200 text-xs hover:bg-neutral-100 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default PillButton;
