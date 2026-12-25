import { readFileSync } from "node:fs";
import vm from "node:vm";
import ts from "typescript";
import { describe, expect, it } from "vitest";

const options = ["LinkedIn", "Friend referral", "Previous attendee", "Google", "LLM search", "Luma"];

// Run notification code only against an in-memory email service, never a live endpoint.
function notificationHarness(name: string) {
  let handler: (req: { method: string; json: () => Promise<unknown> }) => Promise<{ status: number }> = async () => ({ status: 500 });
  const messages: { html: string }[] = [];
  const source = readFileSync(`supabase/functions/${name}/index.ts`, "utf8").replace(/^import .*;\n/gm, "");
  const code = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.None } }).outputText;
  vm.runInNewContext(code, {
    serve: (fn: typeof handler) => { handler = fn; },
    Resend: class { emails = { send: async (message: { html: string }) => { messages.push(message); return { id: "offline-test" }; } }; },
    Deno: { env: { get: () => "offline-test" } },
    Response: class { status: number; constructor(_body: unknown, init: { status?: number } = {}) { this.status = init.status ?? 200; } },
    console: { log: () => {}, error: () => {} },
  });
  return { handler, messages };
}

for (const name of ["send-contact-notification", "send-teardown-notification"]) {
  describe(name, () => {
    const base = { firstName: "Test", lastName: "Person", company: "Company", title: "Owner", email: "test@example.com", message: "Hello", companyName: "Company", applicationDescription: "App", isAppPublic: "yes", otherComments: "Comments" };
    async function render(referral: Record<string, unknown>) {
      const { handler, messages } = notificationHarness(name);
      const response = await handler({ method: "POST", json: async () => ({ ...base, ...referral }) });
      expect(response.status).toBe(200);
      expect(messages).toHaveLength(1);
      return messages[0]?.html ?? "";
    }
    it.each(options)("includes exactly matched referral answer %s", async (referralSource) => {
      const html = await render({ referralSource });
      expect(html).toContain(`<p><strong>How did you find us?</strong> ${referralSource}</p>`);
    });
    it.each(["", "linkedin", " LinkedIn", "Other", "<script>bad</script>", null, 1])("omits unsupported answer %s without changing the email", async (referralSource) => {
      const original = await render({});
      expect(await render({ referralSource })).toBe(original);
      expect(original).not.toContain("How did you find us?");
    });
    it("keeps working when referralSource is missing", async () => {
      expect(await render({})).toContain("Test Person");
    });
  });
}
