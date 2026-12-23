import { Link } from "react-router";

import { author, footerItems, siteContent } from "../../content/site";

export function SiteFooter() {
  return (
    <footer className="bg-olive-900 text-cream-100">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <p className="font-display text-3xl font-semibold">{siteContent.name}</p>
          <p className="mt-2 text-sm text-cream-100/80">{siteContent.slogan}</p>
        </div>
        <nav aria-label="Navegação do rodapé">
          <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {footerItems.map((item) => (
              <li key={item.href}>
                <Link className="footer-link" to={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm text-cream-100/80">
          <p>© 2026 {siteContent.name}</p>
          <p className="mt-2">{siteContent.disclosure}</p>
          <p className="mt-2">
            Feito por {author.name} ·{" "}
            <a
              className="footer-link underline underline-offset-4"
              href={author.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <span className="sr-only">de {author.name} (abre em nova aba)</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
