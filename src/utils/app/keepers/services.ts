import {
  FormAlojamiento,
  FormGuarderia,
  FormPaseos,
  FormVisitasEnCasa,
  CompleteFormAlojamiento,
  CompleteFormGuarderia,
  CompleteFormPaseos,
  CompleteFormVisitas,
} from "@/types/global.types";
import { isValidDateInFutureOf } from "../dates";

export function isFormAlojamiento(
  form: FormAlojamiento | FormVisitasEnCasa | FormGuarderia
): form is FormAlojamiento {
  return (form as FormAlojamiento).checkin !== undefined;
}

export function isFormVisitas(
  form: FormAlojamiento | FormVisitasEnCasa | FormGuarderia
): form is FormVisitasEnCasa {
  return (form as FormVisitasEnCasa).selectedDates !== undefined;
}

export function isFormPaseos(
  form: FormPaseos | FormAlojamiento | FormVisitasEnCasa | FormGuarderia
): form is FormPaseos {
  return (form as FormPaseos).selectedDates !== undefined;
}

export function isFormGuarderia(
  form: FormAlojamiento | FormVisitasEnCasa | FormGuarderia
): form is FormGuarderia {
  return (form as FormGuarderia).hourin !== undefined;
}

export const validateForm = (
  completeForm:
    | CompleteFormAlojamiento
    | CompleteFormVisitas
    | CompleteFormPaseos
) => {
  return (
    completeForm.form.location == null ||
    completeForm.form.phone === null ||
    completeForm.form.phone === "" ||
    completeForm.form.name === "" ||
    completeForm.form.checkin == "" ||
    completeForm.form.checkout == "" ||
    !isValidDateInFutureOf(
      completeForm.form.checkout,
      completeForm.form.checkin
    ) ||
    ((completeForm.dogs[0]?.age == null ||
      completeForm.dogs[0]?.race == null ||
      completeForm.dogs[0]?.size == null) &&
      completeForm.cats &&
      completeForm.cats[0]?.age == null)
  );
};

export const validateFormVisitas = (completeForm: CompleteFormVisitas) => {
  return (
    completeForm.form.location == null ||
    completeForm.form.phone === null ||
    completeForm.form.phone === "" ||
    completeForm.form.checkin == "" ||
    completeForm.form.checkout == "" ||
    completeForm.form.name === "" ||
    completeForm.form.selectedDates.length === 0 ||
    ((completeForm.dogs[0]?.age == null ||
      completeForm.dogs[0]?.race == null ||
      completeForm.dogs[0]?.size == null) &&
      completeForm.cats &&
      completeForm.cats[0]?.age == null)
  );
};

export const validateFormGuarderia = (completeForm: CompleteFormGuarderia) => {
  return (
    completeForm.form.location == null ||
    completeForm.form.phone === null ||
    completeForm.form.phone === "" ||
    completeForm.form.name === "" ||
    completeForm.form.checkin == "" ||
    completeForm.form.checkout == "" ||
    completeForm.form.selectedDates.length === 0 ||
    ((completeForm.dogs[0]?.age == null ||
      completeForm.dogs[0]?.race == null ||
      completeForm.dogs[0]?.size == null) &&
      completeForm.cats &&
      completeForm.cats[0]?.age == null)
  );
};

export const validateFormPaseos = (completeForm: CompleteFormPaseos) => {
  return (
    completeForm.form.location == null ||
    completeForm.form.phone === null ||
    completeForm.form.phone === "" ||
    completeForm.form.checkin == "" ||
    completeForm.form.checkout == "" ||
    completeForm.form.name === "" ||
    completeForm.form.selectedDates.length === 0 ||
    completeForm.dogs[0]?.age == null ||
    completeForm.dogs[0]?.race == null ||
    completeForm.dogs[0]?.size == null
  );
};
