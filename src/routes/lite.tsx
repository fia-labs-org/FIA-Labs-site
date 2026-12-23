import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { LitePriceCard } from "@/components/lite-section";
import { PageFrame } from "@/components/page-frame";
import {
  LITE,
  LITE_APPS,
  LITE_FAQ_JSON_LD,
  LITE_FAQS,
  LITE_PLATFORM_NOTE,
  LITE_PLATFORMS,
  LITE_PLATFORMS_COMING,
  LITE_STEPS,
  PAGE_COPY,
  pageHead,
} from "@/lib/site";

export const Route = createFileRoute("/lite")({
  component: LitePage,
  head: () => pageHead(PAGE_COPY.lite.title, PAGE_COPY.lite.description, PAGE_COPY.lite.path),
});

function LitePage() {
  return (
    <PageFrame index="06 · Lite" title="Lite." dek={LITE.headline}>
      <JsonLd data={LITE_FAQ_JSON_LD} />

      <section className="border-b border-border" aria-labelledby="lite-what-title">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.15fr_0.85fr] md:items-start md:px-8 md:py-16">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-subtle uppercase">
              What it is
            </p>
            <h2 id="lite-what-title" className="mt-3 font-display text-3xl md:text-4xl">
              {LITE.name}
            </h2>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-muted md:text-base">
              {LITE.blurb}
            </p>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-muted">
              {LITE.versusPro}
            </p>
          </div>
          <LitePriceCard cta="apps" />
        </div>
      </section>

      <section
        id="how"
        className="scroll-mt-24 border-b border-border"
        aria-labelledby="lite-how-title"
      >
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
          <p className="font-mono text-[11px] tracking-[0.22em] text-subtle uppercase">
            How it works
          </p>
          <h2 id="lite-how-title" className="mt-3 font-display text-3xl md:text-4xl">
            Buy, collect the email, then install.
          </h2>
          <ol className="mt-10 grid gap-px bg-border sm:grid-cols-3">
            {LITE_STEPS.map((step) => (
              <li key={step.index} className="bg-bg p-6 md:p-8">
                <p className="font-mono text-[11px] text-subtle">{step.index}</p>
                <h3 className="mt-3 font-display text-xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="platforms"
        className="scroll-mt-24 border-b border-border"
        aria-labelledby="lite-platforms-title"
      >
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
          <p className="font-mono text-[11px] tracking-[0.22em] text-subtle uppercase">Platforms</p>
          <h2
            id="lite-platforms-title"
            className="mt-3 max-w-3xl font-display text-3xl md:text-4xl"
          >
            Only the packages that actually ship.
          </h2>
          <p className="mt-4 max-w-3xl text-[0.95rem] leading-relaxed text-muted">
            {LITE_PLATFORM_NOTE}
          </p>
          <p className="mt-3 max-w-3xl text-[0.95rem] leading-relaxed text-muted">
            {LITE_PLATFORMS_COMING}
          </p>
          <div className="mt-10 overflow-x-auto border border-border">
            <table className="min-w-[40rem] w-full border-collapse text-left">
              <caption className="sr-only">
                Lite platform support by app. Claude Project, Claude Desktop, Grok Build, and a
                ChatGPT plugin ship for every app. The ChatGPT plugin currently works in ChatGPT's
                Work tab; support for the Chat tab is coming. Claude skills ship for Aquinian Lite.
                LIA Lite also includes a ChatGPT custom GPT.
              </caption>
              <thead>
                <tr className="border-b border-border bg-surface">
                  <th
                    scope="col"
                    className="px-4 py-3 font-mono text-[10px] tracking-[0.16em] text-subtle uppercase md:px-5"
                  >
                    App
                  </th>
                  {LITE_PLATFORMS.map((platform) => (
                    <th
                      key={platform.id}
                      scope="col"
                      className="px-3 py-3 font-mono text-[10px] tracking-[0.12em] text-subtle uppercase md:px-4"
                    >
                      {platform.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {LITE_APPS.map((app) => (
                  <tr key={app.id} className="border-b border-border last:border-b-0">
                    <th
                      scope="row"
                      className="px-4 py-3.5 font-display text-base font-normal md:px-5"
                    >
                      {app.shortName}
                    </th>
                    {LITE_PLATFORMS.map((platform) => {
                      const supported = app.platforms[platform.id];
                      return (
                        <td key={platform.id} className="px-3 py-3.5 md:px-4">
                          {supported ? (
                            <span className="font-mono text-[11px] tracking-[0.14em] text-fg uppercase">
                              Yes
                            </span>
                          ) : (
                            <span className="font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">
                              —
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section
        id="apps"
        className="scroll-mt-24 border-b border-border"
        aria-labelledby="lite-apps-title"
      >
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
          <p className="font-mono text-[11px] tracking-[0.22em] text-subtle uppercase">
            The seven apps
          </p>
          <h2 id="lite-apps-title" className="mt-3 font-display text-3xl md:text-4xl">
            Buy the licence on the app's own Lite page.
          </h2>
          <ul className="mt-10 divide-y divide-border border-y border-border">
            {LITE_APPS.map((app, i) => (
              <li
                key={app.id}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 gap-y-2 py-7 md:grid-cols-[4rem_14rem_1fr_11rem] md:items-baseline md:gap-6"
              >
                <span className="font-mono text-xs text-subtle">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-display text-2xl">{app.shortName}</span>
                  <span className="mt-1 block font-mono text-[10px] tracking-[0.14em] text-subtle uppercase">
                    {app.name}
                  </span>
                </span>
                <p className="col-start-2 mt-1 text-sm leading-relaxed text-muted md:col-start-auto md:mt-0">
                  {app.summary}
                </p>
                <a
                  href={app.url}
                  target="_blank"
                  rel="noreferrer"
                  className="col-start-2 inline-flex items-center gap-1.5 text-sm text-fg md:col-start-auto md:justify-self-end"
                >
                  Open {app.shortName} Lite
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-border" aria-labelledby="lite-versus-title">
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
          <p className="font-mono text-[11px] tracking-[0.22em] text-subtle uppercase">
            Lite and Pro
          </p>
          <h2 id="lite-versus-title" className="mt-3 max-w-3xl font-display text-3xl md:text-4xl">
            Lite is not a Pro seat.
          </h2>
          <p className="mt-4 max-w-3xl text-[0.95rem] leading-relaxed text-muted">
            {LITE.versusPro}
          </p>
          <Link
            to="/work"
            hash="fia-plan"
            className="mt-6 inline-flex h-11 items-center text-sm text-fg"
          >
            The house seat on Work
          </Link>
        </div>
      </section>

      <section className="border-b border-border" aria-labelledby="lite-questions-title">
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
          <p className="font-mono text-[11px] tracking-[0.22em] text-subtle uppercase">Questions</p>
          <h2 id="lite-questions-title" className="sr-only">
            Frequently asked questions
          </h2>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {LITE_FAQS.map((item) => (
              <details key={item.q} id={item.id} className="group scroll-mt-24 py-5">
                <summary className="cursor-pointer list-none font-display text-xl marker:content-none">
                  <span className="flex items-start justify-between gap-4">
                    {item.q}
                    <span className="mt-1 font-mono text-xs text-subtle group-open:hidden">+</span>
                    <span className="mt-1 hidden font-mono text-xs text-subtle group-open:inline">
                      −
                    </span>
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </PageFrame>
  );
}
