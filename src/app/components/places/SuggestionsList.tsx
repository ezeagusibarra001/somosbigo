import { ComboboxList, ComboboxOption, ComboboxPopover } from "@reach/combobox";
import { motion } from "framer-motion";
import React from "react";

interface SuggestionsListProps {
  status: string;
  data: Array<{ place_id: string; description: string }>;
}

export default function SuggestionsList({
  status,
  data,
}: SuggestionsListProps) {
  return (
    <ComboboxPopover className="w-full bg-white z-50">
      <motion.ul
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="absolute top-full left-0 w-full bg-white shadow-lg rounded-lg mt-2 z-50 overflow-hidden"
      >
        {status === "OK" &&
          data.map(({ place_id, description }) => (
            <ComboboxOption
              key={place_id}
              value={description}
              className="cursor-pointer px-4 py-2 hover:bg-gray-100 text-sm text-gray-700"
            />
          ))}
      </motion.ul>
    </ComboboxPopover>
  );
}
