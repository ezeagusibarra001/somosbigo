"use client";
import React from "react";
import { PetProvider } from "@/app/mis-mascotas/context/PetContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PetProvider>{children}</PetProvider>;
}
