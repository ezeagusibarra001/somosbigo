import React, { useEffect, useState } from "react";
import CardTitle from "@/app/chats/components/chat-info/detail-card/CardTitle";
import { ChatBubbleOvalLeftEllipsisIcon } from "@heroicons/react/24/outline";
import { Review } from "@/types/keeper.types";
import { api } from "@/config/axios.config";
import ReviewContainer from "@/app/chats/components/chat-info/detail-card/ReviewContainer";
import LoadingWrapper from "@/app/components/LoadingWrapper";
import Modal from "@/app/components/Modal";
import ReviewComponent from "@/app/search/keeper/components/opinions/ReviewComponent";

interface ReviewCard {
  kid: string | undefined;
}

export default function ReviewCard({ kid }: ReviewCard) {
  const [opinions, setOpinions] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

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
    if (kid) {
      getOpinions();
    }
  }, [kid]);

  return (
    <div className="gap-4 flex flex-col">
      <LoadingWrapper loading={loading} count={3}>
        <div className="flex flex-col gap-4">
          {opinions.slice(0, 3).map((o) => (
            <ReviewContainer key={o.id} o={o} />
          ))}
        </div>
      </LoadingWrapper>
      {opinions.length >= 3 && (
        <button
          onClick={() => setOpen(true)}
          className="text-xs underline text-grey-500"
        >
          Ver mas comentarios
        </button>
      )}
      {opinions.length === 0 && (
        <div className="text-grey-500 text-center">No hay comentarios</div>
      )}
      <Modal open={open} setOpen={setOpen} noButton={true}>
        <CardTitle
          icon={<ChatBubbleOvalLeftEllipsisIcon />}
          title={"Comentarios"}
        />
        <div>
          {opinions.slice(3, opinions.length).map((o) => (
            <ReviewComponent key={o.id} o={o} />
          ))}
        </div>
      </Modal>
    </div>
  );
}
