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

/** /start has the full brief; / and /teardown lead with the free teardown instead. */
const HIDDEN_ON = ["/", "/teardown", "/start"];
function FormColumnWithPath() {
  return HIDDEN_ON.includes(usePathname()) ? null : <FormColumn />;
}

/**
 * Compact brief in the footer CTA row, except on HIDDEN_ON. The path is runtime
 * data only on dynamic routes (never those three), so the form is a safe Suspense fallback.
 */
export function FooterBrief() {
  return (
    <Suspense fallback={<FormColumn />}>
      <FormColumnWithPath />
    </Suspense>
  );
}
