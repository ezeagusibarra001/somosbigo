import FilterOpinions from "@/app/components/keeper/FilterOptions";
import OpinionComponent from "@/app/components/keeper/Opinions";
import { Opinion } from "@/types/api.types";
import { OptionFilter } from "@/types/global.types";
import React, { useState } from "react";

interface OpinionTabProps {
  opinions: Opinion[];
}

export default function OpinionTab({ opinions }: OpinionTabProps) {
  const [selectedOption, setSelectedOption] = useState<OptionFilter>("todas");
  return (
    <div className="flex flex-col gap-2">
      <div className="w-full flex justify-center items-center">
        <FilterOpinions onSelect={(option) => setSelectedOption(option)} />
      </div>
      <div className="flex flex-col gap-6">
        {opinions &&
          opinions
            .filter((opinion) => {
              if (selectedOption === "todas") {
                return true;
              } else if (selectedOption === "buenas" && opinion.stars >= 3) {
                return true;
              } else if (selectedOption === "malas" && opinion.stars < 3) {
                return true;
              }
              return false;
            })
            .map((opinion) => <OpinionComponent {...opinion} />)}
      </div>
    </div>
  );
}
