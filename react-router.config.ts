import { copyFile, mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";

import type { Config } from "@react-router/dev/config";
import { loadEnv } from "vite";

import { getIndexablePaths, parseSiteUrl } from "./app/content/seo";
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

export default {
  ssr: false,
  prerender: [...prerenderedRoutes],
  async buildEnd() {
    const clientDirectory = join("build", "client");
    const temporary404 = join(clientDirectory, "__not-found", "index.html");
    const physical404 = join(clientDirectory, "404.html");

    await mkdir(dirname(physical404), { recursive: true });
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
