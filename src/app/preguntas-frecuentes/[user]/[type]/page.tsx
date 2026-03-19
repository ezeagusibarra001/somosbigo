"use client";
import React from "react";

import Accordion from "@/app/preguntas-frecuentes/components/Accordion";
import Metadata from "@/app/components/Metadata";
import { useParams, usePathname } from "next/navigation";
import useGetContentClientSide from "@/hooks/cms/useGetContentClientSide";
import LoadingWrapper from "@/app/components/LoadingWrapper";

export default function Detail() {
  const params = useParams();
  const title: string = Array.isArray(params.type)
    ? params.type[0]
    : params.type || "";
  const user = params.user as "cliente" | "cuidador";
  const categorySlug = title.replace(" ", "-").toLowerCase();

  const {
    data: faqs,
    loading: isLoadingFaqs,
    error: faqsError,
  } = useGetContentClientSide({
    path: "/faqs",
    query: `populate=faq_categoria&filters[type][$eq]=${user}&filters[faq_categoria][slug][$eq]=${categorySlug}`,
  });

  return (
    <>
      <Metadata
        title={"Preguntas frecuentes de los dueños de mascotas | SomosBigo"}
        description={
          "Encuentra respuestas a preguntas frecuentes en SomosBigo. Información sobre alojamiento, guardería, visitas y paseos para mascotas en Argentina."
        }
      />
      <section className="p-4 sm:p-8 bg-gray-50">
        <LoadingWrapper loading={isLoadingFaqs || !faqs} noDots>
          <Accordion
            title={title.replace("-", " ")}
            options={faqs?.map((faq: any) => ({
              question: faq?.question,
              answer: faq?.answer,
            }))}
          />
          {faqsError && (
            <div className="text-center text-red-500">
              Hubo un error al cargar las preguntas frecuentes
            </div>
          )}
          {!faqs?.length && (
            <div className="text-center text-gray-500">
              No hay preguntas frecuentes para mostrar
            </div>
          )}
        </LoadingWrapper>
      </section>
    </>
  );
}
