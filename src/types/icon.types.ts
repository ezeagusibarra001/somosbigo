export const IconNames = [
  "logo",
  "cucha",
  "aDomicilio",
  "sunDog",
  "walkingDog",
  "dog",
  "cat",
  "petFootprint",
  "casaConParque",
  "departamento",
  "casa",
  "medal",
  "caca",
  "wpp",
  "whatsapp",
  "paw",
  "cat-pet",
  "sm-dog",
  "md-dog",
  "lg-dog",
  "xl-dog",
  "solidPaw",
  "bills",
  "spinner",
  "expired",
  "interview",
  "green-tick",
] as const;

export type IconName = (typeof IconNames)[number];

export type IconProps = {
  name: IconName;
  className?: string;
};
