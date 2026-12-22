import type { ReactNode } from "react";

import { siteContent } from "../../content/site";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-cream-100 text-graphite-900">
      <a className="skip-link" href="#conteudo-principal">
        Pular para o conteúdo
      </a>
      <p className="bg-olive-900 px-4 py-2 text-center text-sm text-cream-100">
        {siteContent.disclosure}
      </p>
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}
