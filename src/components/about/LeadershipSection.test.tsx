import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { LanguageProvider } from "@/lib/language";
import LeadershipSection from "./LeadershipSection";
import { leadership } from "./content";

vi.mock("@/components/ScrollReveal", () => ({
  default: ({ children }: { children: React.ReactNode }) => children,
}));

afterEach(cleanup);

it.each(["ja", "en"] as const)("flips each %s profile in place and back", (lang) => {
  render(
    <MemoryRouter initialEntries={[lang === "ja" ? "/about" : "/en/about"]}>
      <LanguageProvider><LeadershipSection /></LanguageProvider>
    </MemoryRouter>,
  );
  const t = leadership[lang];
  for (const member of [...t.leaders, ...t.advisors]) {
    const card = screen.getByRole("button", { name: new RegExp(member.name) });
    fireEvent.click(card);
    expect(card.getAttribute("aria-expanded")).toBe("true");
    expect(card.querySelector('[aria-hidden="false"]')?.textContent).toContain(member.bio);
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(card);
    expect(card.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(card);
    fireEvent.keyDown(card, { key: "Escape" });
    expect(card.getAttribute("aria-expanded")).toBe("false");
  }
});
