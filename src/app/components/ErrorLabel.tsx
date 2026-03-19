import React from "react";

interface ErrorLabel {
  errorMessage: string;
  showErrorMessage: boolean;
}

export default function ErrorLabel({
  errorMessage,
  showErrorMessage,
}: ErrorLabel) {
  if (showErrorMessage)
    return <p className="text-red-500 text-xs">{errorMessage}</p>;
}
