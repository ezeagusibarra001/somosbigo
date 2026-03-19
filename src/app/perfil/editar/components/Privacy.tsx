import Button from "@/app/components/Button";
import Col from "@/app/components/Col";
import Divider from "@/app/components/Divider";
import Modal from "@/app/components/Modal";
import Container from "@/app/cuidador/perfil/components/Container";
import { fakePromise } from "@/utils/app/promises";
import { useRouter } from "next/navigation";
import React, { useContext, useState } from "react";
import toast from "react-hot-toast";
import Step1 from "./privacy/Step1";
import Step2 from "./privacy/Step2";
import { api } from "@/config/axios.config";
import { AuthContext } from "@/context/AuthContext";

type ModalType = "want-to-delete-account" | "delete-account-success";
export type ViewStep = 0 | 1;

export default function Privacy() {
  const router = useRouter();
  const { logout } = useContext(AuthContext);
  const [openModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState<ModalType>("want-to-delete-account");
  const [view, setView] = useState<ViewStep>(0);
  const [feedback, setFeedback] = useState("");

  const handleDeleteAccount = async () => {
    try {
      setLoading(true);
      await api.post("/feedbacks", {
        subject: "delete-account",
        feedback,
      });
      await api.delete("/users/current");
      toast.success("Tu cuenta ha sido eliminada");
      setModal("delete-account-success");
    } catch (error: any) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogOut = async () => {
    try {
      toast.loading("Espere...");
      await logout();
      router.push("/");
    } catch (error) {
      console.error(error);
    } finally {
      toast.dismiss();
    }
  };

  const MODAL_MAP = {
    "want-to-delete-account": {
      title: "¿Seguro que quieres eliminar tu cuenta?",
      content:
        "Al eliminar tu cuenta, toda tu información se borrará permanentemente. Las órdenes activas se cancelarán, excepto las aprobadas o en proceso, que debes cancelar manualmente. Si no lo haces, no podrás eliminar tu cuenta. ¿Deseas continuar?",
      buttons: (
        <div className="flex flex-col md:flex-row gap-4 md:w-80 md:ml-auto">
          <Button
            disabled={loading}
            text={"Cancelar"}
            onClick={() => setOpenModal(false)}
            variant="secondary"
          />
          <Button
            disabled={loading}
            isLoading={loading}
            text={"Confirmar"}
            color="red"
            onClick={handleDeleteAccount}
          />
        </div>
      ),
    },
    "delete-account-success": {
      title: "Tu cuenta ha sido eliminada exitosamente",
      content:
        "Puedes crear una nueva cuenta en cualquier momento si decides regresar a SomosBigo en el futuro.",
      buttons: (
        <Button
          text={"Volver al inicio"}
          onClick={handleLogOut}
          variant="secondary"
        />
      ),
    },
  };

  const VIEW_MAP = {
    0: <Step1 setView={setView} loading={loading} />,
    1: (
      <Step2
        loading={loading}
        setOpenModal={setOpenModal}
        feedback={feedback}
        setFeedback={setFeedback}
      />
    ),
  };

  return (
    <>
      {VIEW_MAP[view]}
      <Modal
        width="2xl"
        open={openModal}
        setOpen={(value) => {
          if (modal === "delete-account-success") {
            handleLogOut();
          }
          setOpenModal(value);
        }}
        noButton
      >
        <div className="flex flex-col gap-4 p-4">
          <p className="text-primary-800 font-bold text-xl">
            {MODAL_MAP[modal].title}
          </p>
          <Divider />
          <p className="font-regular text-grey-500">
            {MODAL_MAP[modal].content}
          </p>
          <Divider />
          {MODAL_MAP[modal].buttons}
        </div>
      </Modal>
    </>
  );
}
