import { copyFile, cp, rm } from "node:fs/promises";
import { join } from "node:path";

import type { Config } from "@react-router/dev/config";
import { loadEnv } from "vite";

import { getIndexablePaths, parseSiteUrl } from "./app/content/seo";
import { parseBasePath } from "./scripts/base-path";
import { secureHtmlFiles, writeSearchFiles } from "./scripts/build-output";

const prerenderedRoutes = [
  "/",
  "/historia",
  "/cardapio",
  "/galeria",
  "/reservas",
  "/contato",
  "/politicas",
  "/__not-found",
] as const;

const basePath = parseBasePath(process.env.BASE_PATH);

export default {
  basename: basePath,
  ssr: false,
  prerender: [...prerenderedRoutes],
  async buildEnd() {
    const clientDirectory = join("build", "client");
    const pagesDirectory = join(clientDirectory, basePath);

    if (basePath !== "/") {
      const [topDirectory = ""] = basePath.split("/").filter(Boolean);
      await cp(pagesDirectory, clientDirectory, { recursive: true });
      await rm(join(clientDirectory, topDirectory), { recursive: true });
    }

    const temporary404 = join(clientDirectory, "__not-found", "index.html");
    const physical404 = join(clientDirectory, "404.html");

    await copyFile(temporary404, physical404);
    await Promise.all([
      rm(join(clientDirectory, "__not-found"), { recursive: true, force: true }),
      rm(join(clientDirectory, "__not-found.data"), { force: true }),
      rm(join(clientDirectory, "__spa-fallback.html"), { force: true }),
    ]);

    const htmlFiles = prerenderedRoutes
      .filter((route) => route !== "/__not-found")
      .map((route) => join(route, "index.html"));
    const { VITE_SITE_URL } = loadEnv("production", process.cwd());

    await secureHtmlFiles(clientDirectory, [...htmlFiles, "404.html"]);
    await writeSearchFiles(clientDirectory, parseSiteUrl(VITE_SITE_URL), getIndexablePaths());
  },
} satisfies Config;
