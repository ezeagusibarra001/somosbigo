"use client";
import React from "react";
import { UserContextProvider } from "./context/UserContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <UserContextProvider>{children}</UserContextProvider>;
}
