import Connect from "@/app/components/Connect";
import Divider from "@/app/components/Divider";
import Icon from "@/app/components/Icon";
import CardWrapper from "@/app/search/keeper/components/CardWrapper";
import React from "react";

interface PurchaseSuccess {
  name: string;
  route: string;
}

export default function PurchaseSuccess({ name, route }: PurchaseSuccess) {
  return (
    <div className="flex items-center justify-center m-16">
      <CardWrapper className="p-8 max-w-2xl flex flex-col gap-4">
        <div className="flex flex-col justify-center items-center gap-4">
          <div className="w-32 h-32">
            <Icon name="green-tick" />
          </div>
          <p className="font-bold text-[#4E2B5B] text-xl">
            ¡Su solicitud ha sido enviada a {name}!
          </p>
        </div>
        <p className="font-regular md:mr-7 text-grey-500">
          Su solicitud fue enviada. Ahora puede dirigirse al chat para hablar
          con {name} y coordinar el servicio.
        </p>
        <Divider />
        <div className="flex flex-col md:flex-row md:ml-auto gap-4">
          <div className="md:w-36">
            <Connect
              target="_self"
              text={"Volver al inicio"}
              type="secondary"
              href={"/"}
            />
          </div>
          <div className="md:w-52">
            <Connect target="_self" text={`Hablar con ${name}`} href={route} />
          </div>
        </div>
      </CardWrapper>
    </div>
  );
}
