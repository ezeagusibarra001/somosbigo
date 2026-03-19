"use client";
import React, { useContext, useEffect, useMemo, useState } from "react";
import Container from "@/app/cuidador/perfil/components/Container";
import AboutUser from "./components/AboutUser";
import { useValidate } from "@/hooks/keepers/useValidate";
import { aboutUserSchema } from "./schema/aboutUserSchema";
import { useUser } from "../context/UserContext";
import Button from "@/app/components/Button";
import Col from "@/app/components/Col";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/context/AuthContext";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useApp } from "@/context/AppContext";

export default function UserInfo() {
  const router = useRouter();
  const { locale } = useApp();
  const { userData, getUserData } = useContext(AuthContext);
  const { aboutUser, handleChange } = useUser();
  const { errors, handleValidation } = useValidate(
    aboutUserSchema(locale),
    aboutUser
  );
  const [pass, setPass] = useState(false);

  const { loadingProfile, loading, saveUserProfile } = useUserProfile(
    userData,
    handleChange
  );

  useEffect(() => {
    if (!aboutUser) return;
    const pass = handleValidation(aboutUser);
    setPass(pass);
  }, [aboutUser]);

  // Limpieza al desmontar el componente
  useEffect(() => {
    return () => handleChange({});
  }, []);

  const handleSaveUserProfile = async () => {
    if (!aboutUser) return;
    await saveUserProfile(aboutUser);
    await getUserData();
    router.push("/verify-wpp");
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] py-16 bg-primary-500/80 flex flex-col gap-6 justify-center items-center text-left relative overflow-hidden">
      <div className="absolute min-h-[50vh] h-full -bottom-1/2 max-w-full w-full bg-[url('/Vectores/qr-pets-bg.svg')] bg-cover bg-center"></div>
      <div className="w-full md:w-11/12 px-4 z-30">
        <Container
          isLoading={loadingProfile}
          title={"Información personal"}
          subtitle={
            "Bríndanos información para que puedas acceder a nuestros servicios."
          }
        >
          <Col>
            <AboutUser errors={errors} />
            <Button
              text="Continuar"
              onClick={handleSaveUserProfile}
              isLoading={loading}
              disabled={!pass || loading}
            />
          </Col>
        </Container>
      </div>
    </div>
  );
}
