import { LinkArrow } from "@/components/ui/Button";
import { bookingHref, whatsappHref } from "@/lib/site";
import { cn } from "@/lib/utils";

export const whatsappLabel = "Message us on WhatsApp";
export const bookingLabel = "Book a free 20-minute call";

/** WhatsApp and booking links, whichever are set in `site.contact`. Nothing when neither is. */
export function ContactLinks({ className }: { className?: string }) {
  const links = [
    { href: whatsappHref(), label: whatsappLabel },
    { href: bookingHref(), label: bookingLabel },
  ].filter((link): link is { href: string; label: string } => link.href !== null);

  if (links.length === 0) return null;
  return (
    <div className={cn("flex flex-wrap items-center gap-x-6 gap-y-4", className)}>
      {links.map((link) => (
        <LinkArrow key={link.href} href={link.href} external>
          {link.label}
        </LinkArrow>
      ))}
    </div>
  );
}
