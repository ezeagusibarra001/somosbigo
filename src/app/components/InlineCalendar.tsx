"use client";

import { motion, AnimatePresence } from "framer-motion";
import DatePicker, { registerLocale } from "react-datepicker";
import { es } from "date-fns/locale/es";
import { useEffect, useState, useCallback } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/Card";
import { BookmarkIcon, CalendarIcon } from "@heroicons/react/24/outline";
import Badge from "./Badge";
import Button from "./Button";

registerLocale("es", es);

interface Props {
  onChange: (dates: string[]) => void;
  dates: string[];
  onSaved: (dates: Date[]) => void;
  loading?: boolean;
}

export default function InlineCalendar({
  onChange,
  dates,
  onSaved,
  loading,
}: Props) {
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    setSelectedDates(
      dates.map((date) => {
        const [day, month, year] = date.split("/");
        return new Date(Number(year), Number(month) - 1, Number(day));
      })
    );
  }, [dates]);

  const toggleDate = useCallback((date: Date | null) => {
    if (date) {
      setSelectedDates((prevDates) => {
        const index = prevDates.findIndex(
          (d) => d.getTime() === date.getTime()
        );
        if (index !== -1) {
          setHasChanges(true);
          return prevDates.filter((_, i) => i !== index);
        } else {
          setHasChanges(true);
          return [...prevDates, date];
        }
      });
    }
  }, []);

  const handleSave = useCallback(() => {
    const parsedDates = selectedDates.map((date: Date) => {
      const day = date.getDate().toString().padStart(2, "0");
      const month = (date.getMonth() + 1).toString().padStart(2, "0");
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    });
    onChange(parsedDates);
    setHasChanges(false);
    onSaved(selectedDates);
  }, [selectedDates, onChange]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-md mx-auto"
    >
      <Card>
        <CardHeader>
          <h2 className="flex items-center space-x-2">
            <CalendarIcon className="w-10 h-10 text-grey-500" />
            <h3 className="font-semibold">
              Selecciona los días que no estés disponible para prestar servicio
            </h3>
          </h2>
        </CardHeader>
        <CardContent className="w-full flex flex-col justify-center items-center">
          <DatePicker
            inline
            selected={null}
            onChange={toggleDate}
            highlightDates={selectedDates}
            locale="es"
            shouldCloseOnSelect={false}
          />
        </CardContent>
        <CardFooter className="flex flex-col gap-4 w-full">
          <Badge
            text={`${selectedDates.length} ${selectedDates.length === 1 ? "día" : "días"} seleccionado${selectedDates.length !== 1 && "s"}`}
          />
          <AnimatePresence>
            {hasChanges && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
              >
                <Button
                  onClick={handleSave}
                  text="Guardar cambios"
                  isLoading={loading}
                  disabled={loading}
                />
              </motion.div>
            )}
            {loading && (
              <p className="text-center text-sm text-grey-400">Guardando...</p>
            )}
          </AnimatePresence>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
