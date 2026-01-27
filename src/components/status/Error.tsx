"use client";

import Link from "next/link";
import { Home, RefreshCw } from "lucide-react";
import PurpleButton from "@/components/ui/PurpleButton";

interface ErrorProps {
  message: string;
  onRetry?: () => void;
  showHomeLink?: boolean;
}

export default function Error({ message, onRetry, showHomeLink = false }: ErrorProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-primary">
      <div className="text-center">
        <p className="text-lg mb-6 font-nunito text-accent-purple">{message}</p>
        <div className="flex gap-4 justify-center">
          {onRetry && (
            <PurpleButton onClick={onRetry} icon={RefreshCw}>
              Retry
            </PurpleButton>
          )}
          {showHomeLink && (
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-nunito transition-colors bg-bg-secondary text-text-primary border border-bg-secondary hover:border-accent-purple"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
