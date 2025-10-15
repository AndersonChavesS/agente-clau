import React from "react";

export default function Spinner({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeClass =
    size === "sm"
      ? "spinner--sm"
      : size === "lg"
      ? "spinner--lg"
      : "spinner--md";
  return (
    <span className={`spinner ${sizeClass} ${className}`} aria-hidden="true" />
  );
}
