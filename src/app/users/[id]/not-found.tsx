"use client";

import { ArrowLeft } from "lucide-react";
import PurpleButton from "@/components/ui/PurpleButton";
import Container from "@/components/layout/Container";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-primary">
      <Container className="py-0">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 font-nunito text-text-primary">User Not Found</h1>
          <p className="mb-8 font-nunito text-text-secondary">
            The user you&apos;re looking for doesn&apos;t exist.
          </p>
          <PurpleButton href="/users" icon={ArrowLeft} className="px-6 py-3">
            Back to Users
          </PurpleButton>
        </div>
      </Container>
    </div>
  );
}
