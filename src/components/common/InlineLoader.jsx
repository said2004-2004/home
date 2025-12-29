import React from "react";

// Small inline loader used inside buttons (same style as dashboard Settings modals)
export default function InlineLoader() {
  return (
    <span className="w-4 h-4 border-2 border-neutral-200 border-t-neutral-900 rounded-full animate-spin" />
  );
}
