import { classNames } from "@/utils/app/className";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";
import React, { useState, useRef, useEffect } from "react";

interface Option {
  label: React.ReactNode;
  onClick: () => void;
  show: boolean;
}

interface FloatingMenu {
  children: React.ReactNode;
  options: Option[];
  noArrow?: boolean;
  stick?: "right" | "left" | "center";
  disabled?: boolean;
  hide?: boolean;
}

export default function FloatingMenu({
  children,
  options,
  noArrow = false,
  stick = "center",
  disabled = false,
  hide = false,
}: FloatingMenu) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isPositionTop, setIsPositionTop] = useState(false); // Para controlar si el menú debe mostrarse arriba o abajo
  const menuRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null); // Referencia para el botón que abre el menú

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuRef]);

  useEffect(() => {
    if (isDropdownOpen && buttonRef.current && menuRef.current) {
      const buttonRect = buttonRef.current.getBoundingClientRect();
      const menuHeight = menuRef.current.offsetHeight;
      const viewportHeight = window.innerHeight;
      if (buttonRect.bottom + menuHeight > viewportHeight - 30) {
        setIsPositionTop(true);
      } else {
        setIsPositionTop(false);
      }
    }
  }, [isDropdownOpen]);

  const stickMap = {
    left: "-right-full",
    right: "right-0",
    center: "",
  };

  return (
    !hide && (
      <div className="relative">
        <button
          ref={buttonRef}
          className="p-2 flex items-center gap-2 relative w-fit cursor-pointer"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          {children}
          {!noArrow && !disabled && (
            <ChevronLeftIcon
              className={`h-6 w-6 text-primary-800 transition-transform ${
                isDropdownOpen ? "rotate-[-90deg]" : ""
              }`}
            />
          )}
        </button>
        {isDropdownOpen && !disabled && (
          <div
            ref={menuRef}
            className={classNames(
              stickMap[stick],
              "shadow-xl absolute text-left flex flex-col bg-white min-w-full z-40 rounded-md",
              isPositionTop
                ? "bottom-full top-auto mb-2"
                : "top-full mt-2 bottom-auto" // Controla si el menú se despliega hacia arriba o hacia abajo
            )}
          >
            {options
              .filter((o) => !!o.show)
              .map((o, index) => (
                <div
                  key={index}
                  className="p-3 cursor-pointer hover:bg-gray-200 font-regular rounded-md"
                  onClick={() => {
                    o.onClick();
                    setIsDropdownOpen(false);
                  }}
                >
                  {o.label}
                </div>
              ))}
          </div>
        )}
      </div>
    )
  );
}
