import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/config/axios.config";
import { Review } from "@/types/keeper.types";

import Modal from "@/app/components/Modal";
import ReviewComponent from "./ReviewComponent";
import Skeleton from "../../../../components/Skeleton";
import CardWrapper from "../CardWrapper";

interface BoxComments {
  kid: string;
}

export default function BoxComments({ kid }: BoxComments) {
  const [open, setOpen] = useState(false);
  const [opinions, setOpinions] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  const getOpinions = async () => {
    try {
      const { data } = await api.get(`/opinions/keepers/${kid}`);
      setOpinions(data.resource);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getOpinions();
  }, []);

  return (
    <>
      <CardWrapper className="pb-8">
        {loading ? (
          <Skeleton count={4} />
        ) : opinions.length === 0 ? (
          <p className="text-grey-500 mt-8 ml-4 font-light">
            El cuidador aún no tiene opiniones.
          </p>
        ) : (
          opinions.slice(0, 4).map((o) => <ReviewComponent key={o.id} o={o} />)
        )}
        {opinions.length > 4 && (
          <button
            onClick={() => setOpen(true)}
            className="absolute right-4 bottom-3 text-sm underline text-grey-400 font-light"
          >
            Ver más comentarios
          </button>
        )}
      </CardWrapper>
      <Modal open={open} setOpen={setOpen}>
        <div>
          {opinions.slice(4, opinions.length).map((o) => (
            <ReviewComponent key={o.id} o={o} />
          ))}
        </div>
      </Modal>
    </>
  );
}
