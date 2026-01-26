"use client";

import Link from "next/link";
import { Home, RefreshCw } from "lucide-react";
import PurpleButton from "@/components/ui/PurpleButton";

interface ErrorProps {
  message: string;
  onRetry?: () => void;
  showHomeLink?: boolean;
}

export default function Error({
  message,
  onRetry,
  showHomeLink = false,
}: ErrorProps) {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "var(--color-bg-primary)" }}>
      <div className="text-center">
        <p className="text-lg mb-6 font-nunito" style={{ color: "var(--color-accent-purple)" }}>
          {message}
        </p>
        <div className="flex gap-4 justify-center">
          {onRetry && (
            <PurpleButton onClick={onRetry} icon={RefreshCw}>
              Retry
            </PurpleButton>
          )}
          {showHomeLink && (
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-nunito transition-colors"
              style={{
                backgroundColor: "var(--color-bg-secondary)",
                color: "var(--color-text-primary)",
                border: "1px solid var(--color-bg-secondary)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--color-accent-purple)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--color-bg-secondary)";
              }}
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
