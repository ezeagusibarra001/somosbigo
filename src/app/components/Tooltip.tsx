import { SERVICE_FEE_PERCENTAGE } from "@/utils/app/orders";
import React, { useEffect, useMemo, useState } from "react";
import { Tooltip as ReactTooltip } from "react-tooltip";

interface Tooltip {
  children: React.ReactNode;
  variant?: "sb-comission";
  text?: React.ReactNode;
  place?:
    | "top"
    | "left"
    | "right"
    | "bottom"
    | "top-start"
    | "top-end"
    | "left-start"
    | "left-end"
    | "right-start"
    | "right-end"
    | "bottom-start"
    | "bottom-end";
}

const generateRandomId = () => {
  return `tooltip-${Math.random().toString(36).slice(2, 9)}`;
};

export default function Tooltip({
  children,
  text,
  variant,
  place = "right-end",
}: Tooltip) {
  const tooltipId = useMemo(() => {
    return generateRandomId();
  }, []);

  const MESSAGES = {
    "sb-comission": (
      <button className="w-56 text-xs">
        <span className="font-bold text-primary-500">SomosBigo</span> cobra un{" "}
        {SERVICE_FEE_PERCENTAGE}% del total del servicio como comisión para
        mantener y mejorar nuestros servicios.
      </button>
    ),
  };

  return (
    <>
      <a id={tooltipId}>{children}</a>
      <ReactTooltip
        opacity={1}
        place={place}
        anchorSelect={`#${tooltipId}`}
        clickable
        className="font-regular shadow-2xl"
        style={{
          backgroundColor: "#fff",
          color: "#1E1E1E",
          opacity: 1,
          width: "fit-content",
        }}
      >
        {!!variant ? MESSAGES[variant] : text}
      </ReactTooltip>
    </>
  );
}
