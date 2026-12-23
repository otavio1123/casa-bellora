import { describe, expect, it } from "vitest";

import { parseBasePath } from "./base-path";

describe("caminho base do site", () => {
  it("usa a raiz quando nada é configurado", () => {
    expect(parseBasePath(undefined)).toBe("/");
    expect(parseBasePath("/")).toBe("/");
  });

  it("aceita o nome do repositório com ou sem barras", () => {
    expect(parseBasePath("casa-bellora")).toBe("/casa-bellora/");
    expect(parseBasePath("/casa-bellora/")).toBe("/casa-bellora/");
  });
});
