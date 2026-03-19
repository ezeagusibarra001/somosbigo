import { api } from "@/config/axios.config";

export const getCuidador = async () => {
  const response = await api.get(`/keepers/current`);
  return response.data.resource;
};

export const createCuidador = async (revalidateSession: Function) => {
  await api.put("/users/current", {
    wannaBeKeeper: true,
  });

  const keeper = await getCuidador();
  await revalidateSession();
  return keeper;
};
