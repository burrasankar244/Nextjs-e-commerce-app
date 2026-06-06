"use client"; 

import { useEffect } from "react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-3xl text-red-500">Something went wrong!</h1>
      <h4 className="text-gray-500 m-4 max-w-md">
        {error.message || "Unexpected error occurred."}
      </h4>
      <button
        onClick={reset}
        className="bg-blue-500 text-white p-4 rounded-lg"
      >
        Try Again
      </button>
    </div>
  );
}