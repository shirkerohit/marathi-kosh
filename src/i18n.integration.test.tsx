import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

describe("helper language integration", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  const chooseHindi = () => {
    fireEvent.click(screen.getByTestId("helper-language-hi"));
  };

  test("Hindi mode translates alphabet helper labels but keeps Marathi glyphs", () => {
    render(<App />);
    chooseHindi();

    expect(screen.getByRole("group", { name: "सहायक भाषा" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /swar vowels/i }));
    expect(screen.getByText("उच्चारण संकेत:")).toBeInTheDocument();
    expect(screen.getByText("संदर्भ में:")).toBeInTheDocument();
    expect(screen.queryByText("Pronunciation tip:")).not.toBeInTheDocument();
  });

  test("Hindi mode translates word meanings while keeping Marathi examples", () => {
    render(<App />);
    chooseHindi();

    fireEvent.click(screen.getByRole("button", { name: /words vocabulary/i }));

    expect(screen.getAllByText("चाय").length).toBeGreaterThan(0);
    expect(screen.getByText("मला चहा हवा.")).toBeInTheDocument();
    expect(screen.getByText("चहा")).toBeInTheDocument();
  });

  test("Hindi mode translates conversation helpers but keeps dialogue lines", () => {
    render(<App />);
    chooseHindi();

    fireEvent.click(screen.getByRole("button", { name: /every day conversations/i }));

    expect(screen.getByText("बोली जा सकने वाली बातें")).toBeInTheDocument();
    expect(screen.getAllByText(/आगे:/).length).toBeGreaterThan(0);
    expect(screen.getByText("अनुवाद छुपाएँ")).toBeInTheDocument();
    expect(screen.getAllByText("नमस्कार! कसं चालूय?").length).toBeGreaterThan(0);
  });

  test("Hindi mode translates phrase gotcha helpers but keeps Marathi examples", () => {
    render(<App />);
    chooseHindi();

    fireEvent.click(screen.getByRole("button", { name: /phrases daily use/i }));

    expect(screen.getByText("तू ठीक आहेस का? / तुम्ही ठीक आहात का? / आपण ठीक आहात का?")).toBeInTheDocument();
    expect(screen.getByText(/सुरक्षित विनम्र विकल्प/)).toBeInTheDocument();
    expect(screen.queryByText(/safe polite default/i)).not.toBeInTheDocument();
  });

  test("Hindi mode translates quiz prompts and options", () => {
    const randomSpy = jest.spyOn(Math, "random").mockReturnValue(0);
    render(<App />);
    chooseHindi();

    fireEvent.click(screen.getByRole("button", { name: /quick quiz/i }));

    expect(screen.getByText("‘पाणी’ का क्या अर्थ है?")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "पानी" })).toBeInTheDocument();
    randomSpy.mockRestore();
  });
});
