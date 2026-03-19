import Button from "@/app/components/Button";
import Col from "@/app/components/Col";
import Modal from "@/app/components/Modal";
import React from "react";

interface ShareWppModal {
  openSendWhatsAppModal: boolean;
  setOpenSendWhatsAppModal: (value: boolean) => void;
  onClick: () => void;
  isUser: boolean;
}

export default function ShareWppModal({
  openSendWhatsAppModal,
  setOpenSendWhatsAppModal,
  onClick,
  isUser,
}: ShareWppModal) {
  const OPTIONS_MAP = {
    true: {
      question: "💜 ¿Por qué deberías contratar a través de SomosBigo? 💜",
      li1: "✅ Reubicamos a tu mascota con otro cuidador cercano de manera rápida y confiable en caso de ser necesario.",
      li2: "💬 Nuestro chat mediado asegura respeto y asistencia 24/7 ante inconvenientes.",
      li3: "🛡️ Los cuidadores establecen tarifas únicas para todos, evitando cobros excesivos o sorpresas.",
      li4: null,
      disclaimer: "¡Con SomosBigo, tu mascota está en las mejores manos! 🐶🐱",
    },
    false: {
      question: "💜 ¿Por qué elegir SomosBigo para prestar tus servicios? 💜",
      li1: "✅ Si algo no sale como esperabas, reubicamos a la mascota de forma inmediata.",
      li2: "⭐️ Las calificaciones de tus clientes te ayudarán a destacar y recibir más contrataciones, mientras vos también podés evaluar a clientes y mascotas.",
      li3: "💬 Protegemos tu tiempo y trabajo con un chat mediado que fomenta el respeto y permite reportar comportamientos inapropiados.",
      li4: "🛡️ Tus pagos están asegurados al momento de la reserva. Lo recibirás una vez finalizado el servicio.",
      disclaimer:
        "¡Elegí SomosBigo y potenciá tu futuro como cuidador profesional! 🐾",
    },
  };

  const options = OPTIONS_MAP[isUser.toString() as "true" | "false"];

  return (
    <Modal
      open={openSendWhatsAppModal}
      setOpen={setOpenSendWhatsAppModal}
      noButton
      width="2xl"
    >
      <Col gap="xs">
        <h3 className="text-primary-800 font-bold text-center text-xl">
          🚨 ESTÁS POR COMPARTIR TU NÚMERO DE WHATSAPP 🚨
        </h3>
        <h3 className="text-primary-800 font-semibold text-center text-lg">
          Si contratas por fuera de SomosBigo no estás protegido y podrías
          perder el acceso a la plataforma en base a nuestros términos y
          condiciones.
        </h3>
        <p className="text-grey-500 font-regular text-center">
          {options.question}
        </p>
        <ul className="text-grey-500 font-regular text-left list-disc pl-5">
          <li>{options.li1}</li>
          <li>{options.li2}</li>
          <li>{options.li3}</li>
          {options.li4 && <li>{options.li4}</li>}
        </ul>
        <p className="text-grey-500 text-balance font-bold text-center mt-2">
          {options.disclaimer}
        </p>
        <Button text="Compartir WhatsApp" onClick={onClick} />
      </Col>
    </Modal>
  );
}
