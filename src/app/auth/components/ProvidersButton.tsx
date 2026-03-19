import React from "react";
import Image from "next/image";
import googleLogo from "@/../public/google-icon.svg";
import instagramLogo from "@/../public/instagram-icon.svg";
import facebookLogo from "@/../public/facebook-icon.svg";

export type Provider = "google" | "instagram" | "facebook";
interface ProvidersButton {
  provider: Provider;
  onClick: (provider: Provider) => void;
}

export default function ProvidersButton({
  provider,
  onClick,
}: ProvidersButton) {
  const PROVIDER_MAP = {
    google: {
      logo: googleLogo,
      text: "Google",
    },
    instagram: {
      logo: instagramLogo,
      text: "Instagram",
    },
    facebook: {
      logo: facebookLogo,
      text: "Facebook",
    },
  };

  return (
    <button
      onClick={() => onClick(provider)}
      className="w-full bg-white border border-primary-500 rounded-md py-1.5 flex justify-center gap-3 items-center"
    >
      <Image
        src={PROVIDER_MAP[provider].logo}
        alt={PROVIDER_MAP[provider].text}
        width={30}
        height={30}
        className="bg-white p-1"
      />
      <p className="text-primary-500">
        Continuar con {PROVIDER_MAP[provider].text}
      </p>
    </button>
  );
}
