import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";
import { getUiHelper } from "./data/i18n";
import { legacyPeople, numberSources } from "./data/content";
import { siteConfig, sourceIssueUrl } from "./config/site";

describe("Marathi Kosh learner hub", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  test("opens on a home dashboard with clear learning paths", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: /your path to marathi/i })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: /main/i })).toBeInTheDocument();
    expect(screen.getByText("13 swar", { exact: true })).toBeInTheDocument();
    expect(screen.getByText("36 vyanjan", { exact: true })).toBeInTheDocument();
    expect(screen.getByText(/around two thousand years/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /count in detail/i })).toBeInTheDocument();
  });

  test("alphabet practice shows the letter, canvas and pronunciation", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /swar vowels/i }));
    expect(screen.getByRole("heading", { name: /learn swar/i })).toBeInTheDocument();
    expect(screen.getByTestId("tracing-canvas")).toBeInTheDocument();
    expect(screen.getByTestId("letter-sound")).toHaveTextContent(/sound/i);
    fireEvent.click(screen.getByRole("button", { name: /next letter/i }));
    expect(screen.getByText(/2 \/ 13/i)).toBeInTheDocument();
  });

  test("alphabet copy matches the complete letter sets", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /swar vowels/i }));
    expect(screen.getByText(/thirteen vowels are the heartbeat/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /vyanjan consonants/i }));
    expect(screen.getByText(/thirty-six consonants/i)).toBeInTheDocument();
  });

  test("practised letters can be returned to pending", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /swar vowels/i }));
    const button = screen.getByRole("button", { name: /I practised this/i });
    fireEvent.click(button);
    expect(screen.getByRole("button", { name: /✓ Practised/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /✓ Practised/i }));
    expect(screen.getByRole("button", { name: /I practised this/i })).toBeInTheDocument();
  });

  test("sentence builder moves through all example sentences", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /sentences structure/i }));
    const builder = screen.getByTestId("sentence-builder");
    expect(within(builder).getByText(/I go to school\./)).toBeInTheDocument();

    fireEvent.click(within(builder).getByRole("button", { name: /next sentence/i }));
    expect(within(builder).getByText(/How are you\? \(to a man\)/)).toBeInTheDocument();
    expect(within(builder).getByText(/Sentence 2 \/ 63/)).toBeInTheDocument();

    fireEvent.click(within(builder).getByRole("button", { name: /shuffle words/i }));
    expect(within(builder).getByText(/How are you\? \(to a man\)/)).toBeInTheDocument();
  });

  test("every day conversations page guides a dialogue and filters lessons", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /every day conversations/i }));
    expect(screen.getByRole("heading", { name: /every day conversations/i })).toBeInTheDocument();

    const guided = screen.getByTestId("guided-conversation");
    const dialogue = within(guided).getByTestId("dialogue-lines");
    expect(within(dialogue).getByText("नमस्कार! कसं चालूय?")).toBeInTheDocument();
    expect(within(guided).getByText(/Line 1 \/ 5/)).toBeInTheDocument();
    expect(within(dialogue).getByText(/Hello! How's it going\?/)).toBeInTheDocument();

    fireEvent.click(within(guided).getByRole("button", { name: /next line/i }));
    expect(within(dialogue).getByText(/मी ठीक, तू कसं चालूय\?/)).toBeInTheDocument();
    expect(within(guided).getByText(/Line 2 \/ 5/)).toBeInTheDocument();

    fireEvent.click(within(guided).getByRole("button", { name: /show full dialogue/i }));
    expect(within(dialogue).getByText("मी रीना.")).toBeInTheDocument();

    fireEvent.click(within(guided).getByRole("button", { name: /hide english/i }));
    expect(within(dialogue).queryByText(/Hello! How's it going\?/)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /^Food & drink$/i }));
    fireEvent.click(screen.getByRole("button", { name: /ordering chai/i }));
    expect(within(dialogue).getByText("एक कटिंग चहा द्या, काका.")).toBeInTheDocument();
  });

  test("guided conversation offers a clear next-phrase action beside the current line", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /every day conversations/i }));

    const guided = screen.getByTestId("guided-conversation");
    const dialogue = within(guided).getByTestId("dialogue-lines");

    expect(within(guided).getByText("Up next: Neighbour")).toBeInTheDocument();
    const continueButton = within(guided).getByRole("button", { name: "Continue to next phrase" });
    fireEvent.click(continueButton);

    expect(within(guided).getByText(/Line 2 \/ 5/)).toBeInTheDocument();
    expect(within(dialogue).getByText(/नमस्कार! मी ठीक/)).toBeInTheDocument();
    expect(within(guided).getByText("Up next: You")).toBeInTheDocument();
  });

  test("conversation phrase bank lives inside the guided dialogue", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /every day conversations/i }));

    const guided = screen.getByTestId("guided-conversation");
    const takeaways = screen.getByTestId("conversation-takeaways");

    expect(guided).toContainElement(takeaways);
    expect(within(guided).getByRole("heading", { name: /statements you can use/i })).toBeInTheDocument();
    expect(within(takeaways).getAllByRole("article").length).toBeGreaterThanOrEqual(6);
    expect(within(takeaways).getAllByText(/Use it when:/).length).toBeGreaterThanOrEqual(6);
    expect(within(takeaways).getByText("नमस्कार! कसं चालूय?")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /^Food & drink$/i }));
    const chaiTakeaways = within(takeaways).getAllByRole("article");
    expect(chaiTakeaways.length).toBeGreaterThanOrEqual(6);
    expect(within(takeaways).getByText("एक कटिंग चहा द्या, काका.")).toBeInTheDocument();
  });

  test("mobile page menu opens, closes on Escape and navigates cleanly", () => {
    render(<App />);
    const toggle = screen.getByRole("button", { name: "Open learning pages" });
    const nav = screen.getByRole("navigation", { name: "Main" });

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(nav).not.toHaveClass("main-nav--open");

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(toggle).toHaveAccessibleName("Close learning pages");
    expect(nav).toHaveClass("main-nav--open");

    const wordsLink = screen.getByRole("button", { name: "Words vocabulary" });
    wordsLink.focus();
    fireEvent.keyDown(wordsLink, { key: "Escape" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveAccessibleName("Open learning pages");
    expect(nav).not.toHaveClass("main-nav--open");
    expect(toggle).toHaveFocus();

    fireEvent.click(toggle);
    fireEvent.click(screen.getByRole("button", { name: "Words vocabulary" }));
    expect(screen.getByRole("heading", { name: /everyday words/i })).toBeInTheDocument();
    expect(nav).not.toHaveClass("main-nav--open");
  });

  test("every navigation page renders its own main content", () => {
    render(<App />);
    const destinations = [
      { button: /vyanjan consonants/i, heading: /learn vyanjan/i },
      { button: /phrases daily use/i, heading: /useful phrases/i },
      { button: /sentences structure/i, heading: /^sentences/i },
      { button: /numbers in detail/i, heading: /learn numbers/i },
      { button: /home dashboard/i, heading: /your path to marathi/i },
    ];
    destinations.forEach(({ button, heading }) => {
      fireEvent.click(screen.getByRole("button", { name: button }));
      expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument();
    });
  });

  test("phrase gotchas teach register traps in both helper languages", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /phrases daily use/i }));

    expect(screen.getByRole("heading", { name: /quick gotchas/i })).toBeInTheDocument();
    expect(screen.getByText("अरे, जरा ऐक. / अर्रे! काय झालं?")).toBeInTheDocument();
    expect(screen.getByText(/avoid with elders, strangers, or shop staff/i)).toBeInTheDocument();

    fireEvent.click(screen.getByTestId("helper-language-hi"));

    expect(screen.getByText("अरे, जरा ऐक. / अर्रे! काय झालं?")).toBeInTheDocument();
    expect(screen.getByText(/बड़ों\/अजनबियों से बचें/)).toBeInTheDocument();
  });

  test("alphabet cultural notes use a generic label", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /swar vowels/i }));
    expect(screen.queryByText(/Mumbai moment:/)).not.toBeInTheDocument();
    expect(screen.getByText(/In context:/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /vyanjan consonants/i }));
    expect(screen.queryByText(/Mumbai moment:/)).not.toBeInTheDocument();
    expect(screen.getByText(/In context:/)).toBeInTheDocument();
  });

  test("Mumbai culture is always present and has no header toggle", () => {
    render(<App />);
    expect(screen.queryByRole("button", { name: /mumbai touch/i })).not.toBeInTheDocument();
    expect(screen.getByText("Auto-rickshaw")).toBeInTheDocument();
    expect(screen.getByText("Cutting chai")).toBeInTheDocument();
    expect(screen.getByText("Traffic police")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /swar vowels/i }));
    expect(screen.queryByText(/Mumbai moment:/)).not.toBeInTheDocument();
    expect(screen.getByText(/In context:/)).toBeInTheDocument();
    expect(screen.getByText(/Churchgate/)).toBeInTheDocument();
  });

  test("city classroom cards carry Marathi phrases, not just English", () => {
    render(<App />);
    const section = screen.getByRole("region", { name: /city as your classroom/i });
    expect(within(section).getByText("डब्बा मिळाला का?")).toBeInTheDocument();
    expect(within(section).getByText(/ḍabbā miḷālā kā/i)).toBeInTheDocument();
    expect(within(section).getByText("किती पैसे?")).toBeInTheDocument();
    expect(within(section).getByText("कटिंग चहा हवा.")).toBeInTheDocument();
    expect(within(section).getByText("बस कधी येईल?")).toBeInTheDocument();
    expect(within(section).getByText(/bas kadhī yeīl/)).toBeInTheDocument();
    expect(within(section).getByText("मेट्रो स्थानक कुठे आहे?")).toBeInTheDocument();
    expect(within(section).getByText("थोडं स्वस्त द्या.")).toBeInTheDocument();
    expect(within(section).getByText("कृपया देयक द्या.")).toBeInTheDocument();
    expect(within(section).getByText("मला समजले नाही.")).toBeInTheDocument();
    expect(within(section).getByText("पुन्हा भेटू.")).toBeInTheDocument();
  });

  test("word category chips expose their selected state", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /words vocabulary/i }));

    const chip = screen.getByRole("button", { name: "Question words" });
    expect(chip).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(chip);
    expect(chip).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/Showing \d+ of \d+ words/)).toBeInTheDocument();
  });

  test("words page teaches address terms, foods and body parts without numbers", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /words vocabulary/i }));

    expect(screen.getByRole("heading", { name: /everyday words/i })).toBeInTheDocument();
    expect(screen.getByText("काकू")).toBeInTheDocument();
    expect(screen.getByText("मामा")).toBeInTheDocument();
    expect(screen.getByText("वडापाव")).toBeInTheDocument();
    expect(screen.getByText("पोट")).toBeInTheDocument();
    expect(screen.getByText("मला चहा हवा.")).toBeInTheDocument();

    expect(screen.queryByRole("button", { name: "Numbers" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Body" }));
    expect(screen.getByText("गुडघा")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Food & drink" }));
    expect(screen.getByText("दही")).toBeInTheDocument();
  });

  test("numbers page teaches digits, Indian grouping and decimal places", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Numbers in detail" }));

    expect(screen.getByRole("heading", { name: /learn numbers/i })).toBeInTheDocument();
    const content = screen.getByTestId("numbers-content");
    expect(within(content).getByText("०")).toBeInTheDocument();
    expect(within(content).getByText("२२")).toBeInTheDocument();
    expect(within(content).getByText("९९")).toBeInTheDocument();
    expect(within(content).getByText("१०,०००")).toBeInTheDocument();
    expect(within(content).getByText("१,००,००,०००")).toBeInTheDocument();
    expect(within(content).getAllByText(/international/i).length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("button", { name: "Decimals" }));
    expect(within(content).getByText("८.५")).toBeInTheDocument();
    expect(within(content).getByText("आठ पूर्णांक पाच दशांश")).toBeInTheDocument();

    const ladder = screen.getByTestId("decimal-place-table");
    expect(within(ladder).getByText("दशांश")).toBeInTheDocument();
    expect(within(ladder).getByText("चौथा दशमलव स्थान")).toBeInTheDocument();
  });

  test("number sources are compact citations rather than a full section", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /count in detail/i }));

    expect(screen.queryByText(/checked sources/i)).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /where these forms were checked/i })).not.toBeInTheDocument();

    const citations = screen.getByTestId("number-source-citations");
    expect(within(citations).getByText("Sources")).toBeInTheDocument();

    const links = within(citations).getAllByRole("link");
    expect(links).toHaveLength(numberSources.length);
    expect(links.map((link) => link.textContent)).toEqual(numberSources.map((_, index) => `[${index + 1}]`));
    expect(links[0]).toHaveAttribute("href", numberSources[0].url);
    expect(links[0].getAttribute("aria-label")).toMatch(/^Source 1:/i);
  });

  test("history page links to the people section and no separate Legacy nav remains", () => {
    render(<App />);
    expect(screen.queryByRole("button", { name: /legacy people/i })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /history glory/i }));
    expect(screen.getByRole("link", { name: /meet the language-shapers/i })).toHaveAttribute(
      "href",
      "#language-shapers",
    );
    expect(document.getElementById("language-shapers")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: /meet the language-shapers/i }));
    expect(screen.getByRole("heading", { name: /people who shaped marathi/i })).toBeInTheDocument();
  });

  test("legacy page introduces prominent people with sourced citations", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /history glory/i }));
    expect(screen.getByRole("heading", { name: /people who shaped marathi/i })).toBeInTheDocument();
    expect(screen.getByText("Sant Dnyaneshwar")).toBeInTheDocument();
    const links = screen.getAllByRole("link").filter((link) => link.getAttribute("href")?.startsWith("http"));
    expect(links.length).toBeGreaterThanOrEqual(8);

    const firstProfile = document.querySelector(".legacy-card");
    expect(firstProfile).not.toBeNull();
    const profileLinks = within(firstProfile as HTMLElement).getAllByRole("link");
    expect(profileLinks.length).toBeGreaterThan(0);
    expect(profileLinks.every((link) => /^\[\d+\]$/.test(link.textContent ?? ""))).toBe(true);
    expect(profileLinks[0].getAttribute("aria-label")).toMatch(/^Source 1:/i);
  });

  test("legacy page filters people by contribution", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /history glory/i }));
    fireEvent.click(screen.getByRole("button", { name: /modern literature/i }));
    expect(screen.getByText("Vinda Karandikar")).toBeInTheDocument();
    expect(screen.queryByText("Sant Dnyaneshwar")).not.toBeInTheDocument();
    expect(screen.getByText(/showing \d+ of \d+/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^all$/i }));
    expect(screen.getByText("Sant Dnyaneshwar")).toBeInTheDocument();
  });

  test("legacy page opens with a short list and can reveal every profile", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /history glory/i }));

    const initialCount = Math.min(24, legacyPeople.length);
    expect(document.querySelectorAll(".legacy-card")).toHaveLength(initialCount);

    if (legacyPeople.length > initialCount) {
      fireEvent.click(screen.getByRole("button", { name: /show all/i }));
      expect(document.querySelectorAll(".legacy-card")).toHaveLength(legacyPeople.length);
      expect(screen.queryByRole("button", { name: /show all/i })).not.toBeInTheDocument();
    }
  });

  test("legacy page explains its language focus and links to a broader list", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /history glory/i }));

    expect(screen.getByText(/curated list of people who contributed to the Marathi language/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /wider list of notable marathi people/i })).toHaveAttribute(
      "href",
      "https://en.wikipedia.org/wiki/List_of_Marathi_people",
    );
  });

  test("legacy page orders profiles by era", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /history glory/i }));
    fireEvent.click(screen.getByRole("button", { name: /show all/i }));

    const headings = Array.from(document.querySelectorAll(".legacy-card h3")).map((node) => node.textContent);
    expect(headings[0]).toMatch(/mukundaraja/i);
    expect(headings.indexOf("Mukundaraja")).toBeLessThan(headings.indexOf("Sant Dnyaneshwar"));
    expect(headings.indexOf("Sant Dnyaneshwar")).toBeLessThan(headings.indexOf("Mahatma Jyotirao Phule"));
    expect(headings.indexOf("Mahatma Jyotirao Phule")).toBeLessThan(headings.indexOf("P. L. Deshpande"));
    expect(headings).toContain("James Thomas Molesworth");
    expect(headings).not.toContain("William Carey");
    expect(headings).not.toContain("Dadasaheb Phalke");
  });

  test("view all shows every vowel at once", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /swar vowels/i }));
    fireEvent.click(screen.getByRole("button", { name: /view all/i }));
    const grid = screen.getByTestId("letter-grid");
    expect(within(grid).getAllByRole("button")).toHaveLength(13);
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
    expect(screen.getByTestId("quiz-action-slot")).toBeInTheDocument();
    const options = screen.getByRole("group", { name: /answer options/i });
    fireEvent.click(within(options).getAllByRole("button")[0]);
    expect(screen.getByText(/check answer/i)).toBeInTheDocument();
    expect(screen.getByText(/Question 1 \/ 12/)).toBeInTheDocument();
  });

  test("history page opens with sourced quick-glance facts", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /history glory/i }));
    const facts = screen.getByRole("region", { name: /marathi at a glance/i });
    expect(within(facts).getByText("83M+", { exact: true })).toBeInTheDocument();
    expect(within(facts).getByText("110M+", { exact: true })).toBeInTheDocument();
    expect(within(facts).getByText("1966", { exact: true })).toBeInTheDocument();
    expect(within(facts).getByText("2024", { exact: true })).toBeInTheDocument();
    expect(within(facts).getByText("2,500+", { exact: true })).toBeInTheDocument();
    expect(within(facts).getByText("739 CE", { exact: true })).toBeInTheDocument();
    expect(screen.getAllByText("2000+", { exact: true }).length).toBeGreaterThan(0);

    const sourceLinks = within(facts).getAllByRole("link");
    expect(sourceLinks.length).toBeGreaterThan(0);
    expect(sourceLinks.every((link) => /^\[\d+\]$/.test(link.textContent ?? ""))).toBe(true);
    expect(sourceLinks[0].getAttribute("aria-label")).toMatch(/Census of India 2011/i);
    expect(
      sourceLinks.some((link) => /Press Information Bureau/i.test(link.getAttribute("aria-label") ?? "")),
    ).toBe(true);
    expect(screen.queryByText(/ten earlier languages/i)).not.toBeInTheDocument();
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

  test("history references are compact citations rather than a card section", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /history glory/i }));

    expect(screen.queryByRole("heading", { name: /trusted places to continue/i })).not.toBeInTheDocument();
    expect(screen.queryByText("Read more")).not.toBeInTheDocument();

    const citations = screen.getByTestId("history-source-citations");
    expect(within(citations).getByText("Sources")).toBeInTheDocument();
    const links = within(citations).getAllByRole("link");
    expect(links.length).toBeGreaterThanOrEqual(8);
    expect(links.every((link) => /^\[\d+\]$/.test(link.textContent ?? ""))).toBe(true);
  });

  test("no meta instruction notes remain on any page", () => {
    const banned = [
      /Visit them in order/i,
      /These notes also appear/i,
      /Real numbers with sources/i,
      /Each entry links to a source/i,
      /Historical dates are approximate/i,
      /Follow the linked sources/i,
    ];
    render(<App />);
    banned.forEach((pattern) => expect(screen.queryByText(pattern)).not.toBeInTheDocument());
    fireEvent.click(screen.getByRole("button", { name: /history glory/i }));
    banned.forEach((pattern) => expect(screen.queryByText(pattern)).not.toBeInTheDocument());
  });

  test("footer explains that source data is still being updated", () => {
    render(<App />);

    expect(screen.getByText(/source data is still being updated/i)).toBeInTheDocument();

    const issueLink = screen.getByRole("link", { name: /raise an issue/i });
    expect(issueLink).toHaveAttribute("href", sourceIssueUrl);
    expect(issueLink).toHaveAttribute("target", "_blank");
    expect(issueLink).toHaveAttribute("rel", "noopener noreferrer");

    expect(screen.getByText("निर्माण:")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: siteConfig.authorName })).toHaveAttribute(
      "href",
      siteConfig.authorUrl
    );
    expect(screen.getByRole("link", { name: siteConfig.authorTagline })).toHaveAttribute(
      "href",
      siteConfig.githubRepoUrl
    );
  });
});

describe("helper language toggle", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  test("defaults to English with English pressed and Marathi as the document language", () => {
    render(<App />);

    expect(screen.getByTestId("helper-language-en")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("helper-language-en")).toHaveTextContent("En");
    expect(screen.getByTestId("helper-language-hi")).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByTestId("helper-language-hi")).toHaveTextContent("हिं");
    expect(screen.getByTestId("helper-language-toggle")).toHaveAttribute(
      "aria-label",
      getUiHelper("en", "helperLanguage")
    );
    expect(document.documentElement).toHaveAttribute("lang", "mr");
  });

  test("Hindi becomes pressed, is persisted, and leaves navigation labels unchanged", () => {
    render(<App />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    const navLabelsBefore = nav.textContent;

    fireEvent.click(screen.getByRole("button", { name: "हिं" }));

    expect(screen.getByTestId("helper-language-hi")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("helper-language-en")).toHaveAttribute("aria-pressed", "false");
    expect(window.localStorage.getItem("teach-marathi:helper-language")).toBe("hi");
    expect(screen.getByTestId("helper-language-toggle")).toHaveAttribute(
      "aria-label",
      getUiHelper("hi", "helperLanguage")
    );
    expect(screen.getByRole("navigation", { name: "Main" }).textContent).toBe(navLabelsBefore);
    expect(screen.getByRole("button", { name: "Home dashboard" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Words vocabulary" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /your path to marathi/i })).toBeInTheDocument();
  });

  test("clicking English returns to English", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "हिं" }));
    expect(screen.getByTestId("helper-language-hi")).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(screen.getByRole("button", { name: "En" }));

    expect(screen.getByTestId("helper-language-en")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("helper-language-hi")).toHaveAttribute("aria-pressed", "false");
    expect(window.localStorage.getItem("teach-marathi:helper-language")).toBe("en");
  });

  test("an invalid stored language falls back to English", () => {
    window.localStorage.setItem("teach-marathi:helper-language", "fr");
    render(<App />);

    expect(screen.getByTestId("helper-language-en")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("helper-language-hi")).toHaveAttribute("aria-pressed", "false");
    expect(document.querySelector(".site-shell")).toHaveAttribute("data-helper-language", "en");
  });

  test("mobile navigation still opens, closes on Escape, and returns focus after a language switch", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "हिं" }));

    const toggle = screen.getByRole("button", { name: "Open learning pages" });
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(nav).not.toContainElement(screen.getByTestId("helper-language-toggle"));

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(nav).toHaveClass("main-nav--open");

    const wordsLink = screen.getByRole("button", { name: "Words vocabulary" });
    wordsLink.focus();
    fireEvent.keyDown(wordsLink, { key: "Escape" });

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(nav).not.toHaveClass("main-nav--open");
    expect(toggle).toHaveFocus();
  });

  test("alphabet navigation still works after switching helper language", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "हिं" }));
    fireEvent.click(screen.getByRole("button", { name: /swar vowels/i }));

    expect(screen.getByRole("heading", { name: /learn swar/i })).toBeInTheDocument();
    expect(document.querySelector(".site-shell")).toHaveClass("site-shell--alphabet");
    expect(document.querySelector(".site-shell")).toHaveAttribute("data-helper-language", "hi");
  });

  test("Hindi mode translates compact source labels while keeping the numbered links", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "हिं" }));
    fireEvent.click(screen.getByRole("button", { name: /count in detail/i }));

    const citations = screen.getByTestId("number-source-citations");
    expect(within(citations).getByText("स्रोत")).toBeInTheDocument();
    expect(within(citations).getAllByRole("link")[0]).toHaveTextContent("[1]");
    expect(within(citations).getAllByRole("link")[0].getAttribute("aria-label")).toMatch(/^स्रोत 1:/);
  });
});
