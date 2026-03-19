import { Location } from "@/types/global.types";
import http from "@/config/axios.config";

export async function getResultByLatAndLng(lat: number, lng: number) {
  try {
    const { data } = await http.get(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`
    );

    if (data.status === "OK") {
      return data.results;
    } else {
      console.error("getResultByLatAndLng failed:", data.status);
      throw new Error("getResultByLatAndLng failed");
    }
  } catch (error) {
    console.error("Error fetching getResultByLatAndLng:", error);
    throw error;
  }
}

export async function getAddressByLatAndLong(lat: number, lng: number) {
  try {
    const response = await http.get(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`
    );

    const result = response.data;
    if (result.status === "OK") {
      return result.results[0].formatted_address;
    } else {
      console.error("Geocoding failed:", result.status);
      throw new Error("Geocoding failed");
    }
  } catch (error) {
    console.error("Error fetching geocoding data:", error);
    throw error;
  }
}

export function calculateDistance(
  location1?: Location,
  location2?: Location
): number {
  if (!location1 || !location2) return 0;

  const R = 6371; // Earth radius in kilometers
  const dLat = toRadians(location2.lat - location1.lat);
  const dLng = toRadians(location2.lng - location1.lng);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(location1.lat)) *
      Math.cos(toRadians(location2.lat)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  const distance = R * c; // Distance in kilometers
  return distance;
}

function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}
