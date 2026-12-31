import { beforeEach, describe, expect, it, vi } from "vitest";

const { send, createBrief } = vi.hoisted(() => ({ send: vi.fn(), createBrief: vi.fn() }));
vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));
vi.mock("@/lib/brief/store", () => ({ createBrief, isBriefStoreConfigured: () => true }));
vi.mock("@/lib/rate-limit", () => ({
  clientIp: () => "test",
  rateLimit: async () => ({ success: true, reset: 0 }),
}));

import { POST as postBrief } from "@/app/api/brief/route";
import { POST as postTeardown } from "@/app/api/teardown/route";

const INBOX = "emmanuelinua.work@gmail.com";
const VISITOR = "ada@visitor.test";
const ok = { data: { id: "1" }, error: null };
const failed = {
  data: null,
  error: { name: "validation_error", message: `Can't send to ${VISITOR}`, statusCode: 403 },
};

const teardown = { name: "Ada Obi", email: VISITOR, website: "ada.com" };
const brief = {
  name: "Ada Obi",
  email: VISITOR,
  packages: ["web"],
  goals: "We need a new website for our bakery.",
};
const request = (body: unknown) =>
  new Request("http://test.local/api", { method: "POST", body: JSON.stringify(body) });

let logged: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  send.mockReset().mockResolvedValue(ok);
  createBrief.mockReset().mockResolvedValue(undefined);
  vi.stubEnv("RESEND_API_KEY", "re_test");
  vi.stubEnv("BRIEF_NOTIFY_EMAIL", "hello@wustudios.example");
  vi.spyOn(console, "info").mockImplementation(() => {});
  logged = vi.spyOn(console, "error").mockImplementation(() => {});
  logged.mockClear();
});

describe("POST /api/teardown", () => {
  it("notifies the real inbox, then confirms to the visitor", async () => {
    expect((await postTeardown(request(teardown))).status).toBe(201);
    expect(send.mock.calls.map(([message]) => message.to)).toEqual([INBOX, VISITOR]);
  });

  it.each([
    ["Resend returns an error", () => send.mockResolvedValue(failed)],
    ["Resend throws", () => send.mockRejectedValue(new Error(`offline ${VISITOR}`))],
  ])("fails with the contact email when %s", async (_label, arrange) => {
    arrange();
    const response = await postTeardown(request(teardown));
    expect(response.status).toBe(502);
    expect((await response.json()).error).toContain(INBOX);
    expect(send).toHaveBeenCalledTimes(1); // no "got it" to the visitor
    expect(JSON.stringify(logged.mock.calls)).not.toContain(VISITOR);
  });

  it("fails when there is no API key", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const response = await postTeardown(request(teardown));
    expect(response.status).toBe(502);
    expect((await response.json()).error).toContain(INBOX);
    expect(send).not.toHaveBeenCalled();
  });

  it("never shows the visitor a separate notification inbox", async () => {
    vi.stubEnv("BRIEF_NOTIFY_EMAIL", "private@owner.test");
    await postTeardown(request(teardown));
    await postBrief(request(brief));
    const toVisitor = send.mock.calls.map(([message]) => message).filter((m) => m.to === VISITOR);
    expect(toVisitor).toHaveLength(2);
    expect(JSON.stringify(toVisitor)).not.toContain("private@owner.test");
    expect(toVisitor.every((m) => m.replyTo === INBOX)).toBe(true);
  });

  it("still succeeds when only the auto-reply fails", async () => {
    send.mockResolvedValueOnce(ok).mockResolvedValueOnce(failed);
    expect((await postTeardown(request(teardown))).status).toBe(201);
  });

  it("accepts honeypot submissions without emailing", async () => {
    const response = await postTeardown(request({ ...teardown, nickname: "bot" }));
    expect(response.status).toBe(200);
    expect(send).not.toHaveBeenCalled();
  });
});

describe("POST /api/brief", () => {
  it("stores the brief, emails both sides and reports the copy as sent", async () => {
    const response = await postBrief(request(brief));
    expect(response.status).toBe(201);
    expect(await response.json()).toMatchObject({ ok: true, copySent: true });
    expect(createBrief).toHaveBeenCalledTimes(1);
    expect(send.mock.calls.map(([message]) => message.to)).toEqual([INBOX, VISITOR]);
  });

  it("stays 201 without promising a copy when Resend returns an error", async () => {
    send.mockResolvedValue(failed);
    const response = await postBrief(request(brief));
    expect(response.status).toBe(201);
    expect((await response.json()).copySent).toBe(false);
    expect(JSON.stringify(logged.mock.calls)).not.toContain(VISITOR);
  });

  it("stays 201 without promising a copy when there is no API key", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const response = await postBrief(request(brief));
    expect(response.status).toBe(201);
    expect((await response.json()).copySent).toBe(false);
  });

  it("returns 500 and sends nothing when the brief can't be stored", async () => {
    createBrief.mockRejectedValue(new Error("down"));
    expect((await postBrief(request(brief))).status).toBe(500);
    expect(send).not.toHaveBeenCalled();
  });

  it("never stores or emails honeypot submissions", async () => {
    const response = await postBrief(request({ ...brief, company_website: "bot" }));
    expect(response.status).toBe(422); // the schema rejects it before the route's own check
    expect(createBrief).not.toHaveBeenCalled();
    expect(send).not.toHaveBeenCalled();
  });
});
