import Button from "@/app/components/Button";
import RejectedServiceModal from "@/app/components/modal/RejectedServiceModal";
import { Order } from "@/types/orders.types";
import React, { useState } from "react";

interface Reject {
  orderId: string;
  callback?: () => void;
}

export default function Reject({ orderId, callback }: Reject) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        text="Rechazar"
        variant="secondary"
        onClick={() => setOpen(true)}
      />
      <RejectedServiceModal
        open={open}
        setOpen={setOpen}
        orderId={orderId}
        callback={callback}
      />
    </>
  );
}
