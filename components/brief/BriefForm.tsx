"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { CopyLinkButton } from "@/components/brief/CopyLinkButton";
import { CurrencySwitcher } from "@/components/brief/CurrencySwitcher";
import { Button, buttonClasses } from "@/components/ui/Button";
import { ContactLinks } from "@/components/ui/ContactLinks";
import { chipClasses } from "@/components/ui/Chip";
import {
  briefPackageValues,
  briefStepSchemas,
  briefSteps,
  budgetLabels,
  budgetTierValues,
  formatBudget,
  formatPackages,
  packageLabels,
  preselectPackage,
  projectTypeOptions,
  timelineOptions,
  togglePackage,
  type BriefPackage,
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
  "w-full border-0 border-b border-line-l bg-transparent py-3 font-body text-[16px] text-chalk outline-none transition-colors duration-300 placeholder:text-chalk/35 focus:border-lime aria-[invalid=true]:border-alert";

/**
 * Applies /start?package=… to the draft. Rehydrates first so the saved draft is merged
 * with, not overwritten by, the pick — whichever of this and BriefForm's effect runs first.
 * The param is then dropped from the URL, so coming back or reloading can't undo a later choice.
 */
function PackageFromUrl() {
  const value = useSearchParams().get("package");

  useEffect(() => {
    void useBriefStore.persist?.rehydrate(); // synchronous with sessionStorage
    const { draft, setField } = useBriefStore.getState();
    const next = preselectPackage(draft.packages, value);
    if (next !== draft.packages) setField("packages", [...next]);

    const url = new URL(window.location.href);
    if (!url.searchParams.has("package")) return;
    url.searchParams.delete("package");
    window.history.replaceState(null, "", url);
  }, [value]);

  return null;
}

export function BriefForm() {
  const draft = useBriefStore((s) => s.draft);
  const step = useBriefStore((s) => s.step);
  const setField = useBriefStore((s) => s.setField);
  const setStep = useBriefStore((s) => s.setStep);
  const reset = useBriefStore((s) => s.reset);

  const currency = useCurrencyStore((s) => s.currency);
  const initializeCurrency = useCurrencyStore((s) => s.initialize);

  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<BriefResult | null>(null);
  const [sentEmail, setSentEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const formTopRef = useRef<HTMLDivElement>(null);

  // Draft lives in sessionStorage (skipped during SSR) — rehydrate after mount.
  useEffect(() => {
    void useBriefStore.persist?.rehydrate();
  }, []);

  // Detect the visitor's budget currency once, after hydration.
  useEffect(() => {
    void initializeCurrency();
  }, [initializeCurrency]);

  // Move focus to the new step heading + scroll the card into view on step change.
  useEffect(() => {
    if (result) {
      successRef.current?.focus();
      return;
    }
    if (step > 0 || errors.name) stepHeadingRef.current?.focus({ preventScroll: true });
    // Only when the top of the card has scrolled away, so loading the page never jumps.
    const card = formTopRef.current;
    if (card && card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: "start", behavior: "instant" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, result]);

  const clearError = (key: string) => {
    setErrors((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const validateStep = (index: number): Errors => {
    if (index >= briefStepSchemas.length) return {};
    const schema = briefStepSchemas[index];
    const parsed = schema.safeParse(draft);
    if (parsed.success) return {};
    const next: Errors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !next[key]) next[key] = issue.message;
    }
    return next;
  };

  const focusFirstError = (next: Errors) => {
    const first = Object.keys(next)[0];
    if (!first) return;
    window.setTimeout(() => {
      const el = document.getElementById(`brief-${first}`);
      el?.focus({ preventScroll: false });
    }, 30);
  };

  const goNext = () => {
    const next = validateStep(step);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      focusFirstError(next);
      return;
    }
    setStep(Math.min(step + 1, briefSteps.length - 1));
  };

  const goBack = () => {
    setErrors({});
    setStep(Math.max(step - 1, 0));
  };

  const validateAll = (): Errors => {
    const all: Errors = { ...validateStep(0), ...validateStep(1), ...validateStep(2) };
    if (draft.packages.length === 0) {
      all.packages = "Pick at least one package — or “Not sure yet”.";
    }
    if (!draft.goals.trim()) all.goals = "Tell us a little about what you need.";
    return all;
  };

  const submit = async () => {
    const all = validateAll();
    setErrors(all);
    if (Object.keys(all).length > 0) {
      // Jump back to the first step that has a problem.
      const firstKey = Object.keys(all)[0];
      const firstStep = ["name", "email", "business"].includes(firstKey ?? "")
        ? 0
        : ["packages", "timeline"].includes(firstKey ?? "")
          ? 1
          : 2;
      setStep(firstStep);
      focusFirstError(all);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    try {
      const response = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...draft,
          budgetCurrency: currency,
          company_website: honeypot,
        }),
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
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
          setStep(0);
        }
        setSubmitError(data.error ?? "Something went wrong sending your brief. Please try again.");
        return;
      }

      setSentEmail(draft.email);
      setResult({ id: data.id!, url: data.url!, pdf: data.pdf!, copySent: data.copySent === true });
      reset();
    } catch {
      setSubmitError("Network hiccup — your brief wasn't sent. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  /* ------------------------------------------------------------------ */
  /* Success                                                             */
  /* ------------------------------------------------------------------ */
  if (result) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="min-w-0 scroll-mt-[calc(var(--nav-h)+16px)] rounded-frame border border-lime/40 bg-ink-2 p-[clamp(20px,3vw,40px)] outline-none"
      >
        <span
          aria-hidden
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-lime font-display text-[24px] leading-none text-ink"
        >
          ✓
        </span>
        <h2 className="mt-6 font-display text-[clamp(36px,4.6vw,60px)] uppercase leading-[0.9] text-chalk">
          Brief received.
          <br />
          <em className="font-cond font-extrabold lowercase italic text-lime">We&rsquo;re on it.</em>
        </h2>
        <p className="mt-5 max-w-[46ch] text-lead text-chalk/85">
          We&rsquo;ve got it. A human will read every word and come back within one business day —
          with sharp questions or a scoped quote.
        </p>

        <dl className="mt-7 grid gap-4 border-y border-line-l py-5 sm:grid-cols-2">
          <div>
            <dt className="eyebrow text-ash">Your brief ID</dt>
            <dd className="mt-1.5 font-mono text-[15px] tracking-[0.04em] text-lime">{result.id}</dd>
          </div>
          <div className="min-w-0">
            <dt className="eyebrow text-ash">Shareable link</dt>
            <dd className="mt-1.5 truncate font-mono text-[12px] tracking-[0.02em] text-chalk">
              {result.url}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <CopyLinkButton path={`/brief/${result.id}`} variant="solid" />
          <Button href={result.pdf} variant="outline" external>
            Download PDF <span aria-hidden>↗</span>
          </Button>
          <Link
            href={`/brief/${result.id}`}
            className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ash underline decoration-line-l underline-offset-4 transition-colors hover:text-lime"
          >
            Open brief page
          </Link>
        </div>
        <ContactLinks className="mt-6 text-chalk" />

        <p className="mt-7 text-[13px] leading-[1.6] text-ash">
          {result.copySent ? (
            <>
              A copy is on its way to{" "}
              <span className="text-chalk">{sentEmail || "your inbox"}</span>.{" "}
            </>
          ) : null}
          Bookmark the link — it is yours to share with partners, investors or your team.
        </p>
      </div>
    );
  }

  /* ------------------------------------------------------------------ */
  /* Form                                                                */
  /* ------------------------------------------------------------------ */
  const progress = ((step + 1) / briefSteps.length) * 100;
  const err = (key: string) =>
    errors[key] ? (
      <p id={`brief-${key}-error`} role="alert" className="mt-2 font-body text-[13px] leading-snug text-alert">
        {errors[key]}
      </p>
    ) : null;
  const ariaProps = (key: string) => ({
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `brief-${key}-error` : undefined,
  });

  return (
    <div
      ref={formTopRef}
      className="min-w-0 scroll-mt-[calc(var(--nav-h)+16px)] rounded-frame border border-line-l bg-ink-2 p-[clamp(20px,3vw,40px)]"
    >
      {/* Search params are runtime data — isolated so the form itself stays prerendered. */}
      <Suspense fallback={null}>
        <PackageFromUrl />
      </Suspense>

      {/* Progress head */}
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow text-ash" aria-live="polite">
          Step <span className="text-lime">{String(step + 1).padStart(2, "0")}</span> /{" "}
          {String(briefSteps.length).padStart(2, "0")}
        </p>
        <p className="eyebrow hidden text-ash sm:block">{briefSteps[step]!.hint}</p>
      </div>
      <div className="mt-4 h-0.5 w-full overflow-hidden rounded-full bg-line-l" aria-hidden>
        <div
          className="h-full rounded-full bg-lime transition-[width] duration-500 ease-brand-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          if (step < briefSteps.length - 1) goNext();
          else void submit();
        }}
        className="mt-8"
      >
        {/* Honeypot — hidden from humans and assistive tech */}
        <div aria-hidden className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
          <label htmlFor="company_website_confirm">Leave this field empty</label>
          <input
            id="company_website_confirm"
            name="company_website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <h2
          ref={stepHeadingRef}
          tabIndex={-1}
          className="font-display text-[clamp(30px,3.4vw,46px)] uppercase leading-[0.92] text-chalk outline-none"
        >
          {step === 0 ? (
            <>
              First, <em className="font-cond font-extrabold lowercase italic text-lime">who are you?</em>
            </>
          ) : step === 1 ? (
            <>
              What are we <em className="font-cond font-extrabold lowercase italic text-lime">building?</em>
            </>
          ) : step === 2 ? (
            <>
              Tell us <em className="font-cond font-extrabold lowercase italic text-lime">more.</em>
            </>
          ) : (
            <>
              One last look — <em className="font-cond font-extrabold lowercase italic text-lime">then send.</em>
            </>
          )}
        </h2>

        {/* Step 1 — You */}
        <div hidden={step !== 0} className="mt-7 flex flex-col gap-6">
          <div>
            <label htmlFor="brief-name" className="eyebrow mb-1.5 block text-ash">
              Your name <span className="text-lime">*</span>
            </label>
            <input
              id="brief-name"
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
            <label htmlFor="brief-email" className="eyebrow mb-1.5 block text-ash">
              Email <span className="text-lime">*</span>
            </label>
            <input
              id="brief-email"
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
            <label htmlFor="brief-business" className="eyebrow mb-1.5 block text-ash">
              Business / brand <span className="text-smoke">(optional)</span>
            </label>
            <input
              id="brief-business"
              name="business"
              type="text"
              autoComplete="organization"
              placeholder="Your brand or venture"
              className={fieldBase}
              value={draft.business}
              onChange={(e) => {
                setField("business", e.target.value);
                clearError("business");
              }}
              {...ariaProps("business")}
            />
            {err("business")}
          </div>
        </div>

        {/* Step 2 — Project */}
        <div hidden={step !== 1} className="mt-7 flex flex-col gap-7">
          <fieldset>
            <legend className="eyebrow mb-3 text-ash">
              Project type <span className="text-smoke">(optional)</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {projectTypeOptions.map((option) => {
                const checked = draft.projectType === option;
                return (
                  <label
                    key={option}
                    className={cn(
                      chipClasses({ tone: checked ? "lime" : "outline-light" }),
                      "cursor-pointer hover:border-chalk/50 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-lime",
                    )}
                  >
                    {option}
                    <input
                      type="radio"
                      name="projectType"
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

          <fieldset>
            <legend className="eyebrow mb-1.5 text-ash">
              Which packages fit? <span className="text-lime">*</span>
            </legend>
            <p className="mb-3 text-[13px] leading-snug text-ash">
              Pick one, several, or the full package. Not sure yet is a fine answer too.
            </p>
            <div className="grid gap-2.5" {...ariaProps("packages")}>
              {briefPackageValues.map((value) => {
                const checked = draft.packages.includes(value);
                const isExclusive = value === "full" || value === "unsure";
                return (
                  <label
                    key={value}
                    className={cn(
                      "flex cursor-pointer items-center justify-between gap-4 rounded-[10px] border px-4 py-3.5 transition-colors duration-250",
                      "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-lime",
                      checked
                        ? "border-lime bg-lime/10 text-chalk"
                        : "border-line-l bg-transparent text-chalk/85 hover:border-chalk/40",
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        aria-hidden
                        className={cn(
                          "flex h-4 w-4 items-center justify-center border",
                          isExclusive ? "rounded-full" : "rounded-[4px]",
                          checked ? "border-lime bg-lime" : "border-chalk/40",
                        )}
                      >
                        {checked ? (
                          <span
                            className={cn(
                              "bg-ink",
                              isExclusive ? "h-1.5 w-1.5 rounded-full" : "h-2 w-2 rounded-[2px]",
                            )}
                          />
                        ) : null}
                      </span>
                      <span className="font-body text-[15px] font-semibold">
                        {packageLabels[value as BriefPackage]}
                      </span>
                    </span>
                    <span className="hidden font-mono text-[10px] uppercase tracking-[0.1em] text-ash sm:block">
                      {value === "ideation"
                        ? "Strategy & roadmap"
                        : value === "web"
                          ? "Sites, stores, care"
                          : value === "marketing"
                            ? "SEO, content, ads"
                            : value === "full"
                              ? "All three, one journey"
                              : "Help me choose"}
                    </span>
                    <input
                      id={value === briefPackageValues[0] ? "brief-packages" : undefined}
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

          <fieldset>
            <legend className="eyebrow mb-3 text-ash">
              Timeline <span className="text-smoke">(optional)</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {timelineOptions.map((option) => {
                const checked = draft.timeline === option;
                return (
                  <label
                    key={option}
                    className={cn(
                      chipClasses({ tone: checked ? "lime" : "outline-light" }),
                      "cursor-pointer hover:border-chalk/50 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-lime",
                    )}
                  >
                    {option}
                    <input
                      type="radio"
                      name="timeline"
                      value={option}
                      className="sr-only"
                      checked={checked}
                      onChange={() => setField("timeline", option)}
                    />
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>

        {/* Step 3 — Scope */}
        <div hidden={step !== 2} className="mt-7 flex flex-col gap-7">
          <fieldset>
            <legend className="eyebrow mb-3 text-ash">
              Budget range <span className="text-smoke">(optional — helps us scope honestly)</span>
            </legend>
            <div className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-smoke">
                Show in
              </span>
              <CurrencySwitcher />
            </div>
            <div className="flex flex-wrap gap-2">
              {budgetTierValues.map((tier) => {
                const checked = draft.budget === tier;
                return (
                  <label
                    key={tier}
                    className={cn(
                      chipClasses({ tone: checked ? "lime" : "outline-light" }),
                      checked && "border-lime bg-lime text-ink",
                      "cursor-pointer hover:border-chalk/50 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-lime",
                    )}
                  >
                    {budgetLabels[currency][tier]}
                    <input
                      type="radio"
                      name="budget"
                      value={tier}
                      className="sr-only"
                      checked={checked}
                      onChange={() => setField("budget", tier)}
                    />
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label htmlFor="brief-website" className="eyebrow mb-1.5 block text-ash">
              Current website <span className="text-smoke">(optional)</span>
            </label>
            <input
              id="brief-website"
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

          <div>
            <label htmlFor="brief-goals" className="eyebrow mb-1.5 block text-ash">
              What are we building? <span className="text-lime">*</span>
            </label>
            <textarea
              id="brief-goals"
              name="goals"
              rows={5}
              placeholder="What you do, where you're stuck, what success looks like in six months…"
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
        </div>

        {/* Step 4 — Review */}
        <div hidden={step !== 3} className="mt-7">
          <dl className="divide-y divide-line-l border-y border-line-l">
            {[
              ["Name", draft.name || "—"],
              ["Email", draft.email || "—"],
              ["Business", draft.business || "—"],
              ["Project type", draft.projectType || "—"],
              ["Packages", formatPackages(draft.packages)],
              ["Timeline", draft.timeline || "—"],
              ["Budget", formatBudget(draft.budget, currency) || "—"],
              ["Current site", draft.website || "—"],
            ].map(([label, value]) => (
              <div key={label} className="grid grid-cols-[110px_1fr] gap-4 py-3">
                <dt className="eyebrow pt-0.5 text-ash">{label}</dt>
                <dd className="break-words font-body text-[15px] text-chalk">{value}</dd>
              </div>
            ))}
            <div className="grid grid-cols-[110px_1fr] gap-4 py-4">
              <dt className="eyebrow pt-0.5 text-ash">Brief</dt>
              <dd className="whitespace-pre-wrap font-body text-[15px] leading-[1.55] text-chalk">
                {draft.goals || "—"}
              </dd>
            </div>
          </dl>

          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {briefSteps.slice(0, 3).map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStep(i)}
                className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ash underline decoration-line-l underline-offset-4 transition-colors hover:text-lime"
              >
                Edit {s.label.toLowerCase()}
              </button>
            ))}
          </div>

          <p className="mt-6 text-[13px] leading-[1.6] text-ash">
            By sending this brief you agree we can email you about it. No newsletters, no lists —
            just this conversation. Your brief gets a private, shareable link and a PDF the moment
            it&rsquo;s sent. How we handle your details:{" "}
            <Link href="/privacy" className="underline underline-offset-2 transition-colors hover:text-lime">
              Privacy
            </Link>
            .
          </p>
        </div>

        {/* Form-level error */}
        {submitError ? (
          <div
            role="alert"
            className="mt-6 rounded-[10px] border border-alert/50 bg-alert/10 px-4 py-3 font-body text-[14px] leading-snug text-chalk"
          >
            {submitError}{" "}
            <a href={`mailto:${site.contact.email}`} className="text-lime underline underline-offset-2">
              Email us instead →
            </a>
          </div>
        ) : null}

        {/* Nav buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line-l pt-6">
          {step > 0 ? (
            <button type="button" onClick={goBack} className={buttonClasses({ variant: "outline" })}>
              <span aria-hidden>←</span> Back
            </button>
          ) : (
            <span aria-hidden className="hidden sm:block" />
          )}

          {step < briefSteps.length - 1 ? (
            <Button type="submit" variant="solid">
              Continue <span aria-hidden>→</span>
            </Button>
          ) : (
            <Button type="submit" variant="solid" disabled={submitting}>
              {submitting ? "Sending…" : "Send the brief"} <span aria-hidden>→</span>
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
