import Button from "@/app/components/Button";
import QualifyModal from "@/app/components/modal/QualifyModal";
import React, { useState } from "react";

interface Qualify {
  orderId: string;
  keeperImg?: string;
}

export default function Qualify({ orderId, keeperImg }: Qualify) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        text="Calificar"
        color="light-green"
        onClick={() => setOpen(true)}
      />
      <QualifyModal
        open={open}
        setOpen={setOpen}
        orderId={orderId}
        keeperImg={keeperImg}
      />
    </>
  );
}
