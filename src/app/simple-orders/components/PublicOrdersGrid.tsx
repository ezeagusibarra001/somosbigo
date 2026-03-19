import React from "react";
import Button from "@/app/components/Button";
import Paginator from "@/app/components/Paginator";
import Skeleton from "@/app/components/Skeleton";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/app/components/ui/Card";
import { PublicOrder } from "@/types/publicOrders.types";
import { getFirstAndLastDate, isoToDdmmyyyy } from "@/utils/app/dates";
import { formatCurrency } from "@/utils/app/money";
import { Keeper } from "@/types/keeper.types";
import { useSimpleOrders } from "../context/SimpleOrderContext";
import Slider from "@/app/components/Slider";
import { useRouter } from "next/navigation";

interface PublicOrdersGridProps {
  orders: {
    count: number;
    rows: PublicOrder[];
  };
  currentPage: number;
  setCurrentPage: (page: number) => void;
  totalPages: number;
  keeper: Keeper;
  refreshOrders: () => void;
  isLoading: boolean;
}

export default function PublicOrdersGrid({
  orders,
  currentPage,
  setCurrentPage,
  totalPages,
  keeper,
  refreshOrders,
  isLoading,
}: PublicOrdersGridProps) {
  const router = useRouter();
  const { handleApply, loadingOrders } = useSimpleOrders();

  if (!orders || isLoading) return <Skeleton count={5} />;
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {orders?.rows.map((o: PublicOrder) => {
          const isApplied =
            !!keeper &&
            o.keepers.find(
              (k) => k.KeepersOfPublication.keeperId === keeper.id
            );
          const isOwner = !!keeper && o?.order.user.id === keeper?.userId;
          return (
            <Card
              key={o.id}
              className="mb-4 cursor-pointer"
              onClick={() => router.push(`/simple-orders/${o.orderId}`)}
            >
              <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                  <p className="font-medium text-lg underline">
                    Nº {o.order.nroOrden}
                  </p>
                  <p className="text-sm text-gray-500">
                    {isoToDdmmyyyy(o.createdAt)}
                  </p>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div
                  onClick={(e) => {
                    if (o.order.pets.length > 1) {
                      e.stopPropagation();
                    }
                  }}
                >
                  <Slider
                    slides={o?.order.pets.map((p) => (
                      <img
                        key={p.id}
                        src={p.image}
                        alt={p.name}
                        className="rounded-lg aspect-square max-w-52 mx-auto"
                      />
                    ))}
                    hasImages={o.order.pets.length > 0}
                  />
                </div>
                <h3 className="font-semibold">
                  {o?.order.pets.map((p) => p.name).join(", ")}
                </h3>
                <div className="text-sm text-gray-600">
                  <div>📍 A {o.distance.toFixed(1)} km de ti</div>
                  <div className="flex gap-2">
                    🏠 Servicio:{" "}
                    <p className="first-letter:capitalize">
                      {o.order.petService.name.replaceAll("-", " ")}
                    </p>
                  </div>
                  <div>
                    📅{" "}
                    {
                      getFirstAndLastDate(o.order.formOrder.selectedDays)
                        .firstDate
                    }{" "}
                    -{" "}
                    {
                      getFirstAndLastDate(o.order.formOrder.selectedDays)
                        .lastDate
                    }
                  </div>
                  <div className="font-bold text-lg">
                    💰 {formatCurrency(o.totalPrice)}
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex items-center flex-wrap gap-4">
                <span className="text-sm text-gray-500">
                  {o.keepers.length} postulados
                </span>
                {!!keeper && !isOwner && (
                  <Button
                    color={isApplied ? "red" : "violet"}
                    variant={isApplied ? "secondary" : "primary"}
                    text={isApplied ? "Cancelar postulación" : "Postularse"}
                    isLoading={loadingOrders.has(o.id)} // Comprobar si está cargando
                    onClick={(e) => {
                      e.stopPropagation();
                      handleApply(o.id, !isApplied, refreshOrders);
                    }}
                  />
                )}
              </CardFooter>
            </Card>
          );
        })}
      </div>
      {orders.rows.length > 0 && (
        <Paginator
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </>
  );
}
