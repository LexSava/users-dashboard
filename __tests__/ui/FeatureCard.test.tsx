import { render, screen } from "@testing-library/react";
import FeatureCard from "@/components/features/FeatureCard";

describe("FeatureCard", () => {
  const mockProps = {
    icon: <span data-testid="icon">Icon</span>,
    title: "Test Title",
    description: "Test Description",
  };

  it("renders without crashing", () => {
    render(<FeatureCard {...mockProps} />);
    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });

  it("displays title and description", () => {
    render(<FeatureCard {...mockProps} />);
    expect(screen.getByText("Test Title")).toBeInTheDocument();
    expect(screen.getByText("Test Description")).toBeInTheDocument();
    expect(screen.getByTestId("icon")).toBeInTheDocument();
  });
});
