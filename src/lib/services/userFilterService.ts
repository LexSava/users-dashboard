import { User } from "@/types/user";

export function filterUsers(users: User[], searchQuery: string): User[] {
  if (!searchQuery.trim()) {
    return users;
  }
  const query = searchQuery.toLowerCase();
  return users.filter((user) => user.name.toLowerCase().includes(query));
}
