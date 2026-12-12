import { useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { LanguageSwitcher, Translate } from "@/i18n";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "#divisions", label: "Divisions" },
  { href: "/tools", label: "Tools" },
  { href: "#pathways", label: "Solutions" },
  { href: "/contact", label: "Contact" },
] as const;

export const CONSULTATION_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2WpZS3N0ceXAlLkph41Yz38GWFnOyicZfYc2ZtgN2NbpZLV-C8U5ARABDluIO_-XcACST-ypqg";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  const getHref = (href: string) => {
    if (href.startsWith("/")) return href;
    return isHome ? href : `/${href}`;
  };

  return (
    <Translate>
      <header className="sticky top-0 z-50 border-b border-border bg-ink/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4 sm:px-8 lg:px-12">
          <a
            href={isHome ? "#home" : "/"}
            className="font-display shrink-0 text-base font-semibold tracking-tight text-foreground transition-opacity hover:opacity-90"
          >
            Kavolith<span className="hidden text-accent sm:inline"> Group</span>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = link.href.startsWith("/") && location.pathname === link.href;
              return (
                <a
                  key={link.href}
                  href={getHref(link.href)}
                  className={`rounded-md px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? "font-semibold text-accent"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <a
              href={CONSULTATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 lg:inline-flex"
            >
              Book a consultation
            </a>
            <button
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground lg:hidden"
            >
              Menu
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-border bg-surface px-6 py-3 lg:hidden"
          >
            {NAV_LINKS.map((link) => {
              const isActive = link.href.startsWith("/") && location.pathname === link.href;
              return (
                <a
                  key={link.href}
                  href={getHref(link.href)}
                  onClick={() => setOpen(false)}
                  className={`block rounded-md px-2 py-2 text-sm transition-colors ${
                    isActive
                      ? "font-semibold text-accent"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href={CONSULTATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-md bg-accent px-3 py-2 text-sm font-medium text-accent-foreground lg:hidden"
            >
              Book a consultation
            </a>
          </nav>
        )}
      </header>
    </Translate>
  );
}
