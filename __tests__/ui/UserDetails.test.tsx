import { render, screen } from "@testing-library/react";
import UserDetails from "@/components/user/UserDetails";
import type { User } from "@/types/user";

// Mock next/link
jest.mock("next/link", () => {
  return function MockLink({ children, href }: { children: React.ReactNode; href: string }) {
    return <a href={href}>{children}</a>;
  };
});

const mockUser: User = {
  id: 1,
  name: "John Doe",
  username: "johndoe",
  email: "john@example.com",
  phone: "123-456-7890",
  website: "johndoe.com",
  address: {
    street: "123 Main St",
    suite: "Apt 1",
    city: "New York",
    zipcode: "10001",
    geo: { lat: "40.7128", lng: "-74.0060" },
  },
  company: {
    name: "Acme Inc",
    catchPhrase: "Innovation first",
    bs: "synergy",
  },
};

describe("UserDetails", () => {
  it("renders without crashing", () => {
    render(<UserDetails user={mockUser} />);
    expect(screen.getByText("John Doe")).toBeInTheDocument();
  });

  it("displays user details", () => {
    render(<UserDetails user={mockUser} />);
    expect(screen.getByText("john@example.com")).toBeInTheDocument();
    expect(screen.getByText("123-456-7890")).toBeInTheDocument();
    expect(screen.getByText("Acme Inc")).toBeInTheDocument();
  });
});
