"use client";

import { useRouter } from "next/navigation";

export default function BackNavButton({
  fallbackHref = "/",
  label = "Previous page",
  className = "",
}: {
  fallbackHref?: string;
  label?: string;
  className?: string;
}) {
  const router = useRouter();

  function handleBack() {
    if (typeof window !== "undefined") {
      const ref = document.referrer;
      const cameFromLogin = ref.includes("/admin/login");
      if (window.history.length > 1 && !cameFromLogin) {
        router.back();
        return;
      }
    }
    router.push(fallbackHref);
  }

  return (
    <button
      type="button"
      onClick={handleBack}
      className={`cms-back-icon-btn ${className}`.trim()}
      title={label}
      aria-label={label}
    >
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m15 18-6-6 6-6" />
      </svg>
      <span>{label}</span>
    </button>
  );
}
