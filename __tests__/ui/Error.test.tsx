import { render, screen } from "@testing-library/react";
import Error from "@/components/status/Error";

// Mock next/link
jest.mock("next/link", () => {
  return function MockLink({ children, href }: { children: React.ReactNode; href: string }) {
    return <a href={href}>{children}</a>;
  };
});

describe("Error", () => {
  it("renders without crashing", () => {
    render(<Error message="Something went wrong" />);
    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  });

  it("displays retry button when onRetry is provided", () => {
    const onRetry = jest.fn();
    render(<Error message="Error occurred" onRetry={onRetry} />);
    expect(screen.getByText("Retry")).toBeInTheDocument();
  });
});
