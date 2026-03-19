import Icon from "@/app/components/Icon";
import React, { useEffect, useState } from "react";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";
import { IconName } from "@/types/icon.types";
import { classNames } from "@/utils/app/className";

interface KeeperServiceCard {
  icon: IconName;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}

export default function KeeperServiceCard({
  icon,
  title,
  subtitle,
  children,
  isActive,
  onClick,
}: KeeperServiceCard) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(isActive);
  }, [isActive]);

  return (
    <div>
      <div
        onClick={() => {
          !open && !isActive && onClick();
          setOpen(!open);
        }}
        className="flex w-full justify-between"
      >
        <div className="flex gap-2">
          <button
            onClick={onClick}
            className={classNames(
              isActive ? "border-primary-500" : "border-grey-400",
              "border aspect-square rounded-full h-6 self-center mr-2"
            )}
          >
            {isActive && (
              <div className="m-1 rounded-full bg-primary-500 aspect-square" />
            )}
          </button>
          <div className="flex flex-col mx-2">
            <div className="flex text-primary-800 font-bold">
              <div className="h-8 w-8">
                <Icon name={icon} className="stroke-primary-800" />
              </div>
              <p className="m-2 md:text-2xl">{title}</p>
            </div>
            <p className="text-gray-500 text-left font-regular">{subtitle}</p>
          </div>
        </div>
        <div>
          <ChevronLeftIcon
            className={classNames(
              open ? "-rotate-90" : "rotate-0",
              "aspect-auto h-6 w-6 self-center place-self-end text-primary-800"
            )}
          />
        </div>
      </div>
      <div className="md:ml-12">{open && children}</div>
    </div>
  );
}
