"use client";

import { createContext, useContext, useState } from "react";
import type { User } from "@/types/user";

interface UsersDataContextValue {
  users: User[];
  setUsers: (users: User[]) => void;
  getUserById: (id: string) => User | null;
}

const UsersDataContext = createContext<UsersDataContextValue | null>(null);

export function UsersDataProvider({
  initialUsers,
  children,
}: {
  initialUsers: User[];
  children: React.ReactNode;
}) {
  const [users, setUsers] = useState<User[]>(initialUsers);

  const getUserById = (id: string) => users.find((u) => u.id === Number(id)) ?? null;

  return (
    <UsersDataContext.Provider value={{ users, setUsers, getUserById }}>
      {children}
    </UsersDataContext.Provider>
  );
}

export function useUsersData() {
  const context = useContext(UsersDataContext);
  if (!context) {
    throw new Error("useUsersData must be used within UsersDataProvider");
  }
  return context;
}
