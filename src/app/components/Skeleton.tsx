import React from "react";

interface SkeletonProps {
  count: number;
  noDots?: boolean;
}

export default function Skeleton({ count, noDots }: SkeletonProps) {
  return (
    <>
      {Array(count)
        .fill(0)
        .map((_, index) => (
          <div
            key={index}
            className="animate-pulse m-4 border-b border-background-stroke pb-2 flex flex-col gap-2"
          >
            <div className="flex gap-2 items-center">
              <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
              <div className="w-32 h-4 bg-gray-300 rounded"></div>
              {!noDots && (
                <div className="flex gap-2 items-center">
                  {Array(5)
                    .fill(0)
                    .map((_, i) => (
                      <div
                        key={i}
                        className="w-4 h-5 bg-gray-300 rounded"
                      ></div>
                    ))}
                </div>
              )}
            </div>
            <div className="w-full h-4 bg-gray-300 rounded mt-2"></div>
          </div>
        ))}
    </>
  );
}
