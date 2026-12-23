import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LITE, LITE_APPS, LITE_PLATFORM_NOTE, LITE_PLATFORMS_COMING } from "@/lib/site";

type LiteSectionProps = {
  variant?: "full" | "teaser";
};

export function LiteSection({ variant = "full" }: LiteSectionProps) {
  if (variant === "teaser") {
    return (
      <section className="border-b border-border" aria-labelledby="lite-teaser-title">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.15fr_0.85fr] md:px-8 md:py-16">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-subtle uppercase">
              {LITE.kicker}
            </p>
            <h2 id="lite-teaser-title" className="mt-3 font-display text-3xl md:text-4xl">
              {LITE.name}
            </h2>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-muted md:text-base">
              {LITE.blurb}
            </p>
            <Link to="/lite" className="mt-6 inline-flex h-11 items-center gap-2 text-sm text-fg">
              What Lite is
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <LitePriceCard />
        </div>
      </section>
    );
  }

  return (
    <section id="lite" className="scroll-mt-24 border-b border-border" aria-labelledby="lite-title">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:items-start">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-subtle uppercase">
              {LITE.kicker}
            </p>
            <h2 id="lite-title" className="mt-3 font-display text-3xl md:text-4xl">
              {LITE.name}
            </h2>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-muted md:text-base">
              {LITE.blurb}
            </p>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-muted">
              {LITE.versusPro}
            </p>
          </div>
          <LitePriceCard />
        </div>

        <ul className="mt-12 grid gap-4 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {LITE_APPS.map((app) => (
            <li key={app.id} className="border border-border bg-surface p-5 md:p-6">
              <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
                {app.shortName}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{app.summary}</p>
              <a
                href={app.url}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm text-fg"
              >
                Open {app.shortName} Lite
                <ArrowUpRight className="size-3.5" />
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted">{LITE_PLATFORM_NOTE}</p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{LITE_PLATFORMS_COMING}</p>
        <Link
          to="/lite"
          hash="platforms"
          className="mt-4 inline-flex items-center gap-2 text-sm text-fg"
        >
          Platforms and how it works
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}

export function LitePriceCard({ cta = "page" }: { cta?: "page" | "apps" }) {
  return (
    <aside
      className="border border-border bg-surface p-6 md:p-8"
      aria-label={`${LITE.name}, ${LITE.price} ${LITE.currency} ${LITE.period}. ${LITE.footerFact}`}
    >
      <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">{LITE.name}</p>
      <p className="mt-4 flex items-baseline gap-2">
        <span className="font-display text-5xl leading-none tracking-tight">{LITE.price}</span>
        <span className="font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">
          {LITE.currency}
        </span>
      </p>
      <p className="mt-2 font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">
        {LITE.period}
      </p>
      <p className="mt-6 text-sm leading-relaxed text-muted">{LITE.footerFact}</p>
      {cta === "apps" ? (
        <a
          href="#apps"
          className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-md bg-fg px-4 font-mono text-[11px] tracking-[0.16em] text-bg uppercase"
        >
          {LITE.cta}
        </a>
      ) : (
        <Link
          to="/lite"
          hash="apps"
          className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-md bg-fg px-4 font-mono text-[11px] tracking-[0.16em] text-bg uppercase"
        >
          {LITE.cta}
        </Link>
      )}
    </aside>
  );
}
