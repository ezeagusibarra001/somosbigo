import { classNames } from "@/utils/app/className";
import { Disclosure } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { ReactNode } from "react";

interface CardAccordion {
  children: ReactNode;
  text: string;
  icon: ReactNode;
}

export default function CardAccordion({ children, text, icon }: CardAccordion) {
  return (
    <div className="bg-white p-4 border rounded-lg mt-4">
      <div className="max-w-3xl mx-auto">
        <dl className="space-y-6 divide-y divide-gray-200">
          <Disclosure as="div" defaultOpen>
            {({ open }) => (
              <>
                <dt className="text-lg">
                  <Disclosure.Button className="text-left w-full flex justify-between items-start text-gray-400">
                    <div className="text-primary-800 flex items-center">
                      <div className="w-8 h-8">{icon}</div>
                      <p className="font-regular ">{text}</p>
                    </div>
                    <span className="ml-6 h-7 flex items-center">
                      <ChevronDownIcon
                        className={classNames(
                          open ? "-rotate-180" : "rotate-0",
                          "h-6 w-6 transform"
                        )}
                        aria-hidden="true"
                      />
                    </span>
                  </Disclosure.Button>
                </dt>
                <Disclosure.Panel
                  as="dd"
                  className="mt-2 justify-center items-center flex flex-col gap-2"
                >
                  {children}
                </Disclosure.Panel>
              </>
            )}
          </Disclosure>
        </dl>
      </div>
    </div>
  );
}
