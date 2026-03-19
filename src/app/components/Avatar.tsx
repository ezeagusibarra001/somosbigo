import { classNames } from "@/utils/app/className";
import { getRandomColor } from "@/utils/app/colors";
import React, { useMemo } from "react";

export default function Avatar({
  image,
  rounded = "full",
}: {
  image?: string | null;
  rounded?: "full" | "md";
}) {
  const roundedMap = {
    full: "rounded-full",
    md: "rounded-md",
  };

  const color = useMemo(() => getRandomColor(), []);

  return (
    <img
      src={image || "/img/bigo-avatar.png"}
      alt="User image"
      className={classNames(
        roundedMap[rounded],
        "w-full h-full bg-no-repeat bg-center bg-cover object-cover"
      )}
      onError={(e) => {
        e.currentTarget.src = "/img/bigo-avatar.png";
      }}
      style={{
        backgroundColor: color,
      }}
    />
  );
}
