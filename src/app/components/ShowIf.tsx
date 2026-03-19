import React from "react";

interface ShowIf {
  children: React.ReactNode;
  show: boolean;
}

export default function ShowIf({ children, show }: ShowIf) {
  if (show) {
    return children;
  }
}
