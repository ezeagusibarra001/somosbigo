import Modal from "@/app/components/Modal";
import Row from "@/app/components/Row";
import Slider from "@/app/components/Slider";
import React, { useState } from "react";

interface Photos {
  photos: string[];
}

export default function Photos({ photos }: Photos) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Row gap="xs">
        {photos.length === 0 ? (
          <div className="bg-gray-300 h-32 w-full md:h-full rounded-lg flex items-center justify-center">
            <p className="text-gray-700">Sin imagenes</p>
          </div>
        ) : (
          <>
            {photos.length > 0 && (
              <img
                src={photos[0]}
                alt="img"
                className="object-cover h-32 w-full md:h-full md:max-h-80 rounded-lg hidden md:block"
              />
            )}
            {photos.length > 1 && (
              <div className="relative w-full min-h-32 max-h-80">
                <img
                  src={photos[1]}
                  alt="img"
                  className="object-cover w-full h-full max-h-80 rounded-lg"
                />
                {photos.length > 2 && (
                  <button
                    onClick={() => setOpen(true)}
                    className="bg-black h-full w-full absolute inset-0 flex items-center justify-center rounded-lg bg-opacity-50 text-opacity-100"
                  >
                    <p className="absolute text-white underline">
                      Ver más fotos
                    </p>
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </Row>
      <Modal width="2xl" open={open} setOpen={setOpen}>
        <div>
          <Slider
            slides={photos.map((i) => (
              <div key={i} className="w-full h-1/2">
                <img
                  src={i}
                  alt="img"
                  className="object-cover h-96 w-full rounded-lg"
                />
              </div>
            ))}
            hasImages={true}
          />
        </div>
      </Modal>
    </>
  );
}
