import type { Metadata } from "next";
import { getUserById } from "@/lib/api/users";

interface UserLayoutProps {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: UserLayoutProps): Promise<Metadata> {
  const { id } = await params;
  const user = await getUserById(id);

  if (!user) {
    return {
      title: "User Not Found",
      description: "The requested user could not be found",
    };
  }

  return {
    title: user.name,
    description: `View details for ${user.name} - ${user.email}`,
  };
}

export default function UserLayout({ children }: UserLayoutProps) {
  return children;
}
