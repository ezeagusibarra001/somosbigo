import React from "react";
import Divider from "../Divider";
import ConfirmedModal from "./ConfirmedModal";

interface PayConfirmed {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export default function PayConfirmed({ open, setOpen }: PayConfirmed) {
  return (
    <ConfirmedModal
      title={" El pago ha sido realizado"}
      body={
        <div className="flex flex-col gap-4">
          "Se ha realizado el pago. En el panel de cuidador encontrarás los
          detalles de tu reserva."
          <Divider />
        </div>
      }
      open={open}
      setOpen={setOpen}
      buttonFunc={setOpen}
    />
  );
}
