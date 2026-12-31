"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";

import { FooterBriefForm } from "@/components/brief/FooterBriefForm";

function FormColumn() {
  return (
    <div data-footer-form className="min-w-0">
      <FooterBriefForm />
    </div>
  );
}

/** /start already is the full brief, so the compact form would only repeat it. */
function FormColumnWithPath() {
  return usePathname() === "/start" ? null : <FormColumn />;
}

/**
 * Compact brief in the footer CTA row, on every page except /start. The path is runtime
 * data only on dynamic routes (never /start), so the form is a safe Suspense fallback.
 */
export function FooterBrief() {
  return (
    <Suspense fallback={<FormColumn />}>
      <FormColumnWithPath />
    </Suspense>
  );
}
