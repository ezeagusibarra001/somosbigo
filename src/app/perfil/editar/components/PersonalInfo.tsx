import { useUser } from "@/app/auth/context/UserContext";
import AboutUser from "@/app/auth/info/components/AboutUser";
import { aboutUserSchema } from "@/app/auth/info/schema/aboutUserSchema";
import Button from "@/app/components/Button";
import Col from "@/app/components/Col";
import Modal from "@/app/components/Modal";
import Container from "@/app/cuidador/perfil/components/Container";
import OtpInput from "@/app/verify-wpp/components/OtpInput";
import { api } from "@/config/axios.config";
import { Locale } from "@/constants/Global";
import { AuthContext } from "@/context/AuthContext";
import { useValidate } from "@/hooks/keepers/useValidate";
import { useUserProfile } from "@/hooks/useUserProfile";
import React, { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function PersonalInfo() {
  const locale: Locale = "ar";
  const { userData, getUserData } = useContext(AuthContext);
  const { aboutUser, handleChange } = useUser();
  const { errors, handleValidation } = useValidate(
    aboutUserSchema(locale as Locale),
    aboutUser
  );
  const [pass, setPass] = useState(false);
  const [openVerified, setOpenVerified] = useState(false);
  const [otpError, setOtpError] = useState(false);
  const [loadingOtp, setLoadingOtp] = useState(false);
  const [otp, setOtp] = useState("");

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
    await saveUserProfile({
      ...aboutUser,
      email: userData?.email!,
    });
    if (userData?.email !== aboutUser.email) {
      try {
        setLoadingOtp(true);
        await api.post("/auth/change-email", { email: aboutUser.email });
        setOpenVerified(true);
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingOtp(false);
      }
    } else {
      await getUserData();
    }
  };

  const handleCheckOtp = async () => {
    try {
      setLoadingOtp(true);
      await api.post("/auth/verify/change-email", { code: +otp });
      await getUserData();
      toast.success("Correo electrónico modificado correctamente");
      setOpenVerified(false);
    } catch (error) {
      setOtpError(true);
      console.error(error);
    } finally {
      setLoadingOtp(false);
    }
  };

  return (
    <Container
      isLoading={loadingProfile}
      title={"Información personal"}
      subtitle={
        "Bríndanos información para que puedas acceder a nuestros servicios."
      }
    >
      <Col>
        <AboutUser errors={errors} disabledEmail={false} />
        <Button
          text="Continuar"
          onClick={handleSaveUserProfile}
          isLoading={loading || loadingOtp}
          disabled={!pass || loading || loadingOtp}
        />
      </Col>
      <Modal open={openVerified} setOpen={setOpenVerified} noButton>
        <Col>
          <h3 className="text-primary-800 text-center text-xl">
            Se ha enviado un correo electrónico a{" "}
            <strong className="font-bold">{aboutUser?.email}</strong> para
            verificar la dirección.
          </h3>
          <p className="font-regular text-grey-500">
            Ingresa el código de verificación que te hemos enviado a tu correo
            electrónico.
          </p>
          <OtpInput length={5} onChange={setOtp} error={otpError} />
          <Button
            text="Verificar"
            onClick={handleCheckOtp}
            disabled={otp.length !== 5 || loadingOtp}
            isLoading={loadingOtp}
          />
        </Col>
      </Modal>
    </Container>
  );
}
