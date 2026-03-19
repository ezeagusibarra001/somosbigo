import { Opinion } from "@/types/api.types";

export const calculateAverageScore = (
  opinions: Opinion[] | undefined
): number | string => {
  if (opinions) {
    if (opinions.length === 0) {
      return "No tiene";
    }

    const totalStars = opinions.reduce(
      (acc, opinion) => acc + opinion.stars,
      0
    );
    const averageScore = totalStars / opinions.length;

    return averageScore.toFixed(1);
  }
  return "No tiene";
};
