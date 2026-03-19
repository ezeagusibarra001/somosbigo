"use client";
import Badge from "@/app/components/Badge";
import Button from "@/app/components/Button";
import { Card, CardContent, CardHeader } from "@/app/components/ui/Card";
import { useGetKeeperData } from "@/hooks/useGetKeeperTransactions";
import { useGetPublicOrderByOid } from "@/hooks/useGetPublicOrderByOid";
import { OrderStatus } from "@/types/orders.types";
import { Pet } from "@/types/pets.types";
import { getFirstAndLastDate, isoToDdmmyyyy } from "@/utils/app/dates";
import { formatCurrency } from "@/utils/app/money";
import {
  CalendarIcon,
  CurrencyDollarIcon,
  InformationCircleIcon,
  MapPinIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import React, { useContext } from "react";
import { useSimpleOrders } from "../context/SimpleOrderContext";
import Skeleton from "@/app/components/Skeleton";
import Avatar from "@/app/components/Avatar";
import Tooltip from "@/app/components/Tooltip";
import { AuthContext } from "@/context/AuthContext";

export default function SimpleOrdersDetail() {
  const params = useParams();
  const router = useRouter();
  const { loadingOrders, handleApply, location } = useSimpleOrders();
  const { order, isLoading, isError } = useGetPublicOrderByOid(
    params.oid as string,
    location
  );

  const { userData } = useContext(AuthContext);
  const { keeper, isLoading: isLoadingKeeper } = useGetKeeperData();

  const isApplied =
    order &&
    keeper &&
    order.keepers.find((k) => k.KeepersOfPublication.keeperId === keeper.id);

  const isOwner = order?.order.user.id === userData?.id;

  if (isLoading || isError || isLoadingKeeper || !order) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">
          <Skeleton count={4} />
        </h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Detalles de la Publicación</h1>
      <Card className="mb-8">
        <CardHeader>
          <div className="flex flex-col gap-4 md:flex-row justify-between items-center">
            <div>
              <h2 className="text-2xl font-semibold">
                Reserva #{order.order.nroOrden}
              </h2>
              <p className="text-sm text-gray-500">
                Creada el {isoToDdmmyyyy(order.createdAt)}
              </p>
            </div>
            {!isOwner && (
              <div className="max-w-max min-w-44">
                <Button
                  color={isApplied ? "red" : "violet"}
                  variant={isApplied ? "secondary" : "primary"}
                  text={isApplied ? "Cancelar postulación" : "Postularse"}
                  isLoading={loadingOrders.has(order.id)}
                  onClick={() =>
                    handleApply(order.id, !isApplied, () => {
                      router.push("/simple-orders");
                    })
                  }
                />
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium mb-2">
                Información del Servicio
              </h3>
              <p className="flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-gray-500" />
                <p className="w-full">
                  {
                    getFirstAndLastDate(order.order.formOrder.selectedDays)
                      .firstDate
                  }{" "}
                  -{" "}
                  {
                    getFirstAndLastDate(order.order.formOrder.selectedDays)
                      .lastDate
                  }
                </p>
              </p>
              {order.distance !== null && (
                <p className="flex items-center gap-2">
                  <MapPinIcon className="w-5 h-5 text-gray-500" />
                  <p className="w-full">
                    A {order.distance.toFixed(1)} km de ti
                  </p>
                </p>
              )}
              <p className="flex items-center gap-2">
                <CurrencyDollarIcon className="w-5 h-5 text-gray-500" />

                <div className="font-bold text-lg">
                  {formatCurrency(order.totalPrice)}
                </div>
                <Tooltip
                  text={
                    "El precio no incluye la comisión de SomosBigo. Recibiras un total de " +
                    formatCurrency(order.totalPrice * 0.875)
                  }
                >
                  <InformationCircleIcon className="w-4 h-4 text-gray-500" />
                </Tooltip>
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2">
                Información del Cliente
              </h3>
              <p className="flex items-center gap-2">
                <div className="w-12 h-12 aspect-square">
                  <Avatar image={order.order?.user?.photoUrl} />
                </div>
                <p className="w-full">
                  {order.order.user.firstName} {order.order.user.lastName}
                </p>
              </p>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Mascotas</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {order.order.pets.map((pet: Pet) => (
                <Card key={pet.id}>
                  <CardContent className="p-4 flex flex-col items-center">
                    <Link
                      href={`/pets/${pet.id}`}
                      target="_blank"
                      className="mt-4"
                    >
                      <img
                        src={pet.image}
                        alt={pet.name}
                        className="w-16 h-16 mb-2 rounded-full"
                      />
                      <h4 className="font-semibold text-center first-letter:capitalize">
                        {pet.name}
                      </h4>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Mensaje del Cliente</h3>
            <p className="bg-gray-100 p-4 rounded-md first-letter:capitalize">
              {order.message || "Sin mensaje"}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
