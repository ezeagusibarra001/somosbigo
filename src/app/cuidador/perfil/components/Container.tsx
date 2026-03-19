import React from "react";

interface ContainerProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  variant?: "primary" | "secondary";
  isLoading?: boolean;
  skeletonQty?: number;
}

const Skeleton = ({ skeletonQty }: { skeletonQty: number }) => {
  const skeletons = Array.from(Array(skeletonQty).keys());
  return skeletons.map((_, index) => (
    <div key={index} className="animate-pulse">
      <div className="h-6 bg-gray-200 rounded mb-2"></div>
      <div className="h-4 bg-gray-200 rounded mb-4"></div>
      <div className="h-10 bg-gray-200 rounded"></div>
    </div>
  ));
};

export default function Container({
  children,
  title,
  subtitle,
  variant = "primary",
  isLoading = false,
  skeletonQty = 1,
}: ContainerProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col md:grid grid-cols-1 md:grid-flow-col md:grid-cols-5 gap-4 md:gap-8 text-pretty rounded-lg px-5 py-4 bg-white">
        <div className="hidden flex-col gap-4 md:flex">
          <Skeleton skeletonQty={skeletonQty} />
        </div>
        <div className="md:col-span-4 flex flex-col gap-4">
          <Skeleton skeletonQty={skeletonQty} />
        </div>
      </div>
    );
  }

  if (variant === "primary") {
    return (
      <div className="flex flex-col md:grid grid-cols-1 md:grid-flow-col md:grid-cols-5 gap-4 md:gap-8 text-pretty rounded-lg px-5 py-4 bg-white">
        <div className="h-full">
          <h2 className="font-bold text-2xl text-primary-800">{title}</h2>
          {subtitle?.split("\n").map((s, index) => (
            <p
              key={index}
              className="font-regular text-base text-grey-500 mt-2"
            >
              {s}
            </p>
          ))}
        </div>
        <div className="md:col-span-4 h-auto min-h-full flex flex-col">
          {children}
        </div>
      </div>
    );
  }

  if (variant === "secondary") {
    return (
      <div className="flex flex-col md:grid grid-cols-1 gap-4 text-pretty rounded-lg pt-4 px-5 py-4 bg-white">
        <h2 className="font-bold text-center text-2xl text-primary-800">
          {title}
        </h2>
        <div className="h-full">{children}</div>
      </div>
    );
  }

  return null; // Fallback in case none of the conditions match
}
