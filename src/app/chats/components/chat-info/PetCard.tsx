import Col from "@/app/components/Col";
import Icon from "@/app/components/Icon";
import React, { useState } from "react";
import PetContainer from "@/app/chats/components/chat-info/detail-card/PetContainer";
import { Pet } from "@/types/orderDetail.type";
import CardTitle from "@/app/chats/components/chat-info/detail-card/CardTitle";
import Skeleton from "@/app/components/Skeleton";
import Modal from "@/app/components/Modal";

interface PetCard {
  pets?: Pet[];
}

export default function PetCard({ pets }: PetCard) {
  const [open, setOpen] = useState(false);

  if (!pets) {
    return <Skeleton count={2} />;
  }

  return (
    <div className="w-full">
      <Col gap="sm">
        {pets.slice(0, 3).map((p, i) => (
          <PetContainer key={i} pet={p} />
        ))}

        {pets.length > 3 && (
          <button
            onClick={() => setOpen(true)}
            className="text-xs underline text-grey-500"
          >
            Ver mas mascotas
          </button>
        )}
        {pets.length === 0 && (
          <div className="text-grey-500 text-center">No hay mascotas</div>
        )}
      </Col>
      <Modal open={open} setOpen={setOpen} noButton={true}>
        <Col gap="sm">
          <CardTitle icon={<Icon name={"paw"} />} title={"Mascotas"} />
          {pets.slice(3).map((p, i) => (
            <PetContainer key={i} pet={p} />
          ))}
        </Col>
      </Modal>
    </div>
  );
}
