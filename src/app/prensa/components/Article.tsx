import { Post } from "@/types/global.types";
import Link from "next/link";
import React from "react";

export default function Article(post: Post) {
  return (
    <Link
      href={post.href}
      target="_blank"
      key={post.id}
      className="flex max-w-xl flex-col items-start justify-between"
    >
      <div className="flex items-center gap-x-4 text-xs">
        <time dateTime={post.datetime} className="text-grey-500">
          {post.date}
        </time>
        <div className="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-grey-500 hover:bg-gray-100">
          {post.location}
        </div>
      </div>
      <div className="group relative">
        <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-grey-500">
          <div>
            <span className="absolute inset-0" />
            {post.title}
          </div>
        </h3>
        <div className="mt-5 line-clamp-3 text-sm leading-6 text-grey-500">
          {post.description}
        </div>
      </div>
      <div className="relative mt-8 flex items-center gap-x-4">
        <img
          src={post.author.imageUrl}
          alt="Autor"
          className="h-10 w-10 rounded-full bg-contain object-contain bg-gray-50"
        />
        <div className="text-sm leading-6">
          <div className="font-semibold text-gray-900">
            <div>
              <span className="absolute inset-0" />
              {post.author.name}
            </div>
          </div>
          <div className="text-grey-500">{post.author.role}</div>
        </div>
      </div>
    </Link>
  );
}
