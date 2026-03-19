import { api } from "@/config/axios.config";

export const dataURLToFile = (dataURL: string, filename: string) => {
  // Decodificar el dataURL
  const arr = dataURL.split(",");

  const mimeMatch = arr[0].match(/:(.*?);/);
  if (!mimeMatch) {
    return undefined;
  }

  const mime = mimeMatch[1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);

  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }

  // Crear un Blob con los datos binarios
  const blob = new Blob([u8arr], { type: mime });

  // Convertir el Blob en un File
  return new File([blob], filename, { type: mime });
};

export const uploadFileToServer = async (file?: File | string | null) => {
  if (file instanceof Blob) {
    const formData = new FormData();
    formData.append("image", file);
    try {
      const { data } = await api.post("/upload-image", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return data.resource;
    } catch (error) {
      console.error("Error uploading file:", error);
      throw error;
    }
  } else {
    return Promise.resolve(file);
  }
};
