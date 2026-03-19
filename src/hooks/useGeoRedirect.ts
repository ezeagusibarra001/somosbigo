import { DOMAINS, ENV } from "@/constants/Global";
import { getResultByLatAndLng } from "@/utils/app/location";
import { useEffect } from "react";

const availableCountries = ["ar", "mx"];

export function useGeoRedirect() {
  useEffect(() => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        const { latitude, longitude } = coords;

        try {
          const result = await getResultByLatAndLng(latitude, longitude);
          const closestResult = result[0];

          const addressComponents = closestResult.address_components || [];
          const countryComponent = addressComponents.find(
            (component: { types: string[] }) =>
              component.types.includes("country")
          );

          const countryCode = countryComponent?.short_name?.toLowerCase();

          if (countryCode && availableCountries.includes(countryCode)) {
            const code = countryCode as "ar" | "mx";
            const baseDomain = DOMAINS[ENV][code];

            // 👇 Mantenemos path y query
            const currentPath =
              window.location.pathname + window.location.search;

            // Solo redirigir si el dominio actual no es el correcto
            if (!window.location.hostname.startsWith(code)) {
              window.location.href = `${baseDomain}${currentPath}`;
            }
          }
        } catch (err) {
          console.error("Fallo en geolocalización:", err);
        }
      },
      (error) => {
        console.error("Error al obtener geolocalización:", error);
      }
    );
  }, []);
}
