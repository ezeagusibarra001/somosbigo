import { sizeStyles } from "@/constants/Components";
import { Color, Size, Type } from "@/types/components.types";
import { classNames } from "@/utils/app/className";
import { ArrowPathIcon } from "@heroicons/react/24/outline";
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
  variant?: Type;
  size?: Size;
  sufixIcon?: React.ReactNode;
  color?: Color;
  isLoading?: boolean;
  active?: boolean;
}

export default function Button({
  text,
  variant = "primary",
  size = "normal",
  sufixIcon,
  color = "violet",
  isLoading = false,
  active,
  ...props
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
    secondary: colorSecondaryStyles[color],
  };

  return (
    <button
      className={classNames(
        typeStyles[variant],
        sizeStyles[size],
        active !== undefined && (active ? "opacity-100" : "opacity-75"),
        variant === "secondary" && "border",
        "w-full flex items-center justify-center font-regular gap-2 rounded-md hover:opacity-90 disabled:bg-grey-200 disabled:border-none disabled:text-white disabled:hover:opacity-100"
      )}
      {...props}
    >
      {isLoading ? (
        <ArrowPathIcon
          className={classNames(
            "animate-spin h-6 w-6",
            props.disabled ? "" : typeStyles[variant]
          )}
        />
      ) : (
        <span className="px-2 font-medium">{text}</span>
      )}
      {sufixIcon}
    </button>
  );
}
