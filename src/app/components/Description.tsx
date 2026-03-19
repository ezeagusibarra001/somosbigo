import React from "react";

export default function Description({ text }: { text?: string }) {
  const paragraphs = text?.split("\n");

  return (
    <div className="flex flex-col gap-1">
      {paragraphs?.map((paragraph, index) => (
        <p className="text-primary-800 text-sm" key={index}>
          {paragraph}
        </p>
      ))}
    </div>
  );
}
