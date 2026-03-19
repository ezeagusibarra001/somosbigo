import React, { useEffect, useState } from "react";
import Divider from "../Divider";
import Button from "../Button";
import Modal from "../Modal";
import { Order, Tag } from "@/types/orders.types";
import toast from "react-hot-toast";
import { StarIcon as StarBold } from "@heroicons/react/24/solid";
import { StarIcon as StarLight } from "@heroicons/react/24/outline";
import TextArea from "../TextArea";
import Chip from "../keeper/Chip";
import { api } from "@/config/axios.config";
import Avatar from "../Avatar";

interface QualifyModal {
  open: boolean;
  setOpen: (open: boolean) => void;
  orderId: string;
  keeperImg?: string;
}

export default function QualifyModal({
  open,
  setOpen,
  orderId,
  keeperImg,
}: QualifyModal) {
  const [tags, setTags] = useState<Tag[]>([]);
  const [loadingTags, setLoadingTags] = useState(false);
  const [opinion, setOpinion] = useState({
    opinion: "",
    stars: 0,
    tags: [] as string[],
  });

  const getTags = async () => {
    try {
      setLoadingTags(true);
      const { data } = await api.get(`/tags?associatedStar=${opinion.stars}`);
      setTags(data.resource);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingTags(false);
    }
  };

  useEffect(() => {
    if (opinion.stars !== 0) {
      setTags([]);
      getTags();
    }
  }, [opinion.stars]);

  const [loading, setLoading] = useState(false);
  const handleSubmit = async () => {
    try {
      setLoading(true);
      await api.post("/opinions", {
        ...opinion,
        orderId,
      });
      toast.success("Opinión enviada con éxito");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setOpen(false);
    }
  };

  const toogleChip = (tagId: string) => {
    if (opinion.tags.includes(tagId)) {
      setOpinion({
        ...opinion,
        tags: opinion.tags.filter((t) => t !== tagId),
      });
    } else {
      setOpinion({
        ...opinion,
        tags: [...opinion.tags, tagId],
      });
    }
  };

  const isActive = (tag: string) => opinion.tags.includes(tag);

  return (
    <Modal width="2xl" open={open} setOpen={setOpen} noButton={true}>
      <div className="flex flex-col gap-4 p-4">
        <p className="text-primary-800 font-regular font-bold text-xl">
          ¿Cómo fue tu experiencia con Carlos?
        </p>
        <Divider />
        <div className="flex flex-col items-center gap-4 w-full">
          <div className="w-20 h-20">
            <Avatar image={keeperImg} />
          </div>
          <div className="flex justify-center gap-4 flex-wrap items-center">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                onClick={() => setOpinion({ ...opinion, stars: value })}
                className="w-8 h-8"
              >
                {opinion.stars >= value ? (
                  <StarBold className="text-primary-500" />
                ) : (
                  <StarLight className="text-primary-500" />
                )}
              </button>
            ))}
          </div>
          <div className="flex gap-4 flex-wrap items-center justify-center">
            {tags.map((tag) => (
              <Chip
                callBack={() => toogleChip(tag.id)}
                active={isActive(tag.id)}
                text={tag.name}
              />
            ))}
            {loadingTags && [1, 2, 3, 4, 5].map((i) => <Chip loading />)}
          </div>
          <TextArea
            onChange={(e) =>
              setOpinion({ ...opinion, opinion: e.target.value })
            }
            label="Agrega un comentario:"
            placeholder="Fue un servicio excelente! Cuidaron a Puppi como si fueran parte de la familia."
          />
        </div>
        <Divider />
        <div className="flex flex-col-reverse md:flex-row gap-4 md:w-72 md:ml-auto">
          <Button
            text={"Cancelar"}
            onClick={() => setOpen(false)}
            variant="secondary"
          />
          <Button
            isLoading={loading}
            onClick={handleSubmit}
            text={"Enviar"}
            disabled={
              opinion.stars === 0 ||
              opinion.opinion === "" ||
              loading ||
              loadingTags ||
              opinion.tags.length === 0
            }
          />
        </div>
      </div>
    </Modal>
  );
}
