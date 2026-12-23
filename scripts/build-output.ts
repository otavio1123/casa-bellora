import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const inlineScriptPattern = /<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g;
const charsetPattern = /<meta charset="utf-8"\s*\/?>/i;

export function createContentSecurityPolicy(html: string): string {
  const hashes = [...html.matchAll(inlineScriptPattern)].map(
    ([, script = ""]) => `'sha256-${createHash("sha256").update(script).digest("base64")}'`,
  );

  return [
    "default-src 'self'",
    `script-src ${["'self'", ...new Set(hashes)].join(" ")}`,
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");
}

export function addContentSecurityPolicy(html: string): string {
  if (!charsetPattern.test(html)) {
    throw new Error("O HTML gerado não tem a tag charset esperada");
  }

  const policy = createContentSecurityPolicy(html);
  return html.replace(
    charsetPattern,
    (charset) => `${charset}<meta http-equiv="Content-Security-Policy" content="${policy}"/>`,
  );
}

export function createRobots(siteUrl: string | null): string {
  return siteUrl
    ? `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
    : "User-agent: *\nDisallow: /\n";
}

export function createSitemap(siteUrl: string, paths: readonly string[]): string {
  const urls = paths.map((path) => `  <url><loc>${new URL(path, siteUrl).href}</loc></url>`);
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}

export async function secureHtmlFiles(directory: string, files: readonly string[]) {
  await Promise.all(
    files.map(async (file) => {
      const path = join(directory, file);
      await writeFile(path, addContentSecurityPolicy(await readFile(path, "utf8")));
    }),
  );
}

export async function writeSearchFiles(
  directory: string,
  siteUrl: string | null,
  paths: readonly string[],
) {
  await writeFile(join(directory, "robots.txt"), createRobots(siteUrl));
  if (siteUrl) {
    await writeFile(join(directory, "sitemap.xml"), createSitemap(siteUrl, paths));
  }
}
