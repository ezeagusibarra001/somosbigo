import React from "react";
import { DropdownProps } from "@/types/global.types";
import SearchableDropDown from "@/app/components/SearchableDropDown";
import Dropdown from "@/app/components/Dropdown";

interface GroupDropDownProps {
  options: DropdownProps[];
}

export default function GroupDropDown({ options }: GroupDropDownProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-2 w-full">
      {options.map((option, index) =>
        !!option.isSearch ? (
          <div className="w-full">
            <SearchableDropDown
              key={index}
              options={option.options}
              onChange={option.onChange}
              placeholder={option.placeholder}
              rounded={option.rounded}
              value={option.value}
            />
          </div>
        ) : (
          <Dropdown
            key={index}
            options={option.options}
            onChange={option.onChange}
            placeholder={option.placeholder}
            rounded={option.rounded}
            value={option.value}
          />
        )
      )}
    </div>
  );
}
