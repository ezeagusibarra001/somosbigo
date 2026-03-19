import Button from "@/app/components/Button";
import ConfirmedServiceModal from "@/app/components/modal/ConfirmedServiceModal";
import { Order } from "@/types/orders.types";
import React, { useState } from "react";

interface Acept {
  orderId: string;
  callback?: () => void;
}

export default function Acept({ orderId, callback }: Acept) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button text="Aceptar" onClick={() => setOpen(true)} />
      <ConfirmedServiceModal
        open={open}
        setOpen={setOpen}
        orderId={orderId}
        callback={callback}
      />
    </>
  );
}
