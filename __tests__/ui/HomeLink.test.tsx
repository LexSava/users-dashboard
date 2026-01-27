import { render, screen } from "@testing-library/react";
import HomeLink from "@/components/navigation/HomeLink";

// Mock next/link
jest.mock("next/link", () => {
  return function MockLink({ children, href }: { children: React.ReactNode; href: string }) {
    return <a href={href}>{children}</a>;
  };
});

describe("HomeLink", () => {
  it("renders without crashing", () => {
    render(<HomeLink />);
    expect(screen.getByText("View Users")).toBeInTheDocument();
  });

  it("links to /users", () => {
    render(<HomeLink />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/users");
  });
});
