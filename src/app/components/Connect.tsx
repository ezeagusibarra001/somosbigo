import { ArrowPathIcon } from "@heroicons/react/24/outline";
import React from "react";
import Link from "next/link";
import { sizeStyles } from "@/constants/Components";
import { Color, Size, Type } from "@/types/components.types";
import { classNames } from "@/utils/app/className";

type ButtonProps = {
  text: string;
  href: string;
  type?: Type;
  size?: Size;
  color?: Color;
  isLoading?: boolean;
  target?: string;
};

export default function Connect({
  text,
  href,
  type = "primary",
  size = "normal",
  color = "violet",
  isLoading = false,
  target = "_blank",
}: ButtonProps) {
  const colorPrimaryStyles = {
    violet: "bg-primary-500 text-white",
    violetdark: "bg-primary-800 text-white",
    orange: "bg-orange text-white",
    gray: "bg-grey text-white",
    black: "bg-black text-white",
    red: "bg-red-500 text-white",
    white: "bg-white text-primary-800",
    green: "bg-supporting-5 text-white",
    "dark-red": "bg-supporting-3 text-white",
    "light-green": "bg-supporting-4 text-white",
  };

  const colorSecondaryStyles = {
    violet: "border-primary-500 text-primary-500",
    violetdark: "border-primary-800 text-primary-800",
    orange: "border-orange text-orange",
    gray: "border-grey text-grey",
    black: "border-black text-black",
    red: "border-red-500 text-red-500",
    white: "bg-white text-primary-800",
    green: "border-supporting-5 text-supporting-5",
    "dark-red": "border-supporting-3 text-supporting-3",
    "light-green": "border-supporting-4 text-supporting-4",
  };
  const typeStyles = {
    primary: colorPrimaryStyles[color],
    secondary: `border ${colorSecondaryStyles[color]}`,
  };

  return (
    <Link
      href={href}
      target={target}
      className={classNames(
        typeStyles[type],
        sizeStyles[size],
        "w-full flex text-center items-center justify-center gap-2 font-regular rounded-md font-normal disabled:opacity-75 disabled:bg-grey disabled:border-grey disabled:text-white"
      )}
    >
      {isLoading ? (
        <ArrowPathIcon
          className={`animate-spin h-6 w-6  ${typeStyles[type]}`}
        />
      ) : (
        text
      )}
    </Link>
  );
}
