import { render, screen } from "@testing-library/react";
import BackLink from "@/components/navigation/BackLink";

// Mock next/link
jest.mock("next/link", () => {
  return function MockLink({ children, href }: { children: React.ReactNode; href: string }) {
    return <a href={href}>{children}</a>;
  };
});

describe("BackLink", () => {
  it("renders without crashing", () => {
    render(<BackLink href="/users" label="Back to Users" />);
    expect(screen.getByText("Back to Users")).toBeInTheDocument();
  });

  it("has correct href", () => {
    render(<BackLink href="/users" label="Back to Users" />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/users");
  });
});
