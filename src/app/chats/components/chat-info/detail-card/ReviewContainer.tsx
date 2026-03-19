import React from "react";
import { StarIcon as StarLight } from "@heroicons/react/24/outline";
import { StarIcon as StarBold } from "@heroicons/react/24/solid";
import Avatar from "@/app/components/Avatar";
import { Review } from "@/types/keeper.types";

export default function ReviewContainer({ o }: { o: Review }) {
  return (
    <div>
      <div className="flex flex-col gap-2">
        <div className="flex gap-2 items-center">
          {!!o.order.user?.photoUrl && (
            <div className="w-6 h-6">
              <Avatar image={o.order.user.photoUrl} />
            </div>
          )}

          <p className="text-grey-500 font-regular first-letter:capitalize">
            {o.name}
          </p>
          <div>
            <div className="flex gap-2 items-center pb-1">
              {Array(o.stars)
                .fill(0)
                .map((_, i) => (
                  <StarBold key={i} className="w-4 h-5 text-primary-500" />
                ))}
              {Array(5 - o.stars)
                .fill(0)
                .map((_, i) => (
                  <StarLight key={i} className="w-4 h-5 text-primary-500" />
                ))}
            </div>
          </div>
        </div>
        <span className="text-grey-500">"{o.opinion}"</span>
      </div>
    </div>
  );
}
