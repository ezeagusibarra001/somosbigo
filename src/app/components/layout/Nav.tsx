"use client";
import { AuthContext } from "@/context/AuthContext";
import { useDisableBodyScroll } from "@/hooks/useDisableBodyScroll";
import { useIsMobile } from "@/hooks/useIsMobile";
import {
  Bars3Icon,
  BellIcon,
  ChevronLeftIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useContext, useEffect, useMemo, useState } from "react";
import NavItems from "./NavItems";
import Avatar from "../Avatar";
import ConnectButton from "@/app/components/layout/ConnectButton";
import { Mobileitems } from "@/app/components/layout/MobileItems";

export default function Nav() {
  const { userData, unreadNotifications } = useContext(AuthContext);
  const { back, push } = useRouter();
  const pathname = usePathname();
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const isMobile = useIsMobile();
  const [photoURL, setPhotoURL] = useState(null);

  useDisableBodyScroll(isDrawerOpen);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    setPhotoURL(() => userData?.photoUrl as any);
  }, [userData]);

  return (
    <header
      style={{
        boxShadow: "0px -10px 20px rgba(50, 50, 50, 0.5)",
      }}
      className="fixed z-40 bg-white top-0 left-0 w-full h-20 flex justify-between px-3 sm:px-6 items-center"
    >
      {pathname !== "/" && (
        <button onClick={back} className="sm:hidden flex items-center">
          <ChevronLeftIcon className="w-6 h-6 text-grey" />
          {/* <p className="text-grey text-sm">Volver</p> */}
        </button>
      )}
      <div className="flex gap-2 sm:gap-4 items-center">
        <Link href="/">
          <div className="bg-contain w-16 h-16 md:h-20 md:w-20 bg-[url(/logos/logo_desc_violeta.png)]"></div>
        </Link>
        <NavItems />
      </div>
      <div className="md:flex gap-2 hidden items-center">
        {userData && (
          <button className="relative" onClick={() => push("/notificaciones")}>
            <BellIcon className="w-8 h-8" />
            {unreadNotifications > 0 && (
              <span className="bg-red flex justify-center items-center rounded-full text-white p-1.5 w-6 h-6 text-xs absolute -right-2 -top-3">
                {unreadNotifications}
              </span>
            )}
          </button>
        )}
        <ConnectButton />
      </div>
      {!userData && (
        <Bars3Icon
          className="flex md:hidden w-6 h-6 cursor-pointer"
          onClick={() => setDrawerOpen(!isDrawerOpen)}
        />
      )}
      {/* <UserSkeleton loading={isMobile && !userData}> */}
      {isMobile && userData && (
        <div className="flex gap-4 md:hidden">
          <button className="relative" onClick={() => push("/notificaciones")}>
            <BellIcon className="w-8 h-8" />
            {unreadNotifications > 0 && (
              <span className="bg-red flex justify-center items-center rounded-full text-white p-1.5 w-6 h-6 text-xs absolute -right-2 -top-2">
                {unreadNotifications}
              </span>
            )}
          </button>
          <div className="flex items-center gap-2">
            <div
              className="h-10 w-10"
              onClick={() => setDrawerOpen(!isDrawerOpen)}
            >
              <Avatar image={photoURL} />
            </div>

            <div>
              <ChevronLeftIcon
                className={`h-5 w-5 cursor-pointer transition-transform ${
                  isDrawerOpen ? "rotate-[-90deg]" : ""
                }`}
                onClick={() => setDrawerOpen(!isDrawerOpen)}
              />
            </div>
          </div>
        </div>
      )}
      {/* </UserSkeleton> */}
      {isDrawerOpen && isMobile && <Mobileitems />}
    </header>
  );
}
