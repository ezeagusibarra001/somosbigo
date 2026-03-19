import { QR } from "@/types/qr.types";
import { classNames } from "@/utils/app/className";
import { PlusIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import React from "react";

interface CardProps {
  route?: string;
  image: string | "plus";
  title: string;
  size?: "default" | "sm" | "xss";
  callback?: () => void;
  active?: boolean;
  qr?: QR | null;
}

export default function Card({
  route,
  image,
  title,
  size = "default",
  callback,
  active = false,
  qr,
}: CardProps) {
  const router = useRouter();
  const cardSizesMap = {
    default: "w-32 h-32 md:w-48 md:h-48",
    sm: "w-32 h-32 md:w-32 md:h-32",
    xss: "w-16 h-16 md:w-24 md:h-24",
  };

  const activeClassMap = {
    true: {
      container: "bg-primary-500",
      p: "text-white",
    },
    false: {
      container: "bg-white",
      p: "text-primary-800",
    },
  };

  const handleClick = async () => {
    if (callback) {
      await callback();
    }
    if (route) {
      router.push(route);
    }
  };

  return (
    <div
      onClick={route ? handleClick : undefined}
      className={classNames(
        activeClassMap[active.toString() as keyof typeof activeClassMap]
          .container,
        "relative cursor-pointer shadow-md rounded-2xl flex flex-col items-center justify-between"
      )}
    >
      {qr?.brand?.logo && (
        <div
          style={{
            backgroundColor: qr.brand.primaryColor,
            borderColor: qr.brand.secondaryColor,
          }}
          className="absolute -top-2 -right-2 rounded-lg border"
        >
          <img
            src={qr.brand.logo}
            alt={qr.brand.name}
            className="w-12 h-12 object-cover p-1"
          />
        </div>
      )}
      <div className={classNames(size === "xss" ? "p-2" : "p-2 lg:p-8")}>
        {image === "plus" ? (
          <div
            className={classNames(
              cardSizesMap[size],
              "bg-primary-500 rounded-2xl flex justify-center items-center"
            )}
          >
            <PlusIcon className="h-20 text-white" />
          </div>
        ) : (
          <img
            src={image}
            alt={title}
            onError={(e) => {
              e.currentTarget.src = "/img/pet-avatar.webp";
            }}
            className={classNames(
              cardSizesMap[size],
              "rounded-2xl object-cover"
            )}
          />
        )}
      </div>
      <p
        className={classNames(
          activeClassMap[active.toString() as keyof typeof activeClassMap].p,
          "font-bold text-center pb-2 lg:pb-4",
          size === "xss"
            ? "text-xs text-balance truncate"
            : "text-sm lg:text-xl"
        )}
      >
        {title}
      </p>
    </div>
  );
}
