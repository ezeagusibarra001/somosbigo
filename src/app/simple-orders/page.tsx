"use client";

import { motion } from "framer-motion";
import Button from "../components/Button";
import { Card, CardContent } from "../components/ui/Card";
import { useGetPublicOrders } from "@/hooks/useGetPublicOrders";
import PublicOrdersGrid from "./components/PublicOrdersGrid";
import { useGetKeeperData } from "@/hooks/useGetKeeperTransactions";
import { useRouter } from "next/navigation";
import Places from "../components/Places";
import { LocationObject } from "@/types/global.types";
import Col from "../components/Col";
import { useEffect } from "react";
import { classNames } from "@/utils/app/className";
import { useSimpleOrders } from "./context/SimpleOrderContext";

export default function SimpleOrders() {
  const router = useRouter();
  const { keeper } = useGetKeeperData();
  const { location, setLocation } = useSimpleOrders();
  const {
    orders,
    currentPage,
    isLoading,
    setCurrentPage,
    totalPages,
    refreshOrders,
  } = useGetPublicOrders(location);

  useEffect(() => {
    const fetchUserLocation = async () => {
      if (!navigator.geolocation) {
        console.warn("Geolocation is not supported by this browser.");
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;

          const locationObject: LocationObject = {
            address: "Ubicación actual",
            location: { lat: latitude, lng: longitude },
            address_components: [],
          };

          setLocation(locationObject);
        },
        (error) => {
          console.error("Error getting location:", error);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    };

    fetchUserLocation();
  }, []);

  return (
    <div className="min-h-screen bg-background md:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white min-h-screen md:min-h-0 md:rounded-lg md:shadow-lg overflow-hidden"
        >
          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="p-6 bg-center md:p-10 bg-cover bg-no-repeat relative"
            style={{ backgroundImage: "url('/img/bg-orders-simple.jpg')" }}
          >
            <div className="max-w-3xl mx-auto z-10">
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Canal de servicios
              </h1>
              <p className="text-white/90 mb-6 md:text-lg">
                Todas las solicitudes de servicios en un solo lugar.
              </p>
              <Card className="bg-white/95 backdrop-blur mb-6">
                <CardContent className="p-4 md:p-6 flex flex-col gap-3">
                  <p className="text-gray-600 md:text-lg">
                    ¿No encontrás cuidadores?
                  </p>
                  <Button
                    text="Publicar solicitud de servicio"
                    onClick={() => router.push("/simple-orders/create")}
                  />
                </CardContent>
              </Card>
            </div>
          </motion.div>

          {/* Latest Requests */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="p-6 md:p-10"
          >
            <div className="max-w-3xl mx-auto flex flex-col gap-8">
              <Col gap="xs">
                <h2 className="text-xl md:text-2xl font-semibold">
                  Elije tu ubicación
                </h2>
                <Places
                  onChange={setLocation}
                  useCurrentLocation
                  value={location}
                />
              </Col>
              <h2
                className={classNames(
                  "text-xl md:text-2xl mb-4",
                  !!location
                    ? "text-gray-800 font-semibold"
                    : "text-primary-500 font-bold"
                )}
              >
                {location
                  ? "Últimas solicitudes en tu zona"
                  : "Elije tu ubicación para ver las solicitudes"}
              </h2>

              <PublicOrdersGrid
                orders={orders}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                totalPages={totalPages}
                keeper={keeper}
                refreshOrders={refreshOrders}
                isLoading={isLoading}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
