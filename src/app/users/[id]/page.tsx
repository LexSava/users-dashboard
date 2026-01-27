"use client";

import { use } from "react";
import { useUsersData } from "@/hooks/useUsersData";
import UserDetails from "@/components/user/UserDetails";
import Container from "@/components/layout/Container";
import NotFound from "./not-found";

interface UserDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function UserDetailPage({ params }: UserDetailPageProps) {
  const { id } = use(params);
  const { getUserById } = useUsersData();

  const user = getUserById(id);

  if (!user) {
    return <NotFound />;
  }

  return (
    <Container>
      <UserDetails user={user} />
    </Container>
  );
}
