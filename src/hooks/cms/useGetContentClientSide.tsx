"use client";
import { useEffect, useState } from "react";
import { usePublicationStateQuery } from "./usePublicationStateQuery";
import { useLocaleQueryClient } from "./useLocaleQueryClient";

interface UseGetContentProps {
  path: string;
  query?: string;
}

const useGetContentClientSide = ({ path, query }: UseGetContentProps) => {
  const locale = useLocaleQueryClient();
  const localeQuery = `locale=${locale}`;
  const publicationStateQuery = usePublicationStateQuery();
  const url = `${process.env.NEXT_PUBLIC_STRAPI_API_URL}${path}${query ? `?${localeQuery}&${publicationStateQuery}&${query}` : `?${localeQuery}&${publicationStateQuery}`}`;
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(url, {
          headers: new Headers({
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_STRAPI_API_TOKEN}`,
          }),
        });

        const { data } = await response.json();
        setData(data);
      } catch (error) {
        console.error("Error fetching data", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
};

export default useGetContentClientSide;
