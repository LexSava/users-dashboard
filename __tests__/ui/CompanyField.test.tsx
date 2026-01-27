import { render, screen } from "@testing-library/react";
import CompanyField from "@/components/fields/CompanyField";

// Mock next/link
jest.mock("next/link", () => {
  return function MockLink({ children, href }: { children: React.ReactNode; href: string }) {
    return <a href={href}>{children}</a>;
  };
});

describe("CompanyField", () => {
  it("renders without crashing", () => {
    render(<CompanyField companyName="Acme Inc" catchPhrase="Innovation first" />);
    expect(screen.getByText("Acme Inc")).toBeInTheDocument();
  });

  it("displays company name and catch phrase", () => {
    render(<CompanyField companyName="Acme Inc" catchPhrase="Innovation first" />);
    expect(screen.getByText("Acme Inc")).toBeInTheDocument();
    expect(screen.getByText("Innovation first")).toBeInTheDocument();
  });
});
