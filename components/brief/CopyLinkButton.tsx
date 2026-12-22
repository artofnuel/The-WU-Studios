"use client";

import { useEffect, useState } from "react";

import { buttonClasses } from "@/components/ui/Button";

/** Copy the current share URL (or a given path) to the clipboard. */
export function CopyLinkButton({
  path,
  label = "Copy share link",
  variant = "solid",
  className,
}: {
  /** Path relative to the current origin; defaults to the current URL */
  path?: string;
  label?: string;
  variant?: "solid" | "ink" | "outline";
  className?: string;
}) {
  const [copied, setCopied] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (copied === "idle") return;
    const id = window.setTimeout(() => setCopied("idle"), 2200);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    const url = path ? `${window.location.origin}${path}` : window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied("copied");
    } catch {
      // Clipboard API can be blocked — fall back to a prompt-free selection trick.
      try {
        const el = document.createElement("textarea");
        el.value = url;
        el.setAttribute("readonly", "");
        el.style.position = "fixed";
        el.style.opacity = "0";
        document.body.appendChild(el);
        el.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(el);
        setCopied(ok ? "copied" : "failed");
      } catch {
        setCopied("failed");
      }
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={buttonClasses({ variant, className })}
      aria-live="polite"
    >
      {copied === "copied" ? "Link copied ✓" : copied === "failed" ? "Press Ctrl+C to copy" : label}
    </button>
  );
}
