import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { afterEach, expect, it, vi } from "vitest";
import { LanguageProvider } from "@/lib/language";
import PrivacyPolicyPage from "./PrivacyPolicyPage";
import TermsOfUsePage from "./TermsOfUsePage";
import PoliciesSection from "@/components/trust/PoliciesSection";

vi.mock("@/components/Navigation", () => ({ default: () => null }));
vi.mock("@/components/ScrollReveal", () => ({
  default: ({ children }: { children: React.ReactNode }) => children,
}));

afterEach(cleanup);

function show(path: string, page: React.ReactNode) {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[path]}>
        <LanguageProvider>{page}</LanguageProvider>
      </MemoryRouter>
    </HelmetProvider>,
  );
}

it.each(["", "/en"])("routes each policy separately in the %s locale", (prefix) => {
  const trust = show(prefix + "/trust-security", <PoliciesSection />);
  expect(screen.getAllByRole("link").map(link => link.getAttribute("href"))).toEqual(
    ["/security-policy", "/privacy-policy", "/terms-of-use"].map(path => prefix + path),
  );
  trust.unmount();

  const product = "https://www.the-neuron.com" + prefix;
  const terms = show(prefix + "/terms-of-use", <TermsOfUsePage />);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(prefix ? "Terms of use" : "利用規約");
  expect(terms.container.querySelectorAll('a[href="' + product + '/terms"]')).toHaveLength(1);
  expect(terms.container.querySelectorAll('a[href="' + product + '/privacy"]')).toHaveLength(1);
  terms.unmount();

  const privacy = show(prefix + "/privacy-policy", <PrivacyPolicyPage />);
  expect(privacy.container.querySelectorAll('a[href="' + product + '/privacy"]')).toHaveLength(1);
  expect(privacy.container.textContent).toContain(prefix ? "Lui Ebina" : "蛯名 瑠偉");
  expect(privacy.container.textContent).toContain("11.");
  privacy.unmount();

  const policy = show(prefix + "/security-policy", <TermsOfUsePage securityPolicy />);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(prefix ? "Information Security" : "情報セキュリティ基本方針");
  expect(policy.container.querySelectorAll("ol li")).toHaveLength(6);
  expect(policy.container.querySelector('a[href="mailto:contact@the-unchain.com"]')).toBeTruthy();
});
