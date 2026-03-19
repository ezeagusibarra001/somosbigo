"use client";
import React, { useContext, useState, useEffect } from "react";
import Button from "@/app/components/Button";
import Divider from "@/app/components/Divider";
import Metadata from "@/app/components/Metadata";
import CardWrapper from "@/app/search/keeper/components/CardWrapper";
import toast from "react-hot-toast";
import Input from "@/app/components/Input";
import { ShareIcon, UserIcon } from "@heroicons/react/24/outline";
import { AuthContext } from "@/context/AuthContext";
import LoadingWrapper from "@/app/components/LoadingWrapper";
import { api } from "@/config/axios.config";
import Modal from "@/app/components/Modal";
import Col from "@/app/components/Col";
import { useRouter } from "next/navigation";
import Row from "@/app/components/Row";

export default function Tag() {
  const { userData, getUserData } = useContext(AuthContext);
  const IS_KEEPER = !!userData?.keeper;
  const initialUsername = userData?.keeper?.tag || "";
  const [username, setUsername] = useState("");
  const [isModified, setIsModified] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isSaved, setIsSaved] = useState(!!initialUsername);
  const [quickOptions, setQuickOptions] = useState([]);
  const router = useRouter();
  useEffect(() => {
    if (userData && userData?.keeper?.tag) {
      setUsername(userData.keeper.tag);
    }
  }, [userData]);

  useEffect(() => {
    setIsModified(username !== initialUsername);
    setIsSaved(username === initialUsername);
  }, [username, initialUsername]);

  const handleUpdateUsername = async () => {
    try {
      if (!username) {
        toast.error("Por favor, ingresa un nombre de usuario.");
        return;
      }
      setLoading(true);
      await api.put("/keepers/tag", { tag: username });
      toast.success("Nombre de usuario actualizado correctamente.");
      await getUserData();
      setIsSaved(true);
      setIsModified(false);
      setQuickOptions([]);
    } catch (error: any) {
      console.log(error);
      const USER_IN_USE =
        error?.response?.data?.name === "KeeperTagAlreadyTakenException";
      if (USER_IN_USE) {
        setQuickOptions(error?.response?.data?.suggestions || []);
        toast.error("El nombre de usuario ya está en uso.");
        setLoading(false);
        return;
      }
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickOptionClick = (option: string) => {
    setUsername(option);
  };

  const copyToClipboardFallback = (text: string) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand("copy");
      toast.success("¡Enlace de perfil copiado al portapapeles!");
    } catch (err) {
      toast.error("Error al copiar el enlace al portapapeles.");
      console.error(err);
    }
    document.body.removeChild(textArea);
  };

  const copyToClipboard = () => {
    const textToCopy = `${window.location.host}/${username}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(textToCopy)
        .then(() => toast.success("¡Enlace de perfil copiado al portapapeles!"))
        .catch((err) => {
          console.error(err);
          copyToClipboardFallback(textToCopy);
        });
    } else {
      copyToClipboardFallback(textToCopy);
    }
  };

  return (
    <>
      <Metadata
        title="Configura tu Nombre de Usuario"
        description="Personaliza tu perfil y hazlo único en SomosBigo."
      />
      <div className="min-h-[calc(100vh-5.5rem)] bg-background flex flex-col justify-center items-center">
        <CardWrapper className="w-full max-w-3xl bg-white rounded-lg shadow-xl">
          <LoadingWrapper loading={!userData} count={3} noDots>
            <div className="p-6 space-y-6 text-center">
              <h3 className="text-primary-800 font-bold text-2xl">
                Elige un Nombre de Usuario
              </h3>
              <p className="text-gray-600">
                Personaliza tu perfil para que otros puedan encontrarte
                fácilmente. ¡Hazlo único!
              </p>
              <Divider />
              <div className="space-y-4">
                <Input
                  type="text"
                  placeholder="Nombre de usuario"
                  value={username}
                  onChange={(e) =>
                    setUsername(e.target.value.replaceAll(" ", "-"))
                  }
                  prefixIcon={<UserIcon className="h-6 w-6 text-grey-400" />}
                />
                <p className="text-sm text-gray-500">
                  Enlace de perfil:{" "}
                  <span className="text-primary-600 font-medium">
                    www.somosbigo.com/
                    {username || "tu-nombre-de-usuario"}
                  </span>
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {quickOptions.map((option) => (
                    <div className="max-w-fit">
                      <Button
                        variant="secondary"
                        color="black"
                        key={option}
                        text={option}
                        onClick={() => handleQuickOptionClick(option)}
                      />
                    </div>
                  ))}
                </div>
                <Button
                  text="Guardar Nombre de Usuario"
                  onClick={handleUpdateUsername}
                  disabled={!isModified || loading}
                  isLoading={loading}
                />
                <Button
                  text="Compartir Perfil"
                  onClick={copyToClipboard}
                  disabled={!isSaved || loading}
                  color="light-green"
                  sufixIcon={<ShareIcon className="h-6 w-6 text-white" />}
                />
              </div>
            </div>
          </LoadingWrapper>
        </CardWrapper>
      </div>
      <Modal
        width="xl"
        open={!IS_KEEPER && !!userData}
        setOpen={() => {}}
        noButton
      >
        <Col>
          <h3 className="text-primary-800 font-bold text-center text-xl pt-4">
            ¡Bienvenido a SomosBigo!
          </h3>
          <p className="text-grey-500 font-regular text-center text-balance">
            Para comenzar a ofrecer tus servicios como cuidador, completa tu
            perfil.
          </p>
          <Row>
            <Button
              text="Volver al Inicio"
              variant="secondary"
              onClick={() => router.push("/")}
            />
            <Button
              text="Quiero ser cuidador"
              onClick={() => router.push("/cuidador/perfil")}
            />
          </Row>
        </Col>
      </Modal>
    </>
  );
}
