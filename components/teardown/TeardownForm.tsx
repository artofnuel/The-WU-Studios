"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { teardownSchema } from "@/lib/teardown";

type Field = "name" | "email" | "website";
type Status = "idle" | "sending" | "sent";

const EMPTY = { name: "", email: "", website: "" };

const fieldBase =
  "w-full border-0 border-b border-line-l bg-transparent py-3 font-body text-[16px] text-chalk outline-none transition-colors duration-300 placeholder:text-chalk/35 focus:border-lime aria-[invalid=true]:border-alert";

export function TeardownForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field | "form", string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [honeypot, setHoneypot] = useState("");
  const [sentName, setSentName] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);

  // The confirmation is shorter than the form, so bring it into view and announce it.
  useEffect(() => {
    if (status !== "sent") return;
    sentRef.current?.focus({ preventScroll: true });
    sentRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [status]);

  const validateField = (field: Field) => {
    const result = teardownSchema.safeParse({ ...values, nickname: "" });
    const issue = result.success
      ? undefined
      : result.error.issues.find((item) => item.path[0] === field);
    setErrors((prev) => ({ ...prev, [field]: issue?.message }));
    return !issue;
  };

  const setField = (field: Field, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => (prev[field] || prev.form ? { ...prev, [field]: undefined, form: undefined } : prev));
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = teardownSchema.safeParse({ ...values, nickname: honeypot });
    if (!parsed.success) {
      const next: Partial<Record<Field | "form", string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if ((key === "name" || key === "email" || key === "website") && !next[key]) {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      const first = (["name", "email", "website"] as Field[]).find((field) => next[field]);
      if (first) formRef.current?.querySelector<HTMLInputElement>(`#teardown-${first}`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/teardown", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setErrors({ form: data.error || "That didn't send. Try again in a moment." });
        setStatus("idle");
        return;
      }
      setSentName(values.name.split(" ")[0] || values.name);
      setValues(EMPTY);
      setErrors({});
      setStatus("sent");
    } catch {
      setErrors({ form: "Network hiccup — please try again, or email us directly." });
      setStatus("idle");
    }
  };

  if (status === "sent") {
    return (
      <div
        ref={sentRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="scroll-mt-[calc(var(--nav-h)+16px)] outline-none flex flex-col justify-between rounded-frame border border-line-l bg-ink-2 p-[clamp(22px,3vw,40px)]"
      >
        <div>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-lime font-display text-[20px] leading-none text-ink">
            ✓
          </span>
          <h2 className="mt-6 font-display text-[clamp(30px,3.4vw,46px)] uppercase leading-[0.92] text-chalk">
            Request{" "}
            <em className="font-cond font-extrabold lowercase italic text-lime">received.</em>
          </h2>
          <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.65] text-chalk/80">
            Thanks{sentName ? `, ${sentName}` : ""}. We&rsquo;ll walk through your site ourselves and
            come back within one working day with up to five fixes on one page — and an honest
            answer on whether we&rsquo;re the right people to make them.
          </p>
          <p className="mt-4 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ash">
            No obligation · No sales sequence · Just the teardown
          </p>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button type="button" variant="solid" onClick={() => setStatus("idle")}>
            Send another site
          </Button>
          <Link
            href="/work"
            className="border-b-[1.5px] border-chalk/50 pb-1 font-body text-xs font-extrabold uppercase leading-none tracking-[0.1em] text-chalk no-underline transition-colors hover:border-lime hover:text-lime"
          >
            See the work →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-frame border border-line-l bg-ink-2 p-[clamp(22px,3vw,40px)]">
      <p className="eyebrow text-ash">
        <span className="mr-2 text-lime">(01)</span> Request a teardown
      </p>
      <h2 className="mt-3 font-display text-[clamp(30px,3.4vw,46px)] uppercase leading-[0.92] text-chalk">
        Three fields.{" "}
        <em className="font-cond font-extrabold lowercase italic text-lime">One working day.</em>
      </h2>

      <form ref={formRef} noValidate onSubmit={submit} className="mt-7 flex flex-col gap-6">
        {/* Honeypot */}
        <div aria-hidden className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
          <label htmlFor="teardown-nickname">Leave this field empty</label>
          <input
            id="teardown-nickname"
            name="nickname"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="teardown-name" className="eyebrow mb-1.5 block text-ash">
              Your name <span className="text-lime">*</span>
            </label>
            <input
              id="teardown-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Ada Obi"
              className={fieldBase}
              value={values.name}
              onChange={(event) => setField("name", event.target.value)}
              onBlur={() => validateField("name")}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? "teardown-name-error" : undefined}
            />
            {errors.name ? (
              <p id="teardown-name-error" role="alert" className="mt-2 text-[13px] leading-snug text-alert">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="teardown-email" className="eyebrow mb-1.5 block text-ash">
              Email <span className="text-lime">*</span>
            </label>
            <input
              id="teardown-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="ada@yourbrand.com"
              className={fieldBase}
              value={values.email}
              onChange={(event) => setField("email", event.target.value)}
              onBlur={() => validateField("email")}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? "teardown-email-error" : undefined}
            />
            {errors.email ? (
              <p id="teardown-email-error" role="alert" className="mt-2 text-[13px] leading-snug text-alert">
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label htmlFor="teardown-website" className="eyebrow mb-1.5 block text-ash">
            Your website <span className="text-lime">*</span>
          </label>
          <input
            id="teardown-website"
            name="website"
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder="yourbrand.com"
            className={fieldBase}
            value={values.website}
            onChange={(event) => setField("website", event.target.value)}
            onBlur={() => validateField("website")}
            aria-invalid={errors.website ? true : undefined}
            aria-describedby={errors.website ? "teardown-website-error" : undefined}
          />
          {errors.website ? (
            <p id="teardown-website-error" role="alert" className="mt-2 text-[13px] leading-snug text-alert">
              {errors.website}
            </p>
          ) : (
            <p className="mt-2 text-[12px] leading-snug text-smoke">
              Don&rsquo;t have one yet? That&rsquo;s fine — send a brief instead and we&rsquo;ll
              start from where you are.
            </p>
          )}
        </div>

        {errors.form ? (
          <p role="alert" className="rounded-[10px] border border-alert/60 bg-alert/10 px-4 py-3 text-[13px] leading-snug text-chalk">
            {errors.form}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
          <Button type="submit" variant="solid" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Request my teardown"}
            {status === "sending" ? null : <span aria-hidden>→</span>}
          </Button>
          <p className="font-mono text-[10px] font-medium uppercase leading-relaxed tracking-[0.1em] text-ash">
            Free · 20 minutes · No obligation
          </p>
        </div>

        <p className="text-[12px] leading-snug text-ash">
          We only use your details to reply.{" "}
          <Link href="/privacy" className="underline underline-offset-2 transition-colors hover:text-lime">
            How we handle them
          </Link>
        </p>
      </form>
    </div>
  );
}
