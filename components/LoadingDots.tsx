import React from "react";

export default function LoadingDots({ className }: { className?: string }) {
  return (
    <span className={`loading-dots ${className ?? ""}`} aria-hidden>
      <span />
      <span />
      <span />
    </span>
  );
}
