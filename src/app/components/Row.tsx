import { classNames } from "@/utils/app/className";
import React from "react";

export default function Row({
  children,
  gap = "default",
  reverseOnMobile = false,
}: {
  children: React.ReactNode;
  gap?: "default" | "xs" | "sm" | "md";
  reverseOnMobile?: boolean;
}) {
  const GAP_MAP = {
    default: "gap-4 md:gap-8",
    xs: "gap-2 md:gap-2",
    sm: "gap-3 md:gap-5",
    md: "gap-4 md:gap-8",
  };
  return (
    <div
      className={classNames(
        GAP_MAP[gap],
        "flex md:grid md:grid-cols-2 h-full",
        reverseOnMobile ? "flex-col-reverse" : "flex-col"
      )}
    >
      {children}
    </div>
  );
}
