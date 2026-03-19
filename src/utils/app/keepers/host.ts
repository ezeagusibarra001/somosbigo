import { SERVICES } from "@/constants/Services";

export const getActivity = (activity: keyof typeof SERVICES) => {
  const activityMap = {
    alojamiento: "noches",
    "visitas-en-casa": "visitas",
    paseos: "paseos",
    "guarderia-de-dia": "dias",
  };
  return activityMap[activity];
};

export const randomNumberRating = () => {
  const randNum = Math.random() + 4;
  return parseFloat(randNum.toFixed(1));
};

export const randomNumberServices = () => {
  const min = 90;
  const max = 200;
  const randNum = Math.random() * (max - min) + min;
  return Math.round(randNum);
};
