import { useLocation } from "@tanstack/react-router";
import { Translate } from "@/i18n";

export function SiteFooter() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  const getHref = (hash: string) => (isHome ? hash : `/${hash}`);

  return (
    <Translate>
      <footer className="border-t border-white/10 bg-[#090d16]">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12">
          <div>
            <a
              href={isHome ? "#home" : "/"}
              className="text-sm font-semibold tracking-[0.16em] text-white transition-opacity hover:opacity-90"
            >
              KAVOLITH <span className="text-[#7dd3fc]">GROUP</span>
            </a>
            <p className="mt-2 text-sm text-white/50">We engineer intelligence into business.</p>
          </div>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-3 text-xs text-white/60"
          >
            <a className="hover:text-[#e0f2fe] transition-colors" href="/about">
              About
            </a>
            <a className="hover:text-[#e0f2fe] transition-colors" href="/services">
              Services
            </a>
            <a className="hover:text-[#e0f2fe] transition-colors" href="/kavolith">
              Kavolith
            </a>
            <a className="hover:text-[#e0f2fe] transition-colors" href="/kavolith-automation">
              Automation
            </a>
            <a className="hover:text-[#e0f2fe] transition-colors" href="/kavolith-intelligence">
              Intelligence
            </a>
            <a className="hover:text-[#e0f2fe] transition-colors" href="/cognileads-os">
              CogniLeads OS
            </a>
            <a className="hover:text-[#e0f2fe] transition-colors" href="/tools">
              Tools
            </a>
            <a className="hover:text-[#e0f2fe] transition-colors" href="/tools/website-audit">
              Website Audit
            </a>
            <a className="hover:text-[#e0f2fe] transition-colors" href="/contact">
              Contact
            </a>
          </nav>
          <p className="text-xs text-white/40">© {new Date().getFullYear()} Kavolith Group</p>
        </div>
      </footer>
    </Translate>
  );
}
