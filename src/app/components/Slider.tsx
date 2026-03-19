import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Pagination, Autoplay, Navigation } from "swiper/modules";

interface SliderProps {
  slides: React.ReactNode[];
  noImageMessage?: string;
  hasImages: boolean;
}

export default function Slider({
  slides,
  noImageMessage = "Ups! No hay imagenes por aqui...",
  hasImages,
}: SliderProps) {
  if (!hasImages) {
    return (
      <div
        style={{
          aspectRatio: 16 / 9,
        }}
        className="bg-gray/10 mx-auto w-full md:w-1/2 flex justify-center items-center px-8"
      >
        <p className="text-black text-sm text-center">{noImageMessage}</p>
      </div>
    );
  }

  if (slides.length === 0) {
    return (
      <div
        style={{
          aspectRatio: 16 / 9,
        }}
        className="bg-grey animate-pulse mx-auto w-full md:w-1/2"
      ></div>
    );
  }
  return (
    <div>
      <Swiper
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop
        pagination={{
          clickable: false,
        }}
        navigation
        modules={[Autoplay, Pagination, Navigation]}
      >
        {slides?.map((slide, index) => (
          <SwiperSlide key={index}>{slide}</SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
