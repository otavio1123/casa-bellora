import { createHash } from "node:crypto";

import { describe, expect, it } from "vitest";

import { getIndexablePaths } from "../app/content/seo";
import { addContentSecurityPolicy, createRobots, createSitemap } from "./build-output";

const siteUrl = "https://exemplo.test";

describe("arquivos gerados no build", () => {
  it("autoriza somente os scripts inline presentes na página", () => {
    const script = "window.answer = 42;";
    const hash = createHash("sha256").update(script).digest("base64");
    const html = `<head><meta charSet="utf-8"/></head><script>${script}</script><script type="module" src="/a.js"></script>`;
    const result = addContentSecurityPolicy(html);

    expect(result).toContain(`script-src 'self' 'sha256-${hash}';`);
    expect(result.match(/sha256-/g)).toHaveLength(1);
    expect(result).not.toContain("unsafe-inline");
  });

  it("interrompe o build quando não consegue inserir a política", () => {
    expect(() => addContentSecurityPolicy("<html></html>")).toThrow();
  });

  it("bloqueia buscadores sem um endereço de produção", () => {
    expect(createRobots(null)).toContain("Disallow: /");
    expect(createRobots(siteUrl)).toContain(`Sitemap: ${siteUrl}/sitemap.xml`);
  });

  it("lista no sitemap somente as páginas indexáveis", () => {
    const sitemap = createSitemap(siteUrl, getIndexablePaths());

    expect(sitemap.match(/<loc>/g)).toHaveLength(4);
    expect(sitemap).toContain(`<loc>${siteUrl}/cardapio</loc>`);
    expect(sitemap).not.toContain("/reservas");
  });
});
