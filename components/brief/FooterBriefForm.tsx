"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { CopyLinkButton } from "@/components/brief/CopyLinkButton";
import { CurrencySwitcher } from "@/components/brief/CurrencySwitcher";
import { Button } from "@/components/ui/Button";
import { ContactLinks } from "@/components/ui/ContactLinks";
import { chipClasses } from "@/components/ui/Chip";
import {
  briefPackageValues,
  briefSchema,
  budgetLabels,
  budgetTierValues,
  normalizeBudgetTier,
  packageLabels,
  projectTypeOptions,
  timelineOptions,
  togglePackage,
} from "@/lib/brief/schema";
import { site } from "@/lib/site";
import { useBriefStore } from "@/lib/store/brief";
import { useCurrencyStore } from "@/lib/store/currency";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<string, string>>;

interface BriefResult {
  id: string;
  url: string;
  pdf: string;
  /** True when the confirmation email was accepted for delivery */
  copySent: boolean;
}

const fieldBase =
  "w-full rounded-none border-0 border-b border-line-l bg-transparent py-2 font-body text-[14px] text-chalk outline-none transition-colors duration-300 placeholder:text-chalk/35 focus:border-lime aria-[invalid=true]:border-alert";

const selectBase = cn(
  fieldBase,
  "bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2210%22 height=%226%22 viewBox=%220 0 10 6%22><path d=%22M1 1l4 4 4-4%22 fill=%22none%22 stroke=%22%23A5A59D%22 stroke-width=%221.5%22/></svg>')] cursor-pointer appearance-none bg-[length:10px_6px] bg-[position:right_2px_center] bg-no-repeat pr-6 [&>option]:bg-ink [&>option]:text-chalk",
);

const chipBase =
  "cursor-pointer hover:border-chalk/50 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-lime";

/**
 * Compact one-step brief for the footer (foundation §6.11).
 * Shares the same zustand draft as the 4-step form on /start, so anything typed
 * here is still there if the visitor clicks through to the full version.
 */
export function FooterBriefForm() {
  const draft = useBriefStore((s) => s.draft);
  const setField = useBriefStore((s) => s.setField);
  const reset = useBriefStore((s) => s.reset);

  const currency = useCurrencyStore((s) => s.currency);
  const initializeCurrency = useCurrencyStore((s) => s.initialize);

  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<BriefResult | null>(null);
  const [sentEmail, setSentEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    void useBriefStore.persist?.rehydrate();
  }, []);

  useEffect(() => {
    void initializeCurrency();
  }, [initializeCurrency]);

  useEffect(() => {
    if (result) successRef.current?.focus();
  }, [result]);

  const clearError = (key: string) => {
    setErrors((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const submit = async () => {
    const payload = {
      ...draft,
      budgetCurrency: currency,
      company_website: honeypot,
    };
    const parsed = briefSchema.safeParse(payload);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !next[key] && key !== "company_website") {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      setSubmitError(null);
      const first = Object.keys(next)[0];
      if (first) {
        window.setTimeout(() => document.getElementById(`fb-${first}`)?.focus(), 30);
      }
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    try {
      const response = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json().catch(() => ({}))) as {
        id?: string;
        url?: string;
        pdf?: string;
        copySent?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
      };
      if (!response.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setSubmitError(data.error ?? "Something went wrong sending your brief. Please try again.");
        return;
      }
      setSentEmail(draft.email);
      setResult({ id: data.id!, url: data.url!, pdf: data.pdf!, copySent: data.copySent === true });
      reset();
    } catch {
      setSubmitError(
        "Network hiccup — your brief wasn't sent. Check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  /* Success — same share link + PDF as the full brief */
  if (result) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="flex h-full flex-col justify-between gap-8 rounded-frame border border-lime/40 bg-ink-2 p-[clamp(20px,2.4vw,36px)] outline-none"
      >
        <div>
          <span
            aria-hidden
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-lime font-display text-[20px] leading-none text-ink"
          >
            ✓
          </span>
          <p className="mt-5 font-display text-[clamp(28px,3vw,44px)] leading-[0.95] text-chalk uppercase">
            Brief received.
            <br />
            <em className="font-cond font-extrabold text-lime lowercase italic">
              We&rsquo;re on it.
            </em>
          </p>
          <p className="mt-4 max-w-[44ch] text-[14px] leading-[1.6] text-chalk/80">
            A human will read every word and come back within one business day — with sharp
            questions or a scoped quote.
          </p>
          <dl className="mt-6 grid gap-3 border-y border-line-l py-4 sm:grid-cols-2">
            <div>
              <dt className="eyebrow text-ash">Brief ID</dt>
              <dd className="mt-1.5 font-mono text-[13px] tracking-[0.04em] text-lime">
                {result.id}
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="eyebrow text-ash">Shareable link</dt>
              <dd className="mt-1.5 truncate font-mono text-[11px] tracking-[0.02em] text-chalk">
                {result.url}
              </dd>
            </div>
          </dl>
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <CopyLinkButton path={`/brief/${result.id}`} variant="solid" />
            <Button href={result.pdf} variant="outline" external>
              Download PDF <span aria-hidden>↗</span>
            </Button>
          </div>
          <p className="mt-5 text-[12px] leading-[1.6] text-ash">
            {result.copySent ? (
              <>
                A copy is on its way to{" "}
                <span className="text-chalk">{sentEmail || "your inbox"}</span>.{" "}
              </>
            ) : null}
            <Link
              href={`/brief/${result.id}`}
              className="text-chalk underline decoration-line-l underline-offset-4 transition-colors hover:text-lime"
            >
              Open the brief page →
            </Link>
          </p>
          <ContactLinks className="mt-5 text-chalk" />
        </div>
      </div>
    );
  }

  const err = (key: string) =>
    errors[key] ? (
      <p
        id={`fb-${key}-error`}
        role="alert"
        className="mt-1.5 font-body text-[12px] leading-snug text-alert"
      >
        {errors[key]}
      </p>
    ) : null;
  const ariaProps = (key: string) => ({
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `fb-${key}-error` : undefined,
  });

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void submit();
      }}
      className="rounded-frame border border-line-l bg-ink-2 p-[clamp(18px,2.2vw,32px)]"
    >
      <div className="flex items-baseline justify-between gap-4">
        <p className="eyebrow text-ash">
          <span className="text-lime">●</span> The brief · one step
        </p>
        <p className="hidden eyebrow text-ash sm:block">Two minutes</p>
      </div>

      {/* Honeypot */}
      <div aria-hidden className="absolute top-auto left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor="fb-company-website">Leave this field empty</label>
        <input
          id="fb-company-website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="mt-5 grid gap-x-5 gap-y-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fb-name" className="mb-1 block eyebrow text-ash">
            Name <span className="text-lime">*</span>
          </label>
          <input
            id="fb-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Ada Obi"
            className={fieldBase}
            value={draft.name}
            onChange={(e) => {
              setField("name", e.target.value);
              clearError("name");
            }}
            {...ariaProps("name")}
          />
          {err("name")}
        </div>
        <div>
          <label htmlFor="fb-email" className="mb-1 block eyebrow text-ash">
            Email <span className="text-lime">*</span>
          </label>
          <input
            id="fb-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="ada@yourbrand.com"
            className={fieldBase}
            value={draft.email}
            onChange={(e) => {
              setField("email", e.target.value);
              clearError("email");
            }}
            {...ariaProps("email")}
          />
          {err("email")}
        </div>
        <div>
          <label htmlFor="fb-business" className="mb-1 block eyebrow text-ash">
            Business <span className="text-smoke">(optional)</span>
          </label>
          <input
            id="fb-business"
            name="business"
            type="text"
            autoComplete="organization"
            placeholder="Your brand or venture"
            className={fieldBase}
            value={draft.business}
            onChange={(e) => setField("business", e.target.value)}
            {...ariaProps("business")}
          />
          {err("business")}
        </div>
        <div>
          <label htmlFor="fb-website" className="mb-1 block eyebrow text-ash">
            Current site <span className="text-smoke">(optional)</span>
          </label>
          <input
            id="fb-website"
            name="website"
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder="yourbrand.com"
            className={fieldBase}
            value={draft.website}
            onChange={(e) => {
              setField("website", e.target.value);
              clearError("website");
            }}
            {...ariaProps("website")}
          />
          {err("website")}
        </div>
      </div>

      {/* Project type chips */}
      <fieldset className="mt-5">
        <legend className="mb-2.5 eyebrow text-ash">Project type</legend>
        <div className="flex flex-wrap gap-1.5">
          {projectTypeOptions.map((option) => {
            const checked = draft.projectType === option;
            return (
              <label
                key={option}
                className={cn(
                  chipClasses({ tone: checked ? "lime" : "outline-light" }),
                  checked && "border-lime bg-lime text-ink",
                  chipBase,
                  "h-8 px-3 text-[10px]",
                )}
              >
                {option}
                <input
                  type="radio"
                  name="footer-projectType"
                  value={option}
                  className="sr-only"
                  checked={checked}
                  onChange={() =>
                    setField("projectType", checked ? "" : (option as typeof draft.projectType))
                  }
                />
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Package chips — multi-select */}
      <fieldset className="mt-4">
        <legend className="mb-2.5 eyebrow text-ash">
          Packages <span className="text-smoke">(pick one or more)</span>
        </legend>
        <div className="flex flex-wrap gap-1.5" {...ariaProps("packages")}>
          {briefPackageValues.map((value) => {
            const checked = draft.packages.includes(value);
            return (
              <label
                key={value}
                className={cn(
                  chipClasses({ tone: checked ? "lime" : "outline-light" }),
                  checked && "border-lime bg-lime text-ink",
                  chipBase,
                  "h-8 px-3 text-[10px]",
                )}
              >
                {packageLabels[value]}
                <input
                  id={value === briefPackageValues[0] ? "fb-packages" : undefined}
                  type="checkbox"
                  name="packages"
                  value={value}
                  className="sr-only"
                  checked={checked}
                  onChange={() => {
                    setField("packages", togglePackage(draft.packages, value));
                    clearError("packages");
                  }}
                />
              </label>
            );
          })}
        </div>
        {err("packages")}
      </fieldset>

      {/* Budget + timeline as compact selects */}
      <div className="mt-4 grid gap-x-5 gap-y-4 sm:grid-cols-2">
        <div>
          <div className="mb-1 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <label htmlFor="fb-budget" className="block eyebrow text-ash">
              Budget <span className="text-smoke">(optional)</span>
            </label>
            <CurrencySwitcher size="sm" />
          </div>
          <select
            id="fb-budget"
            name="budget"
            className={cn(selectBase, !draft.budget && "text-chalk/45")}
            value={draft.budget}
            onChange={(e) => setField("budget", normalizeBudgetTier(e.target.value))}
          >
            <option value="">Pick a range</option>
            {budgetTierValues.map((tier) => (
              <option key={tier} value={tier}>
                {budgetLabels[currency][tier]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="fb-timeline" className="mb-1 block eyebrow text-ash">
            Timeline <span className="text-smoke">(optional)</span>
          </label>
          <select
            id="fb-timeline"
            name="timeline"
            className={cn(selectBase, !draft.timeline && "text-chalk/45")}
            value={draft.timeline}
            onChange={(e) => setField("timeline", e.target.value)}
          >
            <option value="">When do you need it?</option>
            {timelineOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="fb-goals" className="mb-1 block eyebrow text-ash">
          Message <span className="text-lime">*</span>
        </label>
        <textarea
          id="fb-goals"
          name="goals"
          rows={3}
          placeholder="What you do, where you're stuck, what success looks like…"
          className={cn(fieldBase, "resize-y leading-[1.55]")}
          value={draft.goals}
          onChange={(e) => {
            setField("goals", e.target.value);
            clearError("goals");
          }}
          {...ariaProps("goals")}
        />
        {err("goals")}
      </div>

      {submitError ? (
        <div
          role="alert"
          className="mt-4 rounded-[10px] border border-alert/50 bg-alert/10 px-4 py-3 font-body text-[13px] leading-snug text-chalk"
        >
          {submitError}{" "}
          <a
            href={`mailto:${site.contact.email}`}
            className="text-lime underline underline-offset-2"
          >
            Email us instead →
          </a>
        </div>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-4">
        <Button
          type="submit"
          variant="solid"
          size="sm"
          disabled={submitting}
          className="h-12 px-6 text-[12px]"
        >
          {submitting ? "Sending…" : "Send the brief"} <span aria-hidden>→</span>
        </Button>
        <Link
          href="/teardown"
          className="group inline-flex items-center gap-1.5 font-body text-[11px] font-extrabold tracking-[0.1em] text-chalk/80 uppercase no-underline transition-colors hover:text-lime"
        >
          Or get a free teardown
          <span
            aria-hidden
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          >
            →
          </span>
        </Link>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line-l pt-4">
        <p className="text-[11px] leading-[1.5] text-ash">
          Shareable link + PDF the moment it&rsquo;s sent. No newsletters.{" "}
          <Link href="/privacy" className="underline underline-offset-2 transition-colors hover:text-lime">
            How we handle your details
          </Link>
        </p>
        <Link
          href="/start"
          className="font-mono text-[10px] font-medium tracking-[0.1em] text-chalk/80 uppercase underline decoration-line-l underline-offset-4 transition-colors hover:text-lime"
        >
          Prefer the full brief? 4-step version →
        </Link>
      </div>
    </form>
  );
}
