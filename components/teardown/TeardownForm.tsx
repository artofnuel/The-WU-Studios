"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { bookingLabel, whatsappLabel } from "@/components/ui/ContactLinks";
import { bookingHref, site, whatsappHref } from "@/lib/site";
import { teardownSchema } from "@/lib/teardown";

type Field = "name" | "email" | "website";
type Status = "idle" | "sending" | "sent";

const EMPTY = { name: "", email: "", website: "" };

const fieldBase =
  "w-full border-0 border-b border-line-l bg-transparent py-3 font-body text-[16px] text-chalk outline-none transition-colors duration-300 placeholder:text-chalk/35 focus:border-lime aria-[invalid=true]:border-alert";

const textLink =
  "cursor-pointer border-b-[1.5px] border-chalk/50 pb-1 font-body text-xs font-extrabold uppercase leading-none tracking-[0.1em] text-chalk no-underline transition-colors hover:border-lime hover:text-lime";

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
    const booking = bookingHref();
    const whatsapp = whatsappHref();
    const primaryContact = booking ?? whatsapp;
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
            Thanks{sentName ? `, ${sentName}` : ""}. We&rsquo;ll go through your site ourselves and
            email you within two working days with up to five fixes on one page, and an honest answer
            on whether we&rsquo;re the right people to make them.
          </p>
          <p className="mt-3 max-w-[42ch] text-[15px] leading-[1.65] text-chalk/80">
            This message is your confirmation. Our reply will come from{" "}
            <span className="break-words text-chalk">{site.contact.email}</span>, so check your spam
            folder if you don&rsquo;t see it.
          </p>
          <p className="mt-3 max-w-[42ch] text-[15px] leading-[1.65] text-chalk/80">
            We may check in about it up to three times, then we&rsquo;ll stop. Tell us to stop sooner
            and we will.
          </p>
          <p className="mt-4 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ash">
            No obligation · No newsletter
          </p>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          {primaryContact ? (
            <>
              <Button href={primaryContact} variant="solid" external>
                {booking ? bookingLabel : whatsappLabel}
              </Button>
              {booking && whatsapp ? (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={textLink}>
                  {whatsappLabel}
                </a>
              ) : null}
              <button type="button" onClick={() => setStatus("idle")} className={textLink}>
                Send another site
              </button>
            </>
          ) : (
            <>
              <Button type="button" variant="solid" onClick={() => setStatus("idle")}>
                Send another site
              </Button>
              <Link href="/work" className={textLink}>
                See the work →
              </Link>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-frame border border-line-l bg-ink-2 p-[18px] lg:p-[clamp(22px,3vw,40px)]">
      <p className="eyebrow hidden text-ash lg:block">
        <span className="mr-2 text-lime">(01)</span> Request a teardown
      </p>
      <h2 className="mt-3 hidden font-display text-[clamp(30px,3.4vw,46px)] uppercase leading-[0.92] text-chalk lg:block">
        Three fields.{" "}
        <em className="inline-block font-cond font-extrabold lowercase italic text-lime">
          Two working days.
        </em>
      </h2>

      <form ref={formRef} noValidate onSubmit={submit} className="flex flex-col gap-4 lg:mt-7 lg:gap-6">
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

        <div className="grid gap-4 sm:grid-cols-2 lg:gap-6">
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
          ) : null}
          <p className="mt-2 text-[12px] leading-snug text-ash">
            Don&rsquo;t have one yet?{" "}
            {/* Keep focus on mousedown: blur validation would shift the layout and lose the click. */}
            <Link
              href="/start"
              onMouseDown={(event) => event.preventDefault()}
              className="text-chalk underline underline-offset-2 transition-colors hover:text-lime"
            >
              Send a brief instead
            </Link>{" "}
            and we&rsquo;ll start from where you are.
          </p>
        </div>

        {errors.form ? (
          <p role="alert" className="rounded-[10px] border border-alert/60 bg-alert/10 px-4 py-3 text-[13px] leading-snug text-chalk">
            {errors.form}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
          <Button type="submit" variant="solid" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Get my free teardown"}
            {status === "sending" ? null : <span aria-hidden>→</span>}
          </Button>
          <p className="font-mono text-[10px] font-medium uppercase leading-relaxed tracking-[0.1em] text-ash">
            Free · No obligation · No newsletter
          </p>
        </div>

        <p className="text-[12px] leading-snug text-ash">
          We use your details to reply and to check in about your teardown, up to three times.{" "}
          <Link href="/privacy" className="underline underline-offset-2 transition-colors hover:text-lime">
            How we handle them
          </Link>
        </p>
      </form>
    </div>
  );
}
