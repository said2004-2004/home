import React from "react";

function Badge({ children, type = "default" }) {
  let base = "inline-flex items-center px-2 py-0.5 rounded-full text-[11px]";
  let styles = "";

  switch (type) {
    case "success":
      styles = "bg-green-100 text-green-800";
      break;
    case "warning":
      styles = "bg-yellow-100 text-yellow-800";
      break;
    case "danger":
      styles = "bg-red-100 text-red-800";
      break;
    default:
      styles = "bg-neutral-100 text-neutral-800";
  }

  return <span className={`${base} ${styles}`}>{children}</span>;
}

export default Badge;
