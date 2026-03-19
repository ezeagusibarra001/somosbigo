"use client";
import { DOMAINS, ENV, Locale } from "@/constants/Global";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect } from "react";

interface LocaleGuard {
  children: React.ReactNode;
  locale: string;
}

export default function LocaleGuard({ children, locale }: LocaleGuard) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const country = searchParams.get("country");
  const SHOULD_REDIRECT = locale === "global" && !!country;

  const handleRedirect = (c: "ar" | "mx") => {
    const domains = {
      ar: DOMAINS[ENV].ar + pathname,
      mx: DOMAINS[ENV].mx + pathname,
    };
    router.push(domains[c]);
  };

  useEffect(() => {
    if (SHOULD_REDIRECT) {
      handleRedirect(country as "ar" | "mx");
    }
  }, [locale, pathname, router, country]);

  return <>{children}</>;
}
