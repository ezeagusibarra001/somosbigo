import { Brand, QR } from "@/types/qr.types";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface BrandBanner {
  brand?: Brand | null;
}

export default function BrandBanner({ brand }: BrandBanner) {
  return (
    <div className="flex justify-center gap-8 items-center">
      <Image
        className="w-20 h-20"
        src={"/logos/logo_desc_violeta.png"}
        alt="Logo de SomosBigo"
        width={200}
        height={200}
      />
      {brand?.logo && (
        <>
          <div className="border-l border-background-stroke h-16 w-1"></div>
          <Link
            href={brand.url}
            target="_blank"
            style={{
              backgroundColor: brand.primaryColor,
            }}
            className="p-1 rounded-lg"
          >
            <img
              className="w-16 h-16"
              src={brand.logo}
              alt={`Logo de ${brand.name}`}
              width={200}
              height={200}
            />
          </Link>
        </>
      )}
    </div>
  );
}
