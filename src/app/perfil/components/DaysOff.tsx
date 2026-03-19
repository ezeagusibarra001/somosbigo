import InlineCalendar from "@/app/components/InlineCalendar";
import Skeleton from "@/app/components/Skeleton";
import { api } from "@/config/axios.config";
import { useGetKeeperDaysOff } from "@/hooks/useGetKeeperDaysOff";
import { isoToDdmmyyyy } from "@/utils/app/dates";
import { motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function DaysOff() {
  const [daysOff, setDaysOff] = useState<string[]>([]);
  const { data, isLoading } = useGetKeeperDaysOff();
  const [loading, setLoading] = useState(false);

  const handleUpdateDaysOff = async (dates: Date[]) => {
    try {
      setLoading(true);
      const formatedDays = dates.map(
        (d) => d.toISOString().split(".")[0] + "Z"
      );
      await api.post("/keepers/days-off", { daysOff: formatedDays });
      toast.success("Días de descanso actualizados correctamente");
    } catch (error) {
      console.error("Error updating days off", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (data && data.length > 0) {
      const newDates = data.map((d) => isoToDdmmyyyy(d.date));
      setDaysOff(newDates);
    }
  }, [data]);

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col gap-2"
      >
        <Skeleton count={3} noDots />
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <InlineCalendar
        dates={daysOff}
        onChange={(dates) => setDaysOff(dates)}
        onSaved={handleUpdateDaysOff}
        loading={loading}
      />
    </motion.div>
  );
}
