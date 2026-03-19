"use server";

import { useLocaleQuery } from "./useLocaleQuery";
import { usePublicationStateQuery } from "./usePublicationStateQuery";

interface UseGetContentProps {
  path: string;
  query?: string;
}

const useGetContentServerSide = async ({ path, query }: UseGetContentProps) => {
  const local = await useLocaleQuery();
  console.log("useGetContentServerSide", local);
  const localeQuery = `locale=${local}`;
  const publicationStateQuery = usePublicationStateQuery();

  const url = `${process.env.NEXT_PUBLIC_STRAPI_API_URL}${path}${query ? `?${localeQuery}&${publicationStateQuery}&${query}` : `?${localeQuery}&${publicationStateQuery}`}`;

  const response = await fetch(url, {
    headers: new Headers({
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_STRAPI_API_TOKEN}`,
    }),
  });

  const { data } = await response.json();

  return data;
};

export default useGetContentServerSide;
