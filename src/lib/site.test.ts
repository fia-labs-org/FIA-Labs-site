import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "../..");

const HOUSE_SEAT_FILES = [
  "src/lib/site.ts",
  "src/components/fia-plan-section.tsx",
  "src/components/lite-section.tsx",
  "src/routes/work.index.tsx",
  "src/routes/company.tsx",
  "src/routes/index.tsx",
  "src/routes/lite.tsx",
  "src/routes/work.$slug.tsx",
  "src/components/site-footer.tsx",
];

const MARKETING_FILES = [
  ...HOUSE_SEAT_FILES,
  "src/routes/africa.tsx",
  "src/routes/contact.tsx",
  "src/routes/method.tsx",
  "public/llms.txt",
  "public/sitemap.xml",
];

const FORBIDDEN = [
  /add-on/i,
  /addon/i,
  /house layer/i,
  /also buy/i,
  /does not replace the desk seat/i,
];

const LIVE_SLUGS = [
  "lia",
  "mia",
  "brandium",
  "cfo-sentinel",
  "execmind",
  "aquinian",
  "cine-novelist",
] as const;

function read(rel: string) {
  return readFileSync(join(root, rel), "utf8");
}

describe("FIA Plan house-seat copy", () => {
  const site = read("src/lib/site.ts");

  it("keeps the locked product facts", () => {
    assert.match(site, /name: "FIA Plan"/);
    assert.match(site, /price: "\$50"/);
    assert.match(site, /cta: "Subscribe"/);
    assert.match(site, /active: "Active"/);
    assert.match(
      site,
      /footerFact: "1,000 credits \/ period · one FIA Tank · Federation included"/,
    );
    assert.match(
      site,
      /The house seat for FIA Labs\. One plan for the suite: law \(LIA\), medical research \(MIA\), finance \(CFO Sentinel\), strategy \(ExecMind\), brand and marketing \(Brandium\), ethics and philosophy \(Aquinian Studio\), film and narrative \(Cine Novelist\)\./,
    );
    assert.match(
      site,
      /You work at the desk that owns the question\. Conversations, files, matters, and memory stay on that desk\. Rooms are not shared\. When a matter needs another discipline, you send an FIA Brief — a packet you authorise — and read the reply\. Nothing else is shared\./,
    );
    assert.match(
      site,
      /Includes 1,000 credits each billing period across the suite, held in one shared FIA Tank\. Extra credit packs do not expire\. Shared credits and one tank are the product intent — rooms stay separate\./,
    );
    assert.match(
      site,
      /FIA Plan is an alternative to a single-desk seat, not an extra charge on top of LIA Pro or LIA SC\. It includes LIA SC; it does not include LIA Chambers\./,
    );
    assert.doesNotMatch(site, /\bauthorize[d]?\b/);
  });

  it("covers the house-seat FAQ questions", () => {
    assert.match(site, /q: "What is FIA Plan\?"/);
    assert.match(site, /q: "What is Federation — and what is an FIA Brief\?"/);
    assert.match(site, /q: "What is the FIA Tank\?"/);
    assert.match(site, /q: "How do credits and packs work\?"/);
    assert.match(site, /q: "How does FIA Plan relate to a desk seat\?"/);
    assert.match(site, /id: "fia-plan"/);
    assert.match(site, /id: "fia-tank"/);
    assert.match(site, /authorised FIA Briefs/);
    assert.match(site, /FIA_PLAN\.price\}\/\$\{FIA_PLAN\.period\}/);
  });

  it("points work and company metadata at the house seat", () => {
    assert.match(site, /FIA Plan is the house seat for the suite/);
    assert.match(read("src/routes/work.index.tsx"), /<FiaPlanSection/);
    assert.match(read("src/routes/index.tsx"), /variant="teaser"/);
    assert.match(read("src/routes/company.tsx"), /hash="fia-plan"/);
    assert.match(read("src/lib/seo.ts"), /"\/pricing": "\/work"/);
  });

  it("does not frame FIA Plan as an add-on", () => {
    for (const file of HOUSE_SEAT_FILES) {
      const source = read(file);
      for (const pattern of FORBIDDEN) {
        assert.doesNotMatch(source, pattern, `${file} matches ${pattern}`);
      }
    }
  });
});

describe("24 Sep 2026 estate canon", () => {
  const site = read("src/lib/site.ts");

  it("lists exactly seven live Pro desks and no CarCounsel", () => {
    const slugs = [...site.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(slugs, [...LIVE_SLUGS]);
    assert.equal(slugs.length, 7);
    assert.doesNotMatch(site, /carcounsel/i);
    assert.match(site, /LIVE_DESKS = APPS\.filter\(\(app\) => app\.status === "live"\)/);
  });

  it("marks Brandium and ExecMind live with existing product domains", () => {
    assert.match(site, /slug: "brandium"[\s\S]*?status: "live"/);
    assert.match(site, /marketingUrl: "https:\/\/brandium\.pro"/);
    assert.match(site, /slug: "execmind"[\s\S]*?status: "live"/);
    assert.match(site, /marketingUrl: "https:\/\/execmind\.app"/);
    assert.doesNotMatch(site, /status: "forthcoming"/);
  });

  it("keeps parent identity and specialist posture", () => {
    assert.match(site, /Federated Intelligence Architecture/);
    assert.match(site, /not an eighth app/i);
    assert.match(site, /slogan: "7 Experts\. 2 Engines\. 1 Ethical Future\."/);
    assert.match(site, /Seven live Pro desks/);
    assert.match(site, /FIA Brief/);
    assert.match(site, /FIA Tank/);
    assert.doesNotMatch(site, /\bauthorize[d]?\b/);
  });

  it("does not treat any live desk as forthcoming", () => {
    assert.doesNotMatch(site, /q: "What about Brandium/);
    for (const file of MARKETING_FILES) {
      const source = read(file);
      assert.doesNotMatch(
        source,
        /forthcoming Brandium|forthcoming ExecMind|Brandium, ExecMind, and CarCounsel remain forthcoming/i,
        `${file} still has forthcoming Brandium/ExecMind copy`,
      );
      const withoutRetiredRedirect = source.replace(
        /if \(params\.slug === "carcounsel"\) \{[\s\S]*?statusCode: 308,[\s\S]*?\}/,
        "",
      );
      assert.doesNotMatch(
        withoutRetiredRedirect,
        /CarCounsel/,
        `${file} still names CarCounsel in the live story`,
      );
    }
  });

  it("lists LIA SC and LIA Chambers in Terms and Privacy and does not name CarCounsel", () => {
    const terms = read("src/routes/terms.tsx");
    const privacy = read("src/routes/privacy.tsx");
    assert.match(
      terms,
      /LIA Pro \(Legal Intel\), LIA SC, LIA Chambers, MIA Pro \(Medical Intel\), Aquinian, Cine Novelist, Brandium, ExecMind, and CFO Sentinel/,
    );
    assert.doesNotMatch(terms, /carcounsel/i);
    assert.match(terms, /Last updated 18 November 2026/);
    assert.match(
      privacy,
      /including LIA Pro, LIA SC, LIA Chambers, MIA Pro, CFO Sentinel, Aquinian, Brandium, Cine Novelist, and ExecMind/,
    );
    assert.doesNotMatch(privacy, /carcounsel/i);
    assert.match(privacy, /Last updated 18 November 2026/);
  });
});

describe("homepage starter credits and live-desk JSON-LD", () => {
  const site = read("src/lib/site.ts");
  const home = read("src/routes/index.tsx");

  it("states the 150-credit start on the homepage", () => {
    assert.match(
      site,
      /Every desk starts with 150 free credits, no card\./,
    );
    assert.match(home, /STARTER_CREDITS_LINE/);
    assert.doesNotMatch(site, /markup|pricing method/i);
    assert.doesNotMatch(home, /markup|pricing method/i);
  });

  it("keeps Organization JSON-LD for Federated Intel AI LLC (FIA Labs)", () => {
    assert.match(site, /"@type": "Organization"/);
    assert.match(site, /name: "FIA Labs"/);
    assert.match(site, /legalName: "Federated Intel AI LLC"/);
    assert.match(home, /ORGANIZATION_JSON_LD/);
  });

  it("builds an ItemList of SoftwareApplications from live APPS only", () => {
    assert.match(site, /export function liveDeskSoftwareApplications/);
    assert.match(
      site,
      /return APPS\.filter\(\(app\) => app\.status === "live"\)/,
    );
    assert.match(site, /"@type": "ItemList"/);
    assert.match(site, /"@type": "SoftwareApplication"/);
    assert.match(site, /name: app\.name/);
    assert.match(site, /url: app\.marketingUrl/);
    assert.match(site, /description: app\.summary/);
    assert.match(home, /LIVE_DESKS_ITEM_LIST_JSON_LD/);
    assert.doesNotMatch(
      site.slice(site.indexOf("liveDeskSoftwareApplications")),
      /"@type": "Offer"|markup|pricing method/i,
    );
  });
});

describe("LIA family copy on /work/lia", () => {
  it("covers Pro, SC, Chambers and live DCM without implying a single-engine desk", () => {
    const site = read("src/lib/site.ts");
    const page = read("src/routes/work.$slug.tsx");
    const lia = site.slice(site.indexOf('slug: "lia"'), site.indexOf('slug: "mia"'));
    assert.match(
      site,
      /The practice is three products: LIA Pro, LIA SC, and LIA Chambers/,
    );
    assert.match(
      site,
      /LIA Pro and LIA SC are both dual-engine desks, and their answers and workings differ/,
    );
    assert.match(site, /Digital Case Manager is live on every seat/);
    assert.match(
      site,
      /LIA Pro SC is a dual-engine desk whose answers and workings differ from Pro/,
    );
    assert.match(site, /LIA SC opens with an LIA SC plan or the FIA Plan/);
    assert.match(site, /The multi-lawyer firm line/);
    assert.match(site, /There is no seat cap/);
    assert.match(site, /email intake/);
    assert.match(site, /append-only audit record/);
    assert.match(
      site,
      /FIA Plan includes LIA SC; it does not include LIA Chambers/,
    );
    assert.match(site, /https:\/\/sc\.legalintel\.ai/);
    assert.match(site, /https:\/\/chambers\.legalintel\.ai/);
    assert.match(site, /https:\/\/legalintel\.ai\/dcm/);
    assert.match(lia, /dual-engine/);
    assert.doesNotMatch(lia, /single-engine|basic desk/i);
    assert.match(page, /LIA_LINE/);
    assert.match(page, /LiaLineSection/);
    assert.match(page, /Open the Pro desk/);
    assert.doesNotMatch(page, /autoplay/i);
  });
});

describe("November 2026 LIA line and FIA Plan wording", () => {
  const site = read("src/lib/site.ts");

  it("drops Operator and Counsel seat names from live marketing copy", () => {
    const exempt = new Set(["src/routes/terms.tsx", "src/routes/privacy.tsx"]);
    for (const file of MARKETING_FILES) {
      if (exempt.has(file)) continue;
      const source = read(file);
      assert.doesNotMatch(
        source,
        /Operator, Counsel/,
        `${file} still names Operator and Counsel seats`,
      );
      assert.doesNotMatch(
        source,
        /single-desk Operator/,
        `${file} still names a single-desk Operator seat`,
      );
    }
    assert.doesNotMatch(site, /Operator, Counsel, and Chambers remain single-desk seats/);
    assert.match(read("public/llms.txt"), /It includes LIA SC; it does not include LIA Chambers/);
  });

  it("presents LIA SC and LIA Chambers as LIA lines, not extra Pro desks", () => {
    assert.match(site, /Legal Intel is offered as LIA Pro, LIA SC and LIA Chambers/);
    assert.match(site, /export const LIA_LINE_SITES/);
    assert.match(site, /url: "https:\/\/sc\.legalintel\.ai"/);
    assert.match(site, /url: "https:\/\/chambers\.legalintel\.ai"/);
    assert.match(site, /makesOffer: \[\.\.\.APP_SITES, \.\.\.LIA_LINE_SITES\]/);
    const slugs = [...site.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(slugs, [...LIVE_SLUGS]);
    assert.match(
      read("src/routes/contact.tsx"),
      /Legal work lives at legalintel\.ai — LIA Pro, LIA SC, and LIA Chambers/,
    );
    assert.match(read("src/routes/contact.tsx"), /chambers\.legalintel\.ai/);
    assert.match(read("src/routes/company.tsx"), /LIA Pro, LIA SC and LIA Chambers/);
    assert.match(read("src/routes/work.index.tsx"), /LIA Pro, LIA SC and LIA Chambers/);
    assert.match(read("public/llms.txt"), /LIA Chambers/);
  });

  it("lists Brandium and LIA Chambers in the footer product links", () => {
    assert.match(site, /href: "https:\/\/brandium\.pro"/);
    assert.match(
      site,
      /label: "Brandium: positioning, creative strategy, and acquisition under unit economics"/,
    );
    assert.match(site, /href: "https:\/\/chambers\.legalintel\.ai"/);
  });
});


describe("FIA Lite pricing and platforms", () => {
  const site = read("src/lib/site.ts");
  const litePage = read("src/routes/lite.tsx");
  const liteSection = read("src/components/lite-section.tsx");
  const footer = read("src/components/site-footer.tsx");
  const sitemap = read("public/sitemap.xml");
  const llms = read("public/llms.txt");

  const liteFiles = [
    "src/lib/site.ts",
    "src/components/lite-section.tsx",
    "src/routes/lite.tsx",
    "src/routes/work.index.tsx",
    "src/routes/index.tsx",
    "src/routes/company.tsx",
    "public/llms.txt",
  ];

  it("lists Lite in the nav, footer, sitemap and llms.txt", () => {
    assert.match(site, /href: "\/lite", label: "Lite", index: "06"/);
    assert.match(footer, /NAV\.map/); // Lite is in the Index via NAV
    assert.match(sitemap, /https:\/\/federatedintel\.ai\/lite/);
    assert.match(llms, /## FIA Lite/);
    assert.match(llms, /https:\/\/federatedintel\.ai\/lite/);
  });

  it("states the $99 USD one-time licence and Stripe payment", () => {
    assert.match(site, /name: "FIA Lite"/);
    assert.match(site, /price: "\$99"/);
    assert.match(site, /currency: "USD"/);
    assert.match(site, /period: "one-time licence, per app"/);
    assert.match(site, /Paid securely through Stripe/);
    assert.match(site, /no per-run charge from FIA/);
    assert.match(liteSection, /LitePriceCard/);
    assert.match(litePage, /LitePriceCard/);
  });

  it("links each of the seven live Lite pages", () => {
    const expected = [
      "https://legalintel.ai/lia-lite",
      "https://aquinian.com/aquinian-lite",
      "https://brandium.pro/brandium-lite",
      "https://cfosentinel.pro/lite",
      "https://cinenovelist.com/cine-novelist-lite",
      "https://execmind.app/execmind-lite",
      "https://medicalintel.org/mia-lite",
    ];
    for (const url of expected) {
      const escaped = url.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&");
      assert.match(site, new RegExp(escaped));
      assert.match(llms, new RegExp(escaped));
    }
  });

  it("claims a ChatGPT plugin for all seven apps, in the Work tab for now", () => {
    assert.match(
      site,
      /Every Lite package ships a Claude Project pack, a Claude Desktop extension \(\.mcpb\), a Grok Build pack, and a ChatGPT plugin/,
    );
    assert.match(site, /The ChatGPT plugin currently works in ChatGPT's Work tab/);
    assert.match(site, /support for the Chat tab is coming/);
    assert.match(site, /LIA Lite also includes a ChatGPT custom GPT/);
    assert.match(site, /Aquinian Lite also includes a Claude skills zip/);
    assert.match(site, /More platforms coming: Gemini and Meta AI are in progress/);
    assert.match(site, /label: "ChatGPT \(Work tab\)"/);
    const chatgptFlags = [...site.matchAll(/chatgpt: (true|false)/g)].map((m) => m[1]);
    assert.deepEqual(chatgptFlags, ["true", "true", "true", "true", "true", "true", "true"]);
    const skillsFlags = [...site.matchAll(/"claude-skills": (true|false)/g)].map((m) => m[1]);
    assert.deepEqual(skillsFlags, ["false", "true", "false", "false", "false", "false", "false"]);
    assert.match(litePage, /id="platforms"/);
    assert.match(llms, /ChatGPT plugin currently works in ChatGPT's Work tab/);
    assert.match(llms, /More platforms coming: Gemini and Meta AI are in progress/);
  });

  it("does not mention coupons, cost-plus, dual-engine Lite, endorsements or CarCounsel", () => {
    for (const file of liteFiles) {
      const source = read(file);
      assert.doesNotMatch(source, /coupon|discount code|promo code|GRATIS|INTRO-/i, file);
      assert.doesNotMatch(source, /cost-plus|test cost/i, file);
      assert.doesNotMatch(source, /CarCounsel/i, file);
      assert.doesNotMatch(source, /autoplay/i, file);
      assert.doesNotMatch(source, /cookie banner/i, file);
      assert.doesNotMatch(source, /OpenAI support/i, file);
      assert.doesNotMatch(source, /ChatGPT is not yet shipped/i, file);
      assert.doesNotMatch(
        source,
        /Aquinian Lite[^.]*dual-engine|dual-engine[^.]*Aquinian Lite/i,
        file,
      );
    }
    assert.match(site, /Aquinian Lite is not Aquinian Studio and does not run two engines/);
  });

  it("explains purchase, email delivery and install, and Lite versus Pro", () => {
    assert.match(site, /Buy the licence/);
    assert.match(site, /licence key and signed/);
    assert.match(site, /Install on your platform/);
    assert.match(site, /Lite is not a Pro seat/);
    assert.match(litePage, /id="how"/);
    assert.match(litePage, /id="apps"/);
  });
});
