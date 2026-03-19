import { useEffect } from "react";

export const useScrollTo = (position: "top" | "bottom") => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      let scrollPosition;

      switch (position) {
        case "top":
          scrollPosition = 0;
          break;
        case "bottom":
          scrollPosition = document.body.scrollHeight;
          break;
        default:
          scrollPosition = 0; // Default to top if the position is not recognized
      }

      scrollTo({
        top: scrollPosition,
        behavior: "smooth",
      });
    }
  }, [position]);
};
