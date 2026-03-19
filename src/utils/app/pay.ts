import { api } from "@/config/axios.config";
import { Order } from "@/types/orders.types";
import toast from "react-hot-toast";

export const generateLink = async (order: Order) => {
  try {
    if (!order?.paidPrice) {
      throw new Error("");
    }
    const res = await api.post("/mercadopago/checkout", {
      totalPrice: +order?.paidPrice,
      orderId: order.id,
    });
    return res.data.resource;
  } catch (error) {
    console.error(error);
  }
};

export const handlePagar = async (order: Order) => {
  try {
    if (order) {
      const url = await generateLink(order);
      window.open(url || "", "_blank");
    }
  } catch (error) {
    console.error(error);
  }
};
