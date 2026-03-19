"use client";
import Link from "next/link";
import React, { useCallback, useState } from "react";
import Metadata from "@/app/components/Metadata";
import useGetContentClientSide from "@/hooks/cms/useGetContentClientSide";
import LoadingWrapper from "../components/LoadingWrapper";
import Image from "next/image";

type Players = "cuidador" | "cliente";

export default function Faq() {
  const [option, setOption] = useState<Players>("cuidador");
  const {
    data: faqsCategorias,
    loading: isLoadingFaqsCategorias,
    error: faqsCategoriasError,
  } = useGetContentClientSide({
    path: `/faq-categorias`,
    query: `populate=*`,
  });

  const [search, setSearch] = useState("");
  const buttonClasses = useCallback(
    (type: Players) => {
      if (type === option) {
        return "border-black";
      } else {
        return "border-grey-200";
      }
    },
    [option]
  );

  return (
    <>
      <Metadata
        title={"Preguntas frecuentes: Todo sobre SomosBigo"}
        description={
          "Encuentra respuestas a tus preguntas frecuentes sobre SomosBigo. Conoce sobre alojamiento, guardería, visitas y paseos para mascotas en Argentina."
        }
      />
      <div className="bg-primary-500/50 p-8">
        <div className="gap-6 flex flex-col md:flex-row-reverse justify-center items-center mx-auto sm:w-2/3 md:w-11/12 md:justify-between">
          <img
            className="w-72 h-72 hidden md:block"
            src="/img/dog-cat.png"
            alt="Pero y gato buscando"
          />
          <div className="gap-6 flex flex-col items-center md:items-start w-full md:w-2/4">
            <div className="mr-auto flex flex-col gap-2">
              <h2 className="text-xl">
                Hola, bienvenido al Centro de ayuda de SomosBigo!
              </h2>
              <h1 className="text-2xl font-bold font-semibold text-black">
                ¿Cómo podemos ayudarle hoy?
              </h1>
            </div>
            {/* <div className="grid grid-cols-3 gap-2 w-full">
              <div className="col-span-2">
                <Input
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Encuentra tu respuesta"
                />
              </div>
              <div className="col-span-1">
                <Button
                  text="Buscar"
                  disabled={search === ""}
                  onClick={() => {
                    router.push({
                      pathname: "/preguntas-frecuentes/buscador",
                      query: { search },
                    });
                  }}
                />
              </div>
            </div> */}
            <div className="flex gap-3 text-sm sm:text-base text-center">
              <button
                onClick={() => setOption("cuidador")}
                className={`bg-cream p-3 rounded-full border ${buttonClasses(
                  "cuidador"
                )}`}
              >
                Soy cuidador de mascotas
              </button>
              <button
                onClick={() => setOption("cliente")}
                className={`bg-cream p-3 rounded-full border ${buttonClasses(
                  "cliente"
                )}`}
              >
                Soy dueño de mascotas
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 w-full p-6 md:gap-12 md:p-12 items-center min-h-[40vh]">
        <LoadingWrapper loading={isLoadingFaqsCategorias} noDots>
          {faqsCategorias?.map((categoria: FAQCategory) => (
            <Link
              style={{ backgroundColor: categoria.color }}
              key={categoria.id}
              href={`/preguntas-frecuentes/${option}/${categoria.slug}`}
              className="relative h-32 sm:h-40 flex items-center justify-center gap-2 rounded-xl text-cream text-2xl font-bold hover:opacity-50"
            >
              <p className="absolute top-4 right-4 text-xs capitalize">
                {option}
              </p>
              <p className="text-base sm:text-xl">{categoria.category}</p>
              <Image
                src={categoria.icon.url}
                width={50}
                height={50}
                alt={categoria.category}
                className="w-8 h-8 sm:w-12 sm:h-12"
              />
            </Link>
          ))}
        </LoadingWrapper>
        {faqsCategoriasError && (
          <div className="col-span-2 md:col-span-4 flex items-center justify-center gap-2">
            <p className="text-2xl text-red-500">
              Error al cargar las categorías
            </p>
          </div>
        )}
      </div>
    </>
  );
}
