import type { Metadata } from "next";
import { getUsers } from "@/lib/api/users";
import { UsersDataProvider } from "@/hooks/useUsersData";

export const metadata: Metadata = {
  title: "Users",
  description: "Browse and search all users in the dashboard",
};

export default async function UsersLayout({ children }: { children: React.ReactNode }) {
  const users = await getUsers();

  return <UsersDataProvider initialUsers={users}>{children}</UsersDataProvider>;
}
