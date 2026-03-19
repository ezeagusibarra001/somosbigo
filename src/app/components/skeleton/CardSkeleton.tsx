import React from "react";
import Skeleton from "../Skeleton";

interface CardSkeletonProps {
  count: number;
}

export default function CardSkeleton({ count }: CardSkeletonProps) {
  return (
    <div className="z-10 w-11/12 md:w-2/3 lg:w-1/2 bg-white rounded-lg px-6 py-8 md:p-8 flex flex-col gap-4">
      <Skeleton count={count} noDots />
    </div>
  );
}
