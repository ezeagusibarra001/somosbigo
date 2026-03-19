import {
  HeartIcon,
  ChatBubbleBottomCenterTextIcon,
  ArrowLeftEndOnRectangleIcon,
  UserIcon,
  ArrowRightStartOnRectangleIcon,
  ShareIcon,
  WalletIcon,
  CursorArrowRippleIcon,
  CalendarIcon,
} from "@heroicons/react/24/solid";
import Link from "next/link";
import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/context/AuthContext";
import { MobileNavbarItems } from "@/types/components.types";
import Icon from "@/app/components/Icon";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
const ITEM_STYLES = {
  primary: "bg-primary-500 text-white",
  primaryWithRadius: "bg-primary-500 text-white rounded-br-2xl",
  secondary: "bg-white text-gray-900", // Using gray instead of black for softer contrast
  secondaryWithRadius: "bg-white text-gray-900 rounded-b-2xl",
  logout: "bg-white text-red-500", // Specifically for "Cerrar Sesión"
  logoutWithRadius: "bg-white text-red-500 rounded-b-2xl",
};

export const Mobileitems = () => {
  const router = useRouter();
  const { userData, logout } = useContext(AuthContext);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/auth");
    } catch (error: any) {
      console.error(error);
    }
  };

  const toggleSubElements = (itemName: string) => {
    setExpandedItems((prevState) =>
      prevState.includes(itemName)
        ? prevState.filter((name) => name !== itemName)
        : [...prevState, itemName]
    );
  };

  const MOBILE_ITEMS: MobileNavbarItems[] = [
    {
      name: "Quiero ser cuidador",
      href: "/cuidador",
      icon: <HeartIcon className="w-4 h-4 fill-white" />,
      show: true,
      buttonStyles: ITEM_STYLES.primary,
    },
    {
      name: "Chats",
      icon: (
        <ChatBubbleBottomCenterTextIcon className="w-4 h-4 fill-primary-800" />
      ),
      href: "/chats",
      show: !!userData,
      buttonStyles: ITEM_STYLES.secondary,
    },
    {
      name: "Ver ordenes públicas",
      href: "/simple-orders",
      icon: <CursorArrowRippleIcon className="w-4 h-4 fill-primary-800" />,
      show: true,
      buttonStyles: ITEM_STYLES.secondary,
    },
    {
      name: "Editar perfil",
      icon: <UserIcon className="w-4 h-4 fill-primary-800" />,
      href: "/perfil",
      show: !!userData,
      buttonStyles: ITEM_STYLES.secondary,
    },
    {
      name: "Mi billetera",
      icon: <WalletIcon className="w-4 h-4 fill-primary-800" />,
      href: "/wallet",
      show: !!userData && !!userData?.keeper && userData?.keeper.isVisible,
      buttonStyles: ITEM_STYLES.secondary,
    },
    {
      name: "Compartir perfil de cuidador",
      icon: <ShareIcon className="w-4 h-4 fill-primary-800" />,
      href: "/cuidador/tag",
      show: !!userData && !!userData?.keeper,
      buttonStyles: ITEM_STYLES.secondary,
    },
    {
      name: "Calendario",
      icon: <CalendarIcon className="w-4 h-4 fill-primary-800" />,
      href: "/agenda",
      show: !!userData && !!userData?.keeper,
      buttonStyles: ITEM_STYLES.secondary,
    },
    {
      name: "Mis mascotas",
      icon: <Icon name="petFootprint" className="w-4 h-4 fill-primary-800" />,
      href: "/mis-mascotas",
      show: !!userData,
      buttonStyles: ITEM_STYLES.secondary,
    },
    {
      name: "Cerrar Sesión",
      click: handleLogout,
      icon: userData ? (
        <ArrowLeftEndOnRectangleIcon className="w-4 h-4" />
      ) : (
        <UserIcon className="w-4 h-4 fill-primary-800" />
      ),
      show: !!userData,
      buttonStyles: userData ? ITEM_STYLES.logoutWithRadius : "",
    },
  ];

  return (
    <div className="bg-white h-auto z-40 absolute top-full left-0 w-full rounded-b-2xl font-regular shadow-xl">
      <div className="relative flex flex-col">
        {MOBILE_ITEMS.filter((nav) => nav.show).map((item) => (
          <div key={item.name} className={item.buttonStyles}>
            <div>
              {item.href ? (
                <Link href={item.href} className="block text-sm">
                  <div className="items-center flex gap-2 p-4">
                    {item.icon}
                    <span className="text-sm">{item.name}</span>
                  </div>
                </Link>
              ) : (
                <div className="flex gap-2 p-4 items-center">
                  {item.icon}
                  <button
                    onClick={() => {
                      item.subElements
                        ? toggleSubElements(item.name)
                        : item.click?.();
                    }}
                    className="block text-sm w-full text-left"
                  >
                    {item.name}
                  </button>
                  {item?.subElements && (
                    <ChevronDownIcon
                      onClick={() => toggleSubElements(item.name)}
                      className={`h-5 w-5 ml-auto transition-transform ${
                        expandedItems.includes(item.name) ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </div>
              )}
            </div>
            {/* Render sub-elements if expanded */}
            {expandedItems.includes(item.name) &&
              item.subElements
                ?.filter((se) => se.show)
                ?.map((subItem, idx) => (
                  <div key={idx} className="pl-8 pr-4 py-2 text-sm">
                    <Link
                      href={subItem.href}
                      className="block text-sm text-gray-700 hover:text-primary-500"
                    >
                      {subItem.name}
                    </Link>
                  </div>
                ))}
          </div>
        ))}
        {!userData && (
          <Link
            href="/auth"
            className="flex gap-2 p-4 text-sm text-gray-700 hover:text-primary-500"
          >
            <ArrowRightStartOnRectangleIcon className="w-4 h-4" /> Ingresar
          </Link>
        )}
      </div>
    </div>
  );
};
