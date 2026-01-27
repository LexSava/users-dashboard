import { render, screen } from "@testing-library/react";
import DetailField from "@/components/fields/DetailField";
import { Mail } from "lucide-react";

// Mock next/link
jest.mock("next/link", () => {
  return function MockLink({ children, href }: { children: React.ReactNode; href: string }) {
    return <a href={href}>{children}</a>;
  };
});

describe("DetailField", () => {
  it("renders without crashing", () => {
    render(<DetailField icon={Mail} label="Email" value="test@example.com" />);
    expect(screen.getByText("Email")).toBeInTheDocument();
    expect(screen.getByText("test@example.com")).toBeInTheDocument();
  });

  it("renders as link when isLink is true", () => {
    render(
      <DetailField
        icon={Mail}
        label="Website"
        value="example.com"
        isLink={true}
        href="https://example.com"
      />
    );
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "https://example.com");
  });
});
