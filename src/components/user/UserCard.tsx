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
        className="bg-bg-secondary border border-bg-secondary hover:border-accent-purple rounded-lg p-6 transition-all duration-300 hover:scale-105 cursor-pointer animate-card-appear"
        style={{ animationDelay: `${animationDelay}s` }}
      >
        <h3 className="text-xl font-semibold mb-2 font-nunito text-text-primary">{user.name}</h3>
        <p className="mb-2 font-nunito text-text-secondary">{user.email}</p>
        <p className="text-sm font-nunito text-text-secondary">{user.company.name}</p>
      </div>
    </Link>
  );
}
