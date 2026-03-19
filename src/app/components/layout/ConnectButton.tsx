import { Fragment, useContext, useEffect, useState } from "react";
import { AuthContext } from "@/context/AuthContext";
import Link from "next/link";
import { Menu, Transition } from "@headlessui/react";
import {
  ArrowRightStartOnRectangleIcon,
  UserIcon,
  ShareIcon,
  UserCircleIcon,
  WalletIcon,
  ChatBubbleBottomCenterTextIcon,
  CalendarIcon,
} from "@heroicons/react/24/solid";
import { useRouter } from "next/navigation";
import { classNames } from "@/utils/app/className";
import Avatar from "../Avatar";
import { ChevronLeftIcon, ChevronDownIcon } from "@heroicons/react/20/solid";
import Icon from "@/app/components/Icon";
import UserSkeleton from "./UserSkeleton";
import { ArrowLeftEndOnRectangleIcon } from "@heroicons/react/24/outline";

const ConnectButton = () => {
  const router = useRouter();
  const { logout, userData, authenticated } = useContext(AuthContext);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [photoURL, setPhotoURL] = useState(null);

  useEffect(() => {
    setPhotoURL(() => userData?.photoUrl as any);
  }, [userData]);

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/auth");
    } catch (error: any) {
      console.error(error);
    }
  };

  const toggleSubElements = (itemName: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setExpandedItems((prevState) =>
      prevState.includes(itemName)
        ? prevState.filter((name) => name !== itemName)
        : [...prevState, itemName]
    );
  };

  type DesktopItem = {
    name: string;
    icon: JSX.Element;
    href?: string;
    show: boolean;
    click?: () => Promise<void>;
    subElements?: { name: string; href: string; show: boolean }[];
  };

  const DESKTOP_ITEMS: DesktopItem[] = [
    {
      name: "Chats",
      icon: (
        <ChatBubbleBottomCenterTextIcon className="w-4 h-4 fill-primary-800" />
      ),
      href: "/chats",
      show: !!userData,
    },
    {
      name: "Mi billetera",
      icon: <WalletIcon className="w-4 h-4 fill-primary-800" />,
      href: "/wallet",
      show: !!userData && !!userData?.keeper && userData?.keeper.isVisible,
    },
    {
      name: "Compartir perfil",
      icon: <ShareIcon className="w-4 h-4 fill-primary-800" />,
      href: "/cuidador/tag",
      show: !!userData && !!userData?.keeper,
    },
    {
      name: "Calendario",
      icon: <CalendarIcon className="w-4 h-4 fill-primary-800" />,
      href: "/agenda",
      show: !!userData && !!userData?.keeper,
    },
    {
      name: "Mis mascotas",
      icon: <Icon name="petFootprint" className="w-4 h-4 fill-primary-800" />,
      href: "/mis-mascotas",
      show: !!userData,
    },
    {
      name: "Editar perfil",
      icon: <UserIcon className="w-4 h-4 fill-primary-800" />,
      href: "/perfil",
      show: !!userData,
    },
    {
      name: "Cerrar Sesión",
      click: handleLogout,
      icon: (
        <ArrowLeftEndOnRectangleIcon className="w-4 h-4 stroke-primary-800" />
      ),
      show: true,
    },
  ];

  return (
    <div className="rounded-md items-center justify-center w-full">
      {!userData && !authenticated && (
        <div className="flex gap-4 font-regular">
          <Link
            className="flex items-center justify-center gap-1 group"
            href="/auth"
          >
            <ArrowRightStartOnRectangleIcon className="w-4 h-4 group-hover:text-primary-500" />
            <p className="sm:text-sm text-black group-hover:text-primary-500">
              Ingresar
            </p>
          </Link>
        </div>
      )}
      <UserSkeleton loading={!userData && authenticated}>
        {userData && (
          <Menu as="div" className="relative ml-3">
            <div>
              <Menu.Button className="relative flex max-w-xs items-center rounded-full text-base gap-2">
                <span className="sr-only">Open user menu</span>
                {!photoURL ? (
                  <UserCircleIcon className="hidden sm:block h-10 w-10 text-primary-800" />
                ) : (
                  <div className="h-10 w-10">
                    <Avatar image={photoURL} />
                  </div>
                )}
                <div className="flex items-center">
                  {userData && (
                    <p className="text-sm font-regular">
                      {userData?.firstName || ""}
                    </p>
                  )}
                  <ChevronLeftIcon className="h-5 w-5 cursor-pointer" />
                </div>
              </Menu.Button>
            </div>
            <Transition
              as={Fragment}
              enter="transition ease-out duration-100"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <Menu.Items className="absolute z-50 mt-4 w-56 right-0 rounded-b-2xl bg-white shadow-2xl font-regular">
                {DESKTOP_ITEMS.filter((nav) => nav.show).map((item) => (
                  <div key={item.name}>
                    <Menu.Item>
                      {({ active }) =>
                        item.href ? (
                          <Link
                            href={item.href}
                            className={classNames(
                              active ? "text-primary-500" : "",
                              "block px-4 py-2 text-sm text-black"
                            )}
                          >
                            <div className="flex gap-2 items-center">
                              {item.icon}
                              <span>{item.name}</span>
                            </div>
                          </Link>
                        ) : (
                          <button
                            onClick={(e) =>
                              item.subElements
                                ? toggleSubElements(item.name, e)
                                : item.click?.()
                            }
                            className={classNames(
                              active ? "text-primary-500" : "",
                              "block px-4 py-2 text-sm text-black w-full text-left"
                            )}
                          >
                            <div className="flex gap-2 items-center">
                              {item.icon}
                              <span>{item.name}</span>
                              {item.subElements && (
                                <ChevronDownIcon
                                  className={`h-5 w-5 ml-auto transition-transform ${
                                    expandedItems.includes(item.name)
                                      ? "rotate-180"
                                      : ""
                                  }`}
                                />
                              )}
                            </div>
                          </button>
                        )
                      }
                    </Menu.Item>
                    {expandedItems.includes(item.name) &&
                      item.subElements
                        ?.filter((se) => se.show)
                        ?.map((subItem, idx) => (
                          <Menu.Item key={idx}>
                            {({ active }) => (
                              <Link
                                href={subItem.href}
                                className={classNames(
                                  active ? "text-primary-500" : "",
                                  "block px-8 py-1 text-sm text-black w-full text-left"
                                )}
                              >
                                {subItem.name}
                              </Link>
                            )}
                          </Menu.Item>
                        ))}
                  </div>
                ))}
              </Menu.Items>
            </Transition>
          </Menu>
        )}
      </UserSkeleton>
    </div>
  );
};

export default ConnectButton;
