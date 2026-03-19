import React from "react";
import Image from "next/image";
import Button from "@/app/empresas/components/Button";

interface Props {
  image?: string;
  number?: string;
  title: string;
  description: string;
  button?: string;
  hasShadow?: boolean;
}

export default function InfoCard({
  image,
  number,
  title,
  description,
  button,
  hasShadow = true,
}: Props) {
  const makeTextViolet = (text: string) => {
    return text.replace(
      /SomosBigo/g,
      '<span class="text-primary-800">SomosBigo</span>'
    );
  };
  return (
    <div
      className="bg-white rounded-2xl h-full"
      style={
        hasShadow ? { boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.4)" } : {}
      }
    >
      <div className="flex flex-col p-6 items-center text-center">
        {image && (
          <Image
            src={image}
            alt="shape"
            className="max-w-full"
            width={30}
            height={30}
          />
        )}
        <div className="text-3xl font-bold mb-4 text-primary-500">{number}</div>
        <div>
          <div className="text-2xl font-semibold font-regular mb-4">
            {title}
          </div>
          <div
            className="font-light mb-4"
            dangerouslySetInnerHTML={{ __html: makeTextViolet(description) }}
          ></div>
        </div>

        {button && <Button text={button} linkTo="/" />}
      </div>
    </div>
  );
}
