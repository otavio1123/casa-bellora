import { type ReactNode, useEffect, useRef } from "react";
import { useLocation } from "react-router";

import { siteContent } from "../../content/site";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function SiteLayout({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const previousPathname = useRef(pathname);

  // Na navegação cliente, leva o foco ao conteúdo novo; filtros na query não movem o foco.
  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-cream-100 text-graphite-900">
      <a className="skip-link" href="#conteudo-principal">
        Pular para o conteúdo
      </a>
      <aside
        aria-label="Aviso do projeto"
        className="bg-olive-900 px-4 py-2 text-center text-sm text-cream-100"
      >
        <p>{siteContent.disclosure}</p>
      </aside>
      <SiteHeader />
      <main ref={mainRef} id="conteudo-principal" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
