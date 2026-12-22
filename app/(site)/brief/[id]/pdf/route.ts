import { getBrief } from "@/lib/brief/store";
import { renderBriefPdf } from "@/lib/brief/pdf";
import { site } from "@/lib/site";

/** GET /brief/[id]/pdf — printable, shareable copy of a submitted brief. */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const brief = await getBrief(id);
  if (!brief) {
    return new Response("Brief not found", { status: 404 });
  }

  const shareUrl = `${site.url}/brief/${brief.id}`;
  const pdf = await renderBriefPdf(brief, shareUrl);

  return new Response(new Uint8Array(pdf), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="wu-brief-${brief.id}.pdf"`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
