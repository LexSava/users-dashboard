import { render, screen, fireEvent } from "@testing-library/react";
import PurpleButton from "@/components/ui/PurpleButton";

// Mock next/link
jest.mock("next/link", () => {
  return function MockLink({ children, href }: { children: React.ReactNode; href: string }) {
    return <a href={href}>{children}</a>;
  };
});

describe("PurpleButton", () => {
  it("renders as a link when href is provided", () => {
    render(<PurpleButton href="/test">Click me</PurpleButton>);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/test");
    expect(screen.getByText("Click me")).toBeInTheDocument();
  });

  it("renders as a button when onClick is provided", () => {
    const onClick = jest.fn();
    render(<PurpleButton onClick={onClick}>Click me</PurpleButton>);
    const button = screen.getByRole("button");
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
