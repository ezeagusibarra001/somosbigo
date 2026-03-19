import React from "react";
import Skeleton from "./Skeleton";
import CardSkeleton from "./skeleton/CardSkeleton";

interface LoadingWrapperProps {
  loading: boolean;
  children: React.ReactNode;
  count?: number;
  noDots?: boolean;
  type?: "default" | "card"; // Agregamos el tipo de skeleton, por ejemplo, "card"
}

export default function LoadingWrapper({
  loading,
  children,
  count = 4,
  noDots = false,
  type = "default", // Tipo por defecto es "default"
}: LoadingWrapperProps) {
  return (
    <>
      {loading ? (
        type === "card" ? (
          <CardSkeleton count={count} />
        ) : (
          <Skeleton noDots={noDots} count={count} />
        )
      ) : (
        children
      )}
    </>
  );
}
