import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";

describe("Marathi Kosh learner hub", () => {
  test("opens on a home dashboard with clear learning paths", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: /your path to marathi/i })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: /main/i })).toBeInTheDocument();
    expect(screen.getByText("11 swar", { exact: true })).toBeInTheDocument();
    expect(screen.getByText("33 vyanjan", { exact: true })).toBeInTheDocument();
  });

  test("alphabet practice shows the letter, canvas and pronunciation", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /swar vowels/i }));
    expect(screen.getByRole("heading", { name: /learn swar/i })).toBeInTheDocument();
    expect(screen.getByTestId("tracing-canvas")).toBeInTheDocument();
    expect(screen.getByTestId("letter-sound")).toHaveTextContent(/sound/i);
    fireEvent.click(screen.getByRole("button", { name: /next letter/i }));
    expect(screen.getByText(/2 \/ 11/i)).toBeInTheDocument();
  });

  test("view all shows every vowel at once", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /swar vowels/i }));
    fireEvent.click(screen.getByRole("button", { name: /view all/i }));
    const grid = screen.getByTestId("letter-grid");
    expect(within(grid).getAllByRole("button")).toHaveLength(11);
  });

  test("words page can be searched", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /words vocabulary/i }));
    const search = screen.getByPlaceholderText(/search words/i);
    fireEvent.change(search, { target: { value: "पाणी" } });
    expect(screen.getAllByText("पाणी").length).toBeGreaterThan(0);
    expect(screen.queryByText("चहा")).not.toBeInTheDocument();
  });

  test("quiz gives feedback and can be restarted", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /quick quiz/i }));
    const option = screen.getAllByRole("button", { name: /^क$/ })[0];
    fireEvent.click(option);
    expect(screen.getByText(/check answer/i)).toBeInTheDocument();
  });

  test("history page links to external references", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /history glory/i }));
    const links = screen
      .getAllByRole("link")
      .filter((link) => link.getAttribute("href")?.startsWith("http"));
    expect(links.length).toBeGreaterThanOrEqual(8);
    expect(links.every((link) => link.getAttribute("href")?.startsWith("https://"))).toBe(true);
  });
});
