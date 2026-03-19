import { UserCircleIcon } from "@heroicons/react/24/outline";
import React from "react";

interface UserSkeleton {
  children: React.ReactNode;
  loading: boolean;
}

export default function UserSkeleton({ children, loading }: UserSkeleton) {
  if (loading) {
    return <UserCircleIcon className="w-10 h-10 animate-bounce" />;
  }
  return <>{children}</>;
}
