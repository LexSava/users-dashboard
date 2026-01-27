import { render, screen } from "@testing-library/react";
import Loading from "@/components/status/Loading";

describe("Loading", () => {
  it("renders without crashing", () => {
    render(<Loading />);
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("displays custom message", () => {
    render(<Loading message="Please wait..." />);
    expect(screen.getByText("Please wait...")).toBeInTheDocument();
  });
});
