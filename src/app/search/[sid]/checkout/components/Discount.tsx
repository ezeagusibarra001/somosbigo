import React, { useState } from "react";
import toast from "react-hot-toast";
import TextField from "@/app/components/TextField";
import Button from "@/app/components/Button";
import { useSearch } from "@/app/search/context/SearchContext";
import { api } from "@/config/axios.config";

export default function Discount({
  callback,
}: {
  callback: (discount: number, code: string) => void;
}) {
  const { code, setCode, setCoupon } = useSearch();
  const [loading, setLoading] = useState(false);

  const handleApply = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/discounts/${code}`);
      setCoupon(data.resource);
      const discount = data.resource.discount;
      callback(discount, code);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-3 gap-6">
      <div className="col-span-2">
        <TextField
          onChange={(e) => setCode(e.target.value)}
          value={code}
          placeholder="Ingrese su código de descuento"
          borderRadius="rounded-md"
        />
      </div>
      <Button
        isLoading={loading}
        disabled={code === "" || loading}
        text="Aplicar"
        onClick={handleApply}
      />
    </div>
  );
}
