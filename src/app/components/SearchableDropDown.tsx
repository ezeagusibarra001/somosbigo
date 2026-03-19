import { useEffect, useMemo, useRef, useState } from "react";
import { CheckIcon, ChevronUpDownIcon } from "@heroicons/react/20/solid";
import { Combobox } from "@headlessui/react";
import { DropdownProps } from "@/types/global.types";
import { classNames } from "@/utils/app/className";

export default function SearchableDropDown({
  options,
  onChange,
  placeholder = "Seleccionar uno",
  value,
  rounded = "all",
  error,
}: DropdownProps) {
  const [query, setQuery] = useState("");
  const [selectedValue, setSelectedValue] = useState<
    string | null | undefined | number
  >(value);

  const buttonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setSelectedValue(value);
  }, [value]);

  const roundedClass = useMemo(() => {
    const roundedAux = {
      all: "rounded-full",
      md: "rounded-md",
      left: "rounded-full sm:rounded-none sm:rounded-l-full",
      right: "rounded-full sm:rounded-none sm:rounded-r-full",
      none: "rounded-full sm:rounded-none",
    };
    return roundedAux[rounded];
  }, [rounded]);

  const normalizeString = (str: string) => {
    return str
      .normalize("NFD") // Normaliza tildes
      .replace(/[\u0300-\u036f]/g, "") // Elimina diacríticos
      .replace(/\s+/g, " ") // Reemplaza múltiples espacios por uno solo
      .trim() // Elimina espacios en blanco al inicio y al final
      .toLowerCase(); // Convierte a minúsculas
  };

  const filteredOptions =
    query === ""
      ? options
      : options.filter((option) => {
          return normalizeString(option.label).includes(normalizeString(query));
        });

  return (
    <Combobox
      as="div"
      value={selectedValue}
      onChange={(option: any) => {
        setSelectedValue(option.label);
        onChange(option.value);
      }}
    >
      <div className="relative">
        <Combobox.Input
          autoComplete="off"
          onClick={(e) => {
            if (buttonRef.current) {
              buttonRef.current.click();
            }
          }}
          placeholder={placeholder}
          className={`w-full rounded-full cursor-pointer border-0 bg-white py-2 pl-3 pr-10 text-primary-500 shadow-sm ring-1 ring-inset ring-grey focus:ring-inset ${roundedClass}`}
          onChange={(event) => setQuery(event.target.value)}
          displayValue={() => selectedValue as string}
        />
        <ChevronUpDownIcon
          className="absolute right-2 top-2 w-6 h-6 pointer-events-none"
          aria-hidden="true"
        />
        <Combobox.Button
          ref={buttonRef}
          className="absolute invisible inset-y-0 right-0 flex items-center rounded-r-md px-2 focus:outline-none"
        ></Combobox.Button>

        {filteredOptions.length > 0 && (
          <Combobox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
            {filteredOptions.map((option) => (
              <Combobox.Option
                key={option.value}
                value={option}
                className={({ active }) =>
                  classNames(
                    "relative cursor-default select-none py-2 pl-3 pr-9",
                    active ? "bg-primary-500 text-white" : "text-grey"
                  )
                }
              >
                {({ active, selected }) => (
                  <>
                    <span
                      className={classNames(
                        "block truncate",
                        selected && "font-semibold"
                      )}
                    >
                      {option.label}
                    </span>

                    {selected && (
                      <span
                        className={classNames(
                          "absolute inset-y-0 right-0 flex items-center pr-4",
                          active ? "text-white" : "text-primary-500"
                        )}
                      >
                        <CheckIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    )}
                  </>
                )}
              </Combobox.Option>
            ))}
          </Combobox.Options>
        )}
      </div>
      {!!error && <p className="text-xs mt-1 text-red-500">{error}</p>}
    </Combobox>
  );
}
