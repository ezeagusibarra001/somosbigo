"use client";
import Button from "../components/Button";
import CardWrapper from "../search/keeper/components/CardWrapper";
import Input from "../components/Input";
import { formatCurrency } from "@/utils/app/money";
import { isoToDdmmyyyy } from "@/utils/app/dates";
import { getTransactionIcon, translateType } from "@/utils/app/wallet";
import {
  useGetKeeperData,
  useGetKeeperTransactions,
} from "@/hooks/useGetKeeperTransactions";
import LoadingWrapper from "../components/LoadingWrapper";
import Paginator from "../components/Paginator";
import { useState } from "react";
import Modal from "../components/Modal";
import toast from "react-hot-toast";
import { api } from "@/config/axios.config";
import { useBeforeUnload } from "@/hooks/useBeforeUnload";

export default function WalletPage() {
  const { keeper, isLoading, refreshKeeper } = useGetKeeperData();
  const {
    transactions,
    currentPage,
    setCurrentPage,
    totalPages,
    isLoadingTransactions,
    refreshTransactions,
  } = useGetKeeperTransactions();
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState<number>(0);
  const [withdrawalLoading, setWithdrawalLoading] = useState(false);

  useBeforeUnload(
    withdrawalLoading,
    "Estás solicitando un retiro. ¿Estás seguro de que quieres salir?"
  );

  const translateStatus = (
    status: string
  ): { label: string; color: string } => {
    switch (status) {
      case "in-process":
        return { label: "En proceso", color: "text-yellow-600" };
      case "done":
        return { label: "Completado", color: "text-green-600" };
      case "rejected":
        return { label: "Rechazado", color: "text-red-600" };
      default:
        return { label: status, color: "text-grey-500" };
    }
  };

  const handleWithdrawal = async () => {
    try {
      setWithdrawalLoading(true);
      const res = await api.post("/transactions", {
        amount: Math.abs(amount),
      });
      console.log(res);
      toast.success("Retiro solicitado con éxito");
    } catch (error: any) {
      console.error(error);
    } finally {
      setWithdrawalLoading(false);
      setAmount(0);
      setOpen(false);
      refreshKeeper();
      refreshTransactions();
    }
  };

  return (
    <div className="container min-h-screen mx-auto p-4 space-y-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Balance Card */}
      <CardWrapper className="p-6 space-y-6 max-h-fit">
        <LoadingWrapper loading={isLoading} count={1} noDots>
          <div>
            <p className="text-gray-600">Dinero disponible</p>
            <div className="flex items-center justify-between">
              <h2 className="text-4xl font-bold">
                {formatCurrency(keeper?.withdrawableBalance) || "$ 0.00"}
              </h2>
            </div>
            <p className="text-gray-600 text-sm">
              {formatCurrency(keeper?.accumulatedBalance) || "$ 0.00"} a
              liquidar
            </p>
          </div>
          <Button text="Retirar dinero" onClick={() => setOpen(true)} />
        </LoadingWrapper>
      </CardWrapper>

      {/* Activity Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Tu última actividad</h2>
        {/* <Input
          placeholder="Buscar"
          onChange={() => {}}
          prefixIcon={<MagnifyingGlassIcon />}
        /> */}
        <LoadingWrapper loading={isLoadingTransactions} count={5}>
          <div className="space-y-4">
            {transactions?.rows?.map((transaction) => {
              const { label, color } = translateStatus(transaction.status);
              const typeLabel = translateType(transaction.type);
              return (
                <CardWrapper key={transaction.id} className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="bg-gray-100 p-2 rounded-full">
                        {getTransactionIcon(transaction.type)}
                      </div>
                      <div>
                        <p className="font-medium">{typeLabel}</p>
                        <p className={`text-sm ${color}`}>Estado: {label}</p>
                        {!!transaction.order && (
                          <p className={`text-sm`}>
                            Nro Orden: {transaction?.order?.nroOrden}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p
                        className={`font-medium ${transaction.amount > 0 ? "text-green-600" : ""}`}
                      >
                        {transaction.amount > 0 ? "+" : ""}
                        {formatCurrency(Math.abs(transaction.amount))}
                      </p>
                      <p className="text-sm text-gray-500">
                        {isoToDdmmyyyy(transaction.updatedAt)}
                      </p>
                    </div>
                  </div>
                </CardWrapper>
              );
            })}
            <Paginator
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => setCurrentPage(page)}
            />
          </div>
        </LoadingWrapper>
      </div>
      <Modal open={open} setOpen={setOpen} noButton>
        <div className="p-4 space-y-4">
          <h2 className="text-xl font-bold">Solicitar un retiro</h2>
          <Input
            placeholder="Monto a retirar"
            onChange={(e) => setAmount(Number(e.target.value))}
            value={amount}
            type="number"
            error={!amount || amount > keeper?.withdrawableBalance}
            errorMessage={
              !amount
                ? "Ingrese un monto"
                : amount > keeper?.withdrawableBalance
                  ? "Monto mayor al disponible"
                  : ""
            }
          />
          <Button
            text="Retirar"
            onClick={handleWithdrawal}
            disabled={
              !amount ||
              amount < 0 ||
              amount > keeper?.withdrawableBalance ||
              withdrawalLoading
            }
            isLoading={withdrawalLoading}
          />
        </div>
      </Modal>
    </div>
  );
}
