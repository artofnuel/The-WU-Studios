import Link from "next/link";

import { cn } from "@/lib/utils";

type Variant = "outline" | "solid" | "ink";
type Size = "md" | "sm";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

interface ButtonProps extends BaseProps {
  /** Internal path → next/link · http(s)/mailto/tel → plain anchor · omit → <button> */
  href?: string;
  external?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
}

const variantClasses: Record<Variant, string> = {
  outline:
    "text-chalk border-current before:bg-indigo hover:text-chalk hover:border-indigo focus-visible:border-indigo",
  solid:
    "bg-chalk text-ink border-chalk before:bg-lime hover:text-ink hover:border-lime focus-visible:border-lime",
  ink: "text-ink border-ink before:bg-indigo hover:text-chalk hover:border-indigo focus-visible:border-indigo",
};

const sizeClasses: Record<Size, string> = {
  md: "h-14 px-[26px] text-[13px]",
  sm: "h-11 px-5 text-[11px]",
};

const baseClasses =
  "relative isolate inline-flex cursor-pointer items-center justify-center gap-3 overflow-hidden whitespace-nowrap rounded-full border-[1.5px] font-body font-extrabold uppercase leading-none tracking-[0.1em] no-underline transition-colors duration-350 ease-brand-out before:absolute before:inset-0 before:-z-10 before:translate-y-[101%] before:rounded-[inherit] before:transition-transform before:duration-450 before:ease-brand-out hover:before:translate-y-0 focus-visible:before:translate-y-0 disabled:pointer-events-none disabled:opacity-50";

export function buttonClasses({
  variant = "outline",
  size = "md",
  className,
}: {
  variant?: Variant;
  size?: Size;
  className?: string;
} = {}) {
  return cn(baseClasses, variantClasses[variant], sizeClasses[size], className);
}

/** Pill button. Renders next/link for internal hrefs, <a> for external, <button> otherwise. */
export function Button(props: ButtonProps) {
  const { variant = "outline", size = "md", className, children } = props;
  const classes = buttonClasses({ variant, size, className });

  if ("href" in props && props.href) {
    const { href, external, onClick } = props;
    const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href);

    if (isExternal) {
      return (
        <a
          href={href}
          onClick={onClick}
          className={classes}
          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} onClick={onClick} className={classes}>
        {children}
      </Link>
    );
  }

  const { type = "button", onClick, disabled } = props;
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}

/** Underlined text link with an arrow — e.g. "Get a free teardown →" */
export function LinkArrow({
  href,
  children,
  className,
  external,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}) {
  const classes = cn(
    "group inline-flex items-center gap-2 border-b-[1.5px] border-current pb-1 font-body text-xs font-extrabold uppercase leading-none tracking-[0.1em] no-underline transition-opacity duration-300 hover:opacity-70",
    className,
  );
  const arrow = (
    <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">
      →
    </span>
  );

  if (external || /^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a href={href} className={classes} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
        {children} {arrow}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children} {arrow}
    </Link>
  );
}
