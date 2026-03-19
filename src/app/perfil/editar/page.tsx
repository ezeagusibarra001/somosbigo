"use client";
import Col from "@/app/components/Col";
import Divider from "@/app/components/Divider";
import CardWrapper from "@/app/search/keeper/components/CardWrapper";
import React, { useState } from "react";
import PersonalInfo from "./components/PersonalInfo";
import Privacy from "./components/Privacy";
import Notifications from "./components/Notifications";
import Metadata from "@/app/components/Metadata";

type Tab = "info" | "privacy" | "notifications";

export default function EditProfile() {
  const [tab, setTab] = useState<Tab>("info");
  const TABS_OPTIONS: { name: string; tab: Tab }[] = [
    { name: "Información personal", tab: "info" },
    { name: "Privacidad", tab: "privacy" },
    { name: "Notificaciones", tab: "notifications" },
  ];

  const TABS_MAP = {
    info: <PersonalInfo />,
    privacy: <Privacy />,
    notifications: <Notifications />,
  };

  return (
    <div className="min-h-screen">
      <Metadata
        title={"Edita tu Perfil en SomosBigo | Cuidadores de Mascotas"}
        description={
          "Modifica tu perfil en SomosBigo y mantén actualizada tu información para conectar con cuidadores de mascotas y gestionar tus servicios de forma eficiente."
        }
      />
      <div className="w-full h-full sm:w-11/12 mx-auto my-4 sm:my-8 flex flex-col gap-6">
        <CardWrapper className="">
          <Col gap="sm">
            <div className="flex flex-col gap-4 pl-4 pt-4">
              <h2 className="text-xl font-semibold">Ajustes</h2>
              <div className="flex gap-2 flex-wrap">
                {TABS_OPTIONS.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setTab(item.tab)}
                    className={`underline underline-offset-8 text-sm sm:text-base ${
                      tab === item.tab ? "text-primary-500" : "text-gray-500"
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
            <Divider />
            <div className="w-full md:w-11/12 px-4 z-30">{TABS_MAP[tab]}</div>
          </Col>
        </CardWrapper>
      </div>
    </div>
  );
}
