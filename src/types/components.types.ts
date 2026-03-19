export type Color =
  | "violet"
  | "violetdark"
  | "gray"
  | "orange"
  | "black"
  | "green"
  | "red"
  | "white"
  | "dark-red"
  | "light-green";

export type Type = "primary" | "secondary";

export type Size = "normal" | "mini";

export interface MobileNavbarItems {
  buttonStyles: string;
  click?: () => Promise<void>;
  href?: string;
  icon: React.ReactElement;
  name: string;
  show: boolean;
  subElements?: {
    click?: () => Promise<void>;
    href: string;
    name: string;
    show: boolean;
  }[];
}
