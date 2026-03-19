import React, { useMemo } from "react";

interface Badge {
  text: string;
  color?: "green" | "red";
}

export default function Badge({ text, color = "green" }: Badge) {
  const classesStyles = useMemo(() => {
    const mapClassStyle = {
      green: "bg-green-50 text-green-700 ring-green-600/20",
      red: "bg-red-50 text-red-700 ring-red-600/20",
    };
    return mapClassStyle[color];
  }, [color]);

  return (
    <span
      className={`${classesStyles} inline-flex items-center justify-center rounded-md px-2 py-2 font-medium ring-1 ring-inset`}
    >
      {text}
    </span>
  );
}
