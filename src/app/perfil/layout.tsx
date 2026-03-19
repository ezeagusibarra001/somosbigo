"use client";
import React from "react";
import { PetProvider } from "../mis-mascotas/context/PetContext";
import { UserContextProvider } from "../auth/context/UserContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <UserContextProvider>
      <PetProvider>{children}</PetProvider>
    </UserContextProvider>
  );
}
