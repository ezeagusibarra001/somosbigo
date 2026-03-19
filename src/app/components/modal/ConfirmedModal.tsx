import React from "react";
import Modal from "../Modal";
import Divider from "../Divider";
import Button from "../Button";

interface ConfirmedModal {
  title: string;
  body: React.ReactNode;
  open: boolean;
  setOpen: (open: boolean) => void;
  buttonFunc: (open: boolean) => void;
}

export default function ConfirmedModal({
  title,
  body,
  open,
  setOpen,
  buttonFunc,
}: ConfirmedModal) {
  return (
    <Modal width="2xl" open={open} setOpen={setOpen} noButton={true}>
      <div className="flex flex-col gap-4 m-8">
        <p className="text-primary-800 font-regular font-bold text-xl">
          {title}
        </p>
        <Divider />
        <p className="font-regular text-grey-500">{body}</p>

        <div className="flex flex-col md:flex-row gap-4 md:w-28 md:ml-auto">
          <Button text={"Confirmar"} onClick={() => buttonFunc(false)} />
        </div>
      </div>
    </Modal>
  );
}
