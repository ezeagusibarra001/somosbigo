import { SchedulesSchema } from "@/app/cuidador/perfil/schemas/schedulesSchema";
import { Schedule } from "@/types/schedules.types";
import { useState } from "react";
import { z } from "zod";

export const useValidateScheduleForPetService = (
  schema: z.ZodSchema<SchedulesSchema>,
  petServiceId: string,
  state?: Schedule | null
) => {
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});

  const handleValidation = (data?: Schedule | null) => {
    const currentState = data ?? state;

    if (currentState == null) {
      setErrors({ [petServiceId]: "El estado no existe" });
      return false;
    }

    const serviceData = currentState[petServiceId];
    if (!serviceData) {
      setErrors({
        [petServiceId]: "No se encontreo informacion",
      });
      return false;
    }

    if (serviceData.length === 0) {
      setErrors({
        [petServiceId]: "Servicio incompleto",
      });
      return false;
    }

    const result = schema.safeParse({ [petServiceId]: serviceData });

    if (!result.success) {
      const formattedErrors = result.error.format();
      const newErrors: Partial<Record<string, string>> = {};

      // Type assertion to handle dynamic keys
      const errorKeys = Object.keys(formattedErrors) as Array<
        keyof typeof formattedErrors
      >;
      errorKeys.forEach((key) => {
        const error = formattedErrors[key];
        if (
          error &&
          "_errors" in error &&
          Array.isArray(error._errors) &&
          error._errors.length > 0
        ) {
          newErrors[key as string] = error._errors[0];
        }
      });
      setErrors(newErrors);
      return false;
    }

    setErrors({});
    return true;
  };

  return {
    errorsSchedule: errors,
    handleValidationSchedule: handleValidation,
  };
};
