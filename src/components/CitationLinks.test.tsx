import React from "react";
import { render, screen } from "@testing-library/react";
import CitationLinks from "./CitationLinks";

describe("CitationLinks", () => {
  test("renders compact numbered links with descriptive accessible names", () => {
    render(
      <CitationLinks
        label="Source"
        visibleLabel="Sources"
        lang="hi"
        sources={[
          { url: "https://example.com/one", label: "First reference" },
          { url: "https://example.com/two", label: "Second reference" },
        ]}
      />,
    );

    expect(screen.getByText("Sources")).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Sources" })).toHaveAttribute("lang", "hi");

    const links = screen.getAllByRole("link");
    expect(links.map((link) => link.textContent)).toEqual(["[1]", "[2]"]);
    expect(links[0]).toHaveAttribute("href", "https://example.com/one");
    expect(links[0]).toHaveAttribute("target", "_blank");
    expect(links[0]).toHaveAttribute("rel", "noopener noreferrer");
    expect(links[0]).toHaveAttribute("title", "First reference");
    expect(links[0]).toHaveAttribute("lang", "hi");
    expect(links[0].getAttribute("aria-label")).toBe("Source 1: First reference");
    expect(links[1].getAttribute("aria-label")).toBe("Source 2: Second reference");
  });
});
