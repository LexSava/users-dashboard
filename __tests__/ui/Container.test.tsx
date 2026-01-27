import { render, screen } from "@testing-library/react";
import Container from "@/components/layout/Container";

describe("Container", () => {
  it("renders without crashing", () => {
    render(<Container>Test content</Container>);
    expect(screen.getByText("Test content")).toBeInTheDocument();
  });

  it("renders children correctly", () => {
    render(
      <Container>
        <span data-testid="child">Child element</span>
      </Container>
    );
    expect(screen.getByTestId("child")).toBeInTheDocument();
  });
});
