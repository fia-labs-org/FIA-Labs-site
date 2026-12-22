import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");

test("/beyond-vector-search is a self-canonical explainer on federatedintel.ai", () => {
  const page = read("src/routes/beyond-vector-search.tsx");
  assert.match(page, /createFileRoute\("\/beyond-vector-search"\)/);
  assert.match(page, /const ORIGIN = "https:\/\/federatedintel\.ai"/);
  assert.match(page, /const PATH = "\/beyond-vector-search"/);
  assert.match(page, /const URL = `\$\{ORIGIN\}\$\{PATH\}`/);
  assert.match(page, /"@type": "Article"/);
  assert.match(page, /"@type": "BreadcrumbList"/);
  assert.match(page, /"@type": "FAQPage"/);
  assert.match(page, /150 free credits, no card/);
  assert.match(page, /Human judgment remains the authority/);
  assert.match(page, /to="\/what-is-symbolic-ai"/);
  assert.match(page, /to="\/audit-ai-agent-decisions"/);
  assert.match(page, /to="\/method"/);
  assert.doesNotMatch(page, /\[VERIFY\]/);
  assert.doesNotMatch(page, /Forthcoming/i);
  assert.doesNotMatch(page, /fia-labs\.com/);
  assert.doesNotMatch(page, /knowledge graph|RDF store/i);
  assert.doesNotMatch(page, /pricing method/i);
});

test("listings and companion pages point at /beyond-vector-search", () => {
  assert.match(
    read("public/sitemap.xml"),
    /https:\/\/federatedintel\.ai\/beyond-vector-search/,
  );
  assert.match(read("public/llms.txt"), /federatedintel\.ai\/beyond-vector-search/);
  assert.match(read("src/components/site-footer.tsx"), /to="\/beyond-vector-search"/);
  assert.match(read("src/routes/what-is-symbolic-ai.tsx"), /to="\/beyond-vector-search"/);
  assert.match(read("src/routes/method.tsx"), /to="\/beyond-vector-search"/);
  assert.match(read("src/routes/research.tsx"), /to="\/beyond-vector-search"/);
});

test("does not rewrite the audit guide or claim the research-note calendar row", () => {
  const audit = read("src/routes/audit-ai-agent-decisions.tsx");
  assert.doesNotMatch(audit, /beyond-vector-search/);
  assert.doesNotMatch(audit, /AEO-2026-11-23-14/);
  const page = read("src/routes/beyond-vector-search.tsx");
  assert.match(page, /not a claimed row/);
  assert.doesNotMatch(page, /AEO-2026-11-23-14/);
});
