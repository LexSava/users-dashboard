"use client";

import { useEffect } from "react";
import Error from "@/components/status/Error";
import { useRouter } from "next/navigation";
import { errorService } from "@/lib/services/errorService";

interface UserDetailErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function UserDetailError({ error, reset }: UserDetailErrorProps) {
  const router = useRouter();

  useEffect(() => {
    console.error("User detail error:", error);
  }, [error]);

  const errorMessage = errorService.getUserDetailError(error);

  return (
    <Error
      message={errorMessage}
      onRetry={() => {
        reset();
        router.refresh();
      }}
      showHomeLink={true}
    />
  );
}
