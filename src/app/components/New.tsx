import React from "react";

export default function New({ createdAt }: { createdAt?: Date }) {
  const isNew = () => {
    if (!createdAt) {
      return false;
    }
    const createdAtDate = new Date(createdAt);
    if (isNaN(createdAtDate.getTime())) {
      return false;
    }
    const today = new Date();
    const diffInMs = today.getTime() - createdAtDate.getTime();
    const diffInDays = diffInMs / (1000 * 60 * 60 * 24);
    return diffInDays < 30;
  };
  if (isNew()) {
    return (
      <div className="bg-yellow rounded-full w-fit px-3 text-sm py-1 text-white">
        NUEVO
      </div>
    );
  }
}
