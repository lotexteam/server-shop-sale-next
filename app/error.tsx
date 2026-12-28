"use client";

import { useEffect } from "react";
import { ErrorPage } from "@/views/StatusPage";

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return <ErrorPage reset={reset} />;
}
