import { Block, BlocksRenderer } from "@/app/components/cms/BlocksRenderer";
import { classNames } from "@/utils/app/className";
import { Disclosure } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

interface Option {
  question: string;
  answer: Block[];
}

interface Props {
  title: string;
  options: Option[];
}

export default function Accordion({ title, options }: Props) {
  return (
    <div className="bg-gray-50">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-center capitalize text-4xl font-bold text-primary-800">
            {title}
          </h2>
          <dl className="mt-6 space-y-6 divide-y divide-gray-200">
            {options?.map((faq) => (
              <Disclosure as="div" key={faq.question} className="pt-6">
                {({ open }) => (
                  <>
                    <dt className="text-lg">
                      <Disclosure.Button className="text-left w-full flex justify-between items-start text-gray-400">
                        <span className="font-medium text-gray-900">
                          {faq.question}
                        </span>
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
                      className="mt-2 pr-12 flex flex-col gap-2"
                    >
                      <BlocksRenderer content={faq.answer} />
                    </Disclosure.Panel>
                  </>
                )}
              </Disclosure>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
