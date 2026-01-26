"use client";

import Link from "next/link";
import type { User } from "@/types/user";

interface UserCardProps {
  user: User;
  animationDelay?: number;
}

export default function UserCard({ user, animationDelay = 0 }: UserCardProps) {
  return (
    <Link href={`/users/${user.id}`}>
      <div
        className="rounded-lg p-6 transition-all duration-300 hover:transform hover:scale-105 cursor-pointer animate-card-appear"
        style={{
          backgroundColor: "var(--color-bg-secondary)",
          border: "1px solid var(--color-bg-secondary)",
          animationDelay: `${animationDelay}s`,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "var(--color-accent-purple)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "var(--color-bg-secondary)";
        }}
      >
        <h3 className="text-xl font-semibold mb-2 font-nunito" style={{ color: "var(--color-text-primary)" }}>
          {user.name}
        </h3>
        <p className="mb-2 font-nunito" style={{ color: "var(--color-text-secondary)" }}>
          {user.email}
        </p>
        <p className="text-sm font-nunito" style={{ color: "var(--color-text-secondary)" }}>
          {user.company.name}
        </p>
      </div>
    </Link>
  );
}
