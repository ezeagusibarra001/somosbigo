import React from "react";

export default function ChatSkeleton() {
  return (
    <div className="flex justify-center items-center mb-4">
      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-500"></div>
      <span className="ml-3 text-sm text-gray-800">Cargando mensajes...</span>
    </div>
  );
}
