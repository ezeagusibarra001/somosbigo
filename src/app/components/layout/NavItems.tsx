import { AuthContext } from "@/context/AuthContext";
import { classNames } from "@/utils/app/className";
import {
  BriefcaseIcon,
  CursorArrowRippleIcon,
  HeartIcon,
  ShareIcon,
  ShoppingBagIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { useContext } from "react";

export default function NavItems() {
  const { userData } = useContext(AuthContext);
  const NAVBAR_ITEMS = [
    {
      text: "Quiero ser cuidador",
      href: "/cuidador",
      icon: <HeartIcon className="w-4 h-4" />,
      show: true,
      mobile: false,
    },
    {
      text: "Ver ordenes públicas",
      href: "/simple-orders",
      icon: <CursorArrowRippleIcon className="w-4 h-4" />,
      show: true,
      mobile: false,
    },
    {
      text: "Servicios",
      href: "/servicios",
      show: false,
    },
    {
      text: "Empresas",
      href: "/empresas",
      icon: <BriefcaseIcon className="w-4 h-4" />,
      show: false,
      mobile: false,
    },
    {
      text: "Tienda",
      icon: <ShoppingBagIcon className="w-4 h-4" />,
      href: "https://tienda.somosbigo.com/",
      show: false,
      mobile: false,
    },
  ];

  return (
    <div className="space-x-4 text-sm flex font-regular">
      {NAVBAR_ITEMS.map(
        (item) =>
          item.show && (
            <Link
              key={item.text}
              href={item.href}
              className={classNames(
                "flex gap-1 items-center hover:text-primary-500",
                item.mobile ? "" : "hidden sm:flex"
              )}
            >
              {item.icon && item.icon}
              {item.text}
            </Link>
          )
      )}
    </div>
  );
}
