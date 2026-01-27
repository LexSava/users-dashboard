import { render, screen, fireEvent } from "@testing-library/react";
import SearchInput from "@/components/ui/SearchInput";

describe("SearchInput", () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    mockOnChange.mockClear();
  });

  it("renders without crashing", () => {
    render(<SearchInput value="" onChange={mockOnChange} />);
    expect(screen.getByPlaceholderText("Search by name...")).toBeInTheDocument();
  });

  it("calls onChange when input value changes", () => {
    render(<SearchInput value="" onChange={mockOnChange} />);
    const input = screen.getByPlaceholderText("Search by name...");
    fireEvent.change(input, { target: { value: "test" } });
    expect(mockOnChange).toHaveBeenCalledWith("test");
  });
});
