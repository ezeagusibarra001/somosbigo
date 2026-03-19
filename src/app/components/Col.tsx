import { classNames } from "@/utils/app/className";
import React from "react";

interface Col {
  children: React.ReactNode;
  gap?: "default" | "xs" | "sm" | "md";
  testId?: string;
}

export default function Col({ children, gap = "default", testId }: Col) {
  const GAP_MAP = {
    default: "gap-4 md:gap-8",
    xs: "gap-2 md:gap-2",
    sm: "gap-5",
    md: "gap-4 md:gap-8",
  };

  return (
    <div
      data-testid={testId}
      className={classNames(GAP_MAP[gap], "flex flex-col")}
    >
      {children}
    </div>
  );
}
