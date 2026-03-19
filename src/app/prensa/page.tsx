import React from "react";
import Article from "@/app/prensa/components/Article";
import { Post } from "@/types/global.types";
import posts from "@/data/posts.json";

export const metadata = {
  title: "Noticias y Actualizaciones sobre Cuidado de Mascotas | SomosBigo",
  description:
    "Descubre las últimas noticias y actualizaciones sobre el cuidado de mascotas en SomosBigo.",
};

export default function Prensa() {
  return (
    <div className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            SomosBigo en la prensa
          </h1>
        </div>
        <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 border-t border-gray-200 pt-10 sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {posts.posts.map((post: Post) => (
            <Article key={post.id} {...post} />
          ))}
        </div>
      </div>
    </div>
  );
}
