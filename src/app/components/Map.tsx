import React, { useState, useEffect } from "react";
import {
  GoogleMap,
  InfoWindow,
  Libraries,
  Marker,
  useLoadScript,
} from "@react-google-maps/api";
import toast from "react-hot-toast";
import { useUI } from "@/context/UIContext";
import { Location as __Location__ } from "@/types/global.types";

const libraries: Libraries = ["places"]; // Asegurarte de que el array tenga el tipo correcto

interface MapProps {
  defaultZoom?: number;
  location?: __Location__;
  hasExtraWindow?: boolean;
  useUserLocation?: boolean;
  markers?: __Location__[];
  markerLocationType?: "ball" | "default";
  classes?: string;
  customMarkerIconUserProp?: {
    fillOpacity: number;
    scale: number;
  };
}

const Map: React.FC<MapProps> = ({
  defaultZoom = 5,
  location,
  hasExtraWindow = false,
  useUserLocation = true,
  markers = [],
  markerLocationType = "ball",
  classes,
  customMarkerIconUserProp = {
    fillOpacity: 0.8,
    scale: 8,
  },
}: MapProps) => {
  const containerStyles = classes ? classes : "w-full h-[25vh]";
  const mapStyles = "w-full h-full rounded-md";

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
    libraries, // Usar la constante libraries con el tipo correcto
  });

  const [userLocation, setUserLocation] = useState<__Location__ | null>(null);
  const [customMarkerIconUser, setCustomMarkerIconUser] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && window.google) {
      setCustomMarkerIconUser({
        path: window.google.maps.SymbolPath.CIRCLE,
        fillColor: "#3089f0",
        fillOpacity: customMarkerIconUserProp.fillOpacity,
        strokeColor: "#3089f0",
        strokeWeight: 2,
        scale: customMarkerIconUserProp.scale,
      });
    }
  }, [isLoaded]);

  const markerObj = {
    ball: customMarkerIconUser,
    default: undefined,
  };

  useEffect(() => {
    useUserLocation
      ? navigator.geolocation.getCurrentPosition(
          (position) => {
            setUserLocation({
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            });
          },
          (error) => {
            toast.error(`Error al obtener ubicación: ${error}`);
          }
        )
      : setUserLocation(location as __Location__);
  }, [useUserLocation, location]);

  return isLoaded && !!userLocation?.lat && !!userLocation?.lng ? (
    <div className={containerStyles}>
      <GoogleMap
        mapContainerClassName={mapStyles}
        center={userLocation}
        zoom={userLocation ? 14 : defaultZoom}
        options={{
          disableDefaultUI: true,
          fullscreenControl: true,
          zoomControl: true,
          minZoom: 10,
          maxZoom: 15,
        }}
      >
        {userLocation && (
          <>
            <Marker
              position={userLocation}
              icon={markerObj[markerLocationType]}
            />
            {markers.map((marker, index) => (
              <Marker key={index} position={marker} />
            ))}
          </>
        )}

        {userLocation && hasExtraWindow && (
          <InfoWindow position={userLocation} onCloseClick={() => {}}>
            <div>
              <h3>Esta es la ubicación que marcaste!</h3>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  ) : (
    <div className={containerStyles}>
      <div className="bg-grey animate-pulse rounded-lg p-4 h-full"></div>
    </div>
  );
};

export default Map;
