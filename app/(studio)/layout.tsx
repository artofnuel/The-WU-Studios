import type { Metadata } from "next";

/**
 * Root layout for the Sanity Studio (/admin) only.
 * Deliberately isolated from the site's root layout so Tailwind's preflight and
 * the site's global styles never touch Studio UI.
 */
export const metadata: Metadata = {
  title: "The WU Studios — Content Studio",
  robots: { index: false, follow: false },
};

export default function StudioRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
