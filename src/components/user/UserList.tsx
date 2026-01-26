"use client";

import type { User } from "@/types/user";
import UserCard from "./UserCard";

interface UserListProps {
  users: User[];
}

export default function UserList({ users }: UserListProps) {
  if (users.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-lg font-nunito" style={{ color: "var(--color-text-secondary)" }}>
          No users found
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {users.map((user, index) => (
        <UserCard
          key={user.id}
          user={user}
          animationDelay={index * 0.1}
        />
      ))}
    </div>
  );
}
