import React, { useState } from "react";
import { StarIcon as StarBold } from "@heroicons/react/24/solid";
import { StarIcon as StarLight } from "@heroicons/react/24/outline";
import { ratingLabelsMap } from "@/constants/Cuidadores";
import Button from "@/app/components/Button";
import TextField from "@/app/components/TextField";
import Avatar from "@/app/components/Avatar";
import TextArea from "@/app/components/TextArea";
import { Opinion, Order } from "@/types/api.types";

export default function Rate({
  orden,
  onSubmit,
  loading,
}: {
  orden: Order;
  onSubmit: (opinion: Opinion) => void;
  loading?: boolean;
}) {
  const [opinion, setOpinion] = useState({
    opinion: "",
    stars: 0,
  });
  return (
    <div className="max-w-lg min-h-[calc(100vh-7rem)] pb-12 flex flex-col gap-10 mx-auto bg-white rounded-xl shadow-md">
      <div className="h-[25vh] bg-primary-500/30 flex flex-col justify-center gap-4 items-center rounded-t-xl">
        <div className="w-28 h-28">
          <Avatar image={orden.keeper.image} />
        </div>
        <p className="font-semibold font-bold text-lg text-black capitalize">
          {orden.keeper.user.displayName}
        </p>
      </div>
      <div className="flex flex-col gap-4 items-center">
        <h2 className="text-2xl font-semibold">
          {ratingLabelsMap[opinion.stars]}
        </h2>
        <div className="flex justify-center gap-4 flex-wrap items-center">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              onClick={() => setOpinion({ ...opinion, stars: value })}
              className="w-12 h-12"
            >
              {opinion.stars >= value ? (
                <StarBold className="text-yellow" />
              ) : (
                <StarLight className="text-yellow" />
              )}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-4 px-6">
        <TextArea
          onChange={(e) => setOpinion({ ...opinion, opinion: e.target.value })}
          label="Opinión"
          placeholder="Fue un servicio excelente! Cuidaron a Puppi como si fueran parte de la familia."
        />
        <Button
          isLoading={loading}
          disabled={
            loading || opinion.opinion.length < 15 || opinion.stars === 0
          }
          text="Enviar"
          onClick={() => onSubmit(opinion as Opinion)}
        />
      </div>
    </div>
  );
}
