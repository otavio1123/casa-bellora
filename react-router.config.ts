import { copyFile, mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";

import type { Config } from "@react-router/dev/config";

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
  },
} satisfies Config;
