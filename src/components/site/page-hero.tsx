import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Translate } from "@/i18n";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlightWord?: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  primaryAction?: {
    label: string;
    href: string;
    external?: boolean;
  };
  secondaryAction?: {
    label: string;
    href: string;
  };
  transparentBg?: boolean;
}

export function PageHero({
  eyebrow,
  title,
  highlightWord,
  description,
  breadcrumbs,
  primaryAction,
  secondaryAction,
  transparentBg = false,
}: PageHeroProps) {
  // If highlightWord is provided and exists in title, split and highlight
  let renderedTitle: React.ReactNode = title;
  if (highlightWord && title.includes(highlightWord)) {
    const parts = title.split(highlightWord);
    renderedTitle = (
      <>
        {parts[0]}
        <span className="text-accent">{highlightWord}</span>
        {parts[1]}
      </>
    );
  }

  return (
    <Translate>
      <section
        className={`relative isolate overflow-hidden border-b border-border pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 ${
          transparentBg ? "bg-[#090d16]/45" : "bg-[#090d16]/80"
        }`}
      >
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              {breadcrumbs.map((item, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={item.label} className="flex items-center gap-2">
                    {index > 0 && <span className="text-white/20">/</span>}
                    {item.href && !isLast ? (
                      item.href.startsWith("/") && !item.href.includes("#") ? (
                        <Link to={item.href} className="transition-colors hover:text-foreground">
                          {item.label}
                        </Link>
                      ) : (
                        <a href={item.href} className="transition-colors hover:text-foreground">
                          {item.label}
                        </a>
                      )
                    ) : (
                      <span
                        className="font-medium text-foreground"
                        aria-current={isLast ? "page" : undefined}
                      >
                        {item.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          {/* Eyebrow Badge */}
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#38bdf8]">
              {eyebrow}
            </span>
          </div>

          {/* Headline */}
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.08] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-6xl">
            {renderedTitle}
          </h1>

          {/* Subheading / Description */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg sm:leading-8">
            {description}
          </p>

          {/* Action CTAs */}
          {(primaryAction || secondaryAction) && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              {primaryAction && (
                <a
                  href={primaryAction.href}
                  target={primaryAction.external ? "_blank" : undefined}
                  rel={primaryAction.external ? "noopener noreferrer" : undefined}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-accent px-6 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
                >
                  {primaryAction.label}
                  {primaryAction.external ? (
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  ) : null}
                </a>
              )}
              {secondaryAction && (
                <a
                  href={secondaryAction.href}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-border px-6 text-sm text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                >
                  {secondaryAction.label}
                  <ArrowDown aria-hidden="true" className="h-4 w-4" />
                </a>
              )}
            </div>
          )}
        </div>
      </section>
    </Translate>
  );
}
