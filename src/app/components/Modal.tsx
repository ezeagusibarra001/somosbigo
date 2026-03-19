import { Fragment, useRef } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { classNames } from "@/utils/app/className";
import { XMarkIcon } from "@heroicons/react/24/outline";

interface Modal {
  open: boolean;
  setOpen: (value: boolean) => void;
  children: React.ReactNode;
  noButton?: boolean;
  width?: "lg" | "xl" | "2xl" | "3xl";
}

export default function Modal({
  open,
  setOpen,
  children,
  noButton,
  width = "lg",
}: Modal) {
  const cancelButtonRef = useRef(null);

  const widthMap = {
    lg: "sm:max-w-lg",
    xl: "sm:max-w-xl",
    "2xl": "sm:max-w-2xl",
    "3xl": "sm:max-w-3xl",
  };

  const closeModal = () => {
    if (!noButton) {
      setOpen(false);
    }
  };

  return (
    <Transition.Root show={open} as={Fragment}>
      <div className="fixed inset-0 overflow-y-auto z-50">
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <Dialog
            as="div"
            className="fixed inset-0 overflow-y-auto z-50"
            initialFocus={cancelButtonRef}
            onClose={() => {}}
          >
            <div className="flex items-center justify-center min-h-screen">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <div
                  className={classNames(
                    widthMap[width],
                    "bg-white relative rounded-lg overflow-hidden shadow-xl transform transition-all  w-full p-4"
                  )}
                >
                  <button
                    onClick={() => setOpen(false)}
                    className="absolute top-4 right-4"
                  >
                    <XMarkIcon className="text-grey-400 w-6 h-6" />
                  </button>
                  <div>{children}</div>
                  {!noButton && (
                    <div className="px-4 py-3 sm:flex sm:flex-row-reverse">
                      <button
                        className="w-full sm:w-auto inline-flex justify-center rounded-md shadow-sm px-4 py-2 border border-primary-500 text-primary-500 font-medium"
                        onClick={closeModal}
                        ref={cancelButtonRef}
                      >
                        Cerrar
                      </button>
                    </div>
                  )}
                </div>
              </Transition.Child>
            </div>
          </Dialog>
        </Transition.Child>
        <div className="fixed inset-0 z-40 bg-black opacity-50"></div>
      </div>
    </Transition.Root>
  );
}
