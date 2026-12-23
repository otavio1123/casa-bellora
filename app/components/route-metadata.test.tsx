import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { pageMetadata, parseSiteUrl } from "../content/seo";
import { RouteMetadata } from "./route-metadata";

const siteUrl = "https://exemplo.test";

function getContent(selector: string) {
  return document.head.querySelector(selector)?.getAttribute("content");
}

describe("metadados", () => {
  it("mantém títulos e descrições únicos", () => {
    const pages = Object.values(pageMetadata);

    expect(new Set(pages.map(({ title }) => title)).size).toBe(pages.length);
    expect(new Set(pages.map(({ description }) => description)).size).toBe(pages.length);
  });

  it("não permite indexação sem endereço de produção", () => {
    render(<RouteMetadata page="home" siteUrl={null} />);

    expect(getContent('meta[name="robots"]')).toBe("noindex, nofollow");
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
  });

  it("usa endereços absolutos em produção", () => {
    render(<RouteMetadata page="menu" siteUrl={siteUrl} />);

    expect(getContent('meta[name="robots"]')).toBe("index, follow");
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `${siteUrl}/cardapio`,
    );
    expect(getContent('meta[property="og:image"]')).toBe(`${siteUrl}/social.jpg`);
  });

  it("mantém a reserva e a página 404 fora dos buscadores", () => {
    const { unmount } = render(<RouteMetadata page="reservation" siteUrl={siteUrl} />);
    expect(getContent('meta[name="robots"]')).toBe("noindex, follow");
    unmount();

    render(<RouteMetadata page="notFound" siteUrl={siteUrl} />);
    expect(getContent('meta[name="robots"]')).toBe("noindex, nofollow");
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
  });

  it("identifica o site e o autor sem simular um restaurante real", () => {
    const { container } = render(<RouteMetadata page="home" siteUrl={null} />);
    const script = container.querySelector('script[type="application/ld+json"]');
    const data: unknown = JSON.parse(script?.textContent ?? "");

    expect(data).toMatchObject({
      "@type": "WebSite",
      description: expect.stringContaining("restaurante fictício") as string,
      author: { "@type": "Person" },
    });
    expect(data).not.toHaveProperty("url");
    expect(data).not.toHaveProperty("address");
  });

  it("aceita somente endereços https", () => {
    expect(parseSiteUrl("")).toBeNull();
    expect(parseSiteUrl("https://exemplo.test/")).toBe(siteUrl);
    expect(() => parseSiteUrl("http://exemplo.test")).toThrow();
  });
});
