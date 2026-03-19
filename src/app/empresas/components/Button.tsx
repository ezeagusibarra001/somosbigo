"use client";

import Connect from "@/app/components/Connect";
import React from "react";

interface Props {
  linkTo: string;
  text: string;
  onClick?: () => void;
}

const Button = ({ linkTo, text, onClick }: Props) => {
  return (
    <div className="w-full font-regular max-w-[400px] m-auto" onClick={onClick}>
      <Connect text={text} href={linkTo} target="_self" color="violetdark" />
    </div>
  );
};

export default Button;
