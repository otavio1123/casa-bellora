import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";

import { SiteLayout } from "./components/layout/site-layout";
import displayFont from "./assets/fonts/cormorant-garamond-latin.woff2?url";
import interfaceFont from "./assets/fonts/inter-latin.woff2?url";
import { siteContent } from "./content/site";
import stylesheet from "./styles/app.css?url";

const preloadFont = (href: string) => ({
  rel: "preload",
  href,
  as: "font" as const,
  type: "font/woff2",
  crossOrigin: "anonymous" as const,
});

export const links = () => [
  preloadFont(displayFont),
  preloadFont(interfaceFont),
  { rel: "stylesheet", href: stylesheet },
  { rel: "icon", href: `${import.meta.env.BASE_URL}favicon.svg`, type: "image/svg+xml" },
  { rel: "apple-touch-icon", href: `${import.meta.env.BASE_URL}apple-touch-icon.png` },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content={siteContent.themeColor} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <SiteLayout>
      <Outlet />
    </SiteLayout>
  );
}
