import Link from "next/link";
import Modal from "@/app/components/Modal";

interface SuccessModalProps {
  openAdded: boolean;
  setOpenAdded: (value: boolean) => void;
  img: "dog";
  title: string;
  subtitle: string;
  button: {
    href: string;
    text: string;
  };
}

export default function SuccessModal({
  openAdded,
  setOpenAdded,
  img,
  title,
  subtitle,
  button,
}: SuccessModalProps) {
  const imgMap = {
    dog: "https://firebasestorage.googleapis.com/v0/b/bigo-web-app.appspot.com/o/assets%2FmodalAddpet.png?alt=media&token=5401f398-f03d-441a-8caf-6870928ab3ea",
  };

  return (
    <Modal width="3xl" open={openAdded} setOpen={setOpenAdded} noButton>
      <div className="grid md:grid-cols-2 items-center">
        <div className="flex flex-col gap-4 p-4 rounded-2xl ">
          <h2 className="font-bold text-2xl text-center text-primary-800">
            {title}
          </h2>
          <p className="font-regular text-center">{subtitle}</p>
          <Link
            className="flex justify-center bg-primary-500 rounded-lg py-2 px-4"
            href={button.href}
          >
            <p className="font-bold text-white">{button.text}</p>
          </Link>
          <Link className="flex justify-center rounded-lg py-2 px-4" href="/">
            <p className="font-bold text-primary-800 underline">
              Volver al inicio
            </p>
          </Link>
        </div>
        <img className="rounded-lg md:block hidden" src={imgMap[img]} alt="" />
      </div>
    </Modal>
  );
}
