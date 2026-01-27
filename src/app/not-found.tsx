"use client";

import { Home } from "lucide-react";
import PurpleButton from "@/components/ui/PurpleButton";
import Container from "@/components/layout/Container";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-primary">
      <Container className="py-0">
        <div className="text-center">
          <div className="text-8xl sm:text-9xl font-bold mb-6 font-nunito animate-fade-in text-accent-purple">
            404
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 font-nunito animate-fade-in-delay text-text-primary">
            Page Not Found
          </h1>
          <p className="text-lg sm:text-xl mb-8 font-nunito animate-slide-up text-text-secondary">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="animate-slide-up-delay">
            <PurpleButton href="/" icon={Home} className="px-6 py-3 text-lg">
              Back to Home
            </PurpleButton>
          </div>
        </div>
      </Container>
    </div>
  );
}
