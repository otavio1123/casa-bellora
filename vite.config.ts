import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

import { parseBasePath } from "./scripts/base-path.ts";

export default defineConfig({
  base: parseBasePath(process.env.BASE_PATH),
  plugins: [tailwindcss(), reactRouter()],
});
