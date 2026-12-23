import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { type PhotoId, photos } from "../content/photos";
import { Photo } from "./photo";

describe("Photo", () => {
  it("expõe dimensões, variantes responsivas e prioridade", () => {
    render(<Photo id="F-01" className="test-photo" sizes="100vw" priority />);

    const image = screen.getByRole("img", { name: photos["F-01"].alt });
    expect(image).toHaveAttribute("width", "1122");
    expect(image).toHaveAttribute("height", "1402");
    expect(image).toHaveAttribute("sizes", "100vw");
    expect(image).toHaveAttribute("loading", "eager");
    expect(image).toHaveAttribute("fetchpriority", "high");
    expect(image.getAttribute("srcset")).toContain("480w");
    expect(image.getAttribute("srcset")).toContain("1122w");
  });

  it("resolve variantes sem colisão para todos os IDs", () => {
    const ids = Object.keys(photos) as PhotoId[];
    const { container } = render(
      <>
        {ids.map((id) => (
          <Photo key={id} id={id} className="test-photo" sizes="100vw" />
        ))}
      </>,
    );

    const images = [...container.querySelectorAll("img")];
    expect(images).toHaveLength(ids.length);
    expect(images.every((image) => image.getAttribute("srcset")?.includes("480w"))).toBe(true);
  });
});
