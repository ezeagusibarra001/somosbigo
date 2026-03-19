import React, { ReactNode } from "react";
import { Disclosure } from "@headlessui/react";
import { ChevronUpIcon } from "@heroicons/react/24/outline";
import { classNames } from "@/utils/app/className";

interface Props {
  buttonComponent: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function Accordion({
  className,
  buttonComponent,
  children,
}: Props) {
  return (
    <Disclosure
      as="div"
      className={classNames(
        "bg-white border md:border-none border-background-stroke rounded-lg",
        className
      )}
    >
      {({ open }) => (
        <>
          <dt className="text-lg">
            <Disclosure.Button className="relative text-left w-full flex justify-between items-center">
              {buttonComponent}
              <div className="flex items-center justify-center absolute right-4 top-1/2 transform -translate-y-1/2">
                <ChevronUpIcon
                  className={classNames(open ? "rotate-180" : "", "w-5 h-5")}
                />
              </div>
            </Disclosure.Button>
          </dt>
          <Disclosure.Panel as="dd" className="flex flex-col gap-2">
            {children}
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  );
}
