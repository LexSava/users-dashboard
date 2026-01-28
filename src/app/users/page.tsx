"use client";

import { useState, useMemo } from "react";
import { ArrowLeft } from "lucide-react";
import { useUsersData } from "@/hooks/useUsersData";
import { filterUsers } from "@/lib/services/userFilterService";
import SearchInput from "@/components/ui/SearchInput";
import UserList from "@/components/user/UserList";
import PurpleButton from "@/components/ui/PurpleButton";
import Container from "@/components/layout/Container";

export default function UsersPage() {
  const { users } = useUsersData();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredUsers = useMemo(() => filterUsers(users, searchQuery), [users, searchQuery]);

  return (
    <Container>
      <header className="mb-8">
        <div className="flex flex-col md:flex-row items-center gap-4 mb-8">
          <PurpleButton href="/" icon={ArrowLeft}>
            Back to Home
          </PurpleButton>
          <h1 className="text-3xl sm:text-4xl font-bold font-nunito text-text-primary">
            Users Dashboard
          </h1>
        </div>
        <div className="mb-8">
          <SearchInput
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by name..."
          />
        </div>
      </header>

      <main>
        <UserList users={filteredUsers} />
      </main>
    </Container>
  );
}
