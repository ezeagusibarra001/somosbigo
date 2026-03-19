import { ServicesNames } from "@/types/global.types";
import React from "react";
import CardSubtitle from "./CardSubtitle";
import { CalendarIcon, ClockIcon } from "@heroicons/react/24/outline";
import { ISelectedDay } from "@/types/orders.types";
import { getFirstAndLastDate } from "@/utils/app/dates";
import Button from "@/app/components/Button";
import { useRouter } from "next/navigation";

interface ServiceDate {
  serviceName: ServicesNames | undefined;
  serviceDate: ISelectedDay[] | undefined;
}

export default function ServiceDate({ serviceName, serviceDate }: ServiceDate) {
  const { firstDate, lastDate } = serviceDate
    ? getFirstAndLastDate(serviceDate)
    : { firstDate: "", lastDate: "" };

  const time = serviceDate?.reduce(
    (acc, entry) => {
      entry.hours.forEach((hour) => {
        if (hour.isCheckin) acc.checkinTime = hour.time;
        if (!hour.isCheckin) acc.checkoutTime = hour.time;
      });
      return acc;
    },
    { checkinTime: "", checkoutTime: "" }
  );

  const commonProps = {
    firstDate,
    lastDate,
    checkinTime: time?.checkinTime || "",
    checkoutTime: time?.checkoutTime || "",
  };

  switch (serviceName) {
    case "alojamiento":
      return <ServiceComponent {...commonProps} serviceType="Alojamiento" />;
    case "guarderia-de-dia":
      return <ServiceComponent {...commonProps} serviceType="Guardería" />;
    case "paseos":
      return <ServiceComponent {...commonProps} serviceType="Paseos" />;
    case "visitas-en-casa":
      return <ServiceComponent {...commonProps} serviceType="Visita en Casa" />;
    default:
      return null;
  }
}

function ServiceComponent({
  firstDate,
  lastDate,
  serviceType,
  checkinTime,
  checkoutTime,
}: {
  firstDate: string;
  lastDate: string;
  serviceType: string;
  checkinTime: string;
  checkoutTime: string;
}) {
  const router = useRouter();
  return (
    <div className="flex flex-col gap-4">
      <CardSubtitle
        icon={<CalendarIcon />}
        subtitle={`Fecha de ${serviceType}:`}
        content={`Del ${firstDate} al ${lastDate}`}
      />
      <CardSubtitle
        icon={<ClockIcon />}
        subtitle={`Horario de ${serviceType}:`}
        content={
          <div className="flex flex-col gap-4 pt-2">
            <Button
              color="dark-red"
              onClick={() => router.push("/agenda")}
              text="Ver agenda"
            />
            {serviceType === "Alojamiento" &&
              checkinTime !== "" &&
              checkoutTime !== "" && (
                <div>
                  <p>
                    {checkinTime} {`(checkin)`}
                  </p>
                  <p>
                    {checkoutTime} {`(checkout)`}
                  </p>
                </div>
              )}
          </div>
        }
      />
    </div>
  );
}
