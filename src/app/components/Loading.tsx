import React from "react";
import { ArrowPathIcon } from "@heroicons/react/24/outline";

interface LoadingProps {
  children: React.ReactNode;
  isLoading: boolean;
  loader?: "default" | "skeleton";
}

export default function Loading({
  children,
  isLoading = true,
  loader = "default",
}: LoadingProps) {
  const loaders = {
    default: (
      <div className="flex items-center justify-center h-full min-h-screen">
        <ArrowPathIcon className="text-primary-500 animate-spin h-16 w-16" />
        <span className="ml-4 text-grey-500 text-lg font-semibold">
          Cargando...
        </span>
      </div>
    ),
    skeleton: (
      <div className="flex flex-col items-start gap-4 justify-center min-h-screen py-4">
        {Array(6)
          .fill(0)
          .map((_, i) => (
            <div key={i} className="animate-pulse w-full">
              <div className="bg-gray-300 h-16 w-16 rounded-full"></div>
              <div className="mt-2 bg-gray-300 h-4 max-w-52 rounded"></div>
              <div className="mt-2 bg-gray-300 h-4 max-w-72 rounded"></div>
              <div className="mt-2 bg-gray-300 h-4 max-w-72 rounded"></div>
            </div>
          ))}
      </div>
    ),
  };

  if (isLoading) {
    return loaders[loader];
  } else {
    return <>{children}</>;
  }
}
