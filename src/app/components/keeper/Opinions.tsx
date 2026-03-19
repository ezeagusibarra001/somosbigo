import React from "react";
import { StarIcon as StarLight } from "@heroicons/react/24/outline";
import { StarIcon as StarBold } from "@heroicons/react/24/solid";
import { Opinion as ApiOpinion } from "@/types/api.types";

export default function Opinion(opinion: ApiOpinion) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <p className="text-primary-800 font-bold">{opinion.name}</p>
        {/* <p className="text-grey text-sm">
          {getMonth(opinion.createdAt)} {getYear(opinion.createdAt)}
        </p> */}
      </div>
      <div className="flex gap-2 items-center">
        {Array(opinion.stars)
          .fill(0)
          .map((_) => (
            <StarBold className="w-4 h-5 text-yellow" />
          ))}
        {Array(5 - opinion.stars)
          .fill(0)
          .map((_) => (
            <StarLight className="w-4 h-5 text-yellow" />
          ))}
      </div>
      <div className="flex gap-2 items-center">
        {/* {thumbIcon} */}
        <p className="text-primary-800 w-4/5">{opinion.opinion}</p>
      </div>
    </div>
  );
}
