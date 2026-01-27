"use client";

import { useEffect } from "react";
import Error from "@/components/status/Error";
import { errorService } from "@/lib/services/errorService";

interface UsersErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function UsersError({ error, reset }: UsersErrorProps) {
  useEffect(() => {
    console.error("Users layout error:", error);
  }, [error]);

  const errorMessage = errorService.getUsersListError(error);

  return <Error message={errorMessage} onRetry={reset} showHomeLink={true} />;
}
