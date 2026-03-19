import { Order, SelectedDay } from "@/types/api.types";
import { ISelectedDay } from "@/types/orders.types";

export const convertToISO8601 = (dateStr: string) => {
  // Split the input date string
  const [day, month, year] = dateStr.split("/").map(Number);

  // Create a new Date object
  const date = new Date(Date.UTC(year, month - 1, day));

  // Format the date object to ISO 8601 format
  const iso8601Str = date.toISOString().split(".")[0] + "Z";

  return iso8601Str;
};

export const isoToDdmmyyyy = (
  isoDateStr?: Date | string,
  addTime?: boolean
): string => {
  if (!isoDateStr) return "";

  let dateStr;

  if (isoDateStr instanceof Date) {
    // Convert the Date object to ISO string (YYYY-MM-DDTHH:mm:ss.sssZ)
    dateStr = isoDateStr.toISOString();
  } else {
    // Assume the string is in ISO format, and split it to get the date part
    dateStr = isoDateStr;
  }

  // Split the ISO date string into date and time components
  const [datePart, timePart] = dateStr.split("T");
  // Split the date part into components
  const [year, month, day] = datePart.split("-");
  // Format the date as DD/MM/YYYY
  let formattedDate = `${day}/${month}/${year}`;

  if (addTime) {
    // Get the current time in HH:mm:ss format
    const currentTime = new Date().toTimeString().split(" ")[0];
    // Add the time to the formatted date
    formattedDate += ` ${currentTime}`;
  }

  return formattedDate;
};

export const calculateAge = (isoDateStr?: Date | string) => {
  if (!isoDateStr) return "";
  var fechaNac = new Date(isoDateStr);
  if (!fechaNac) return "";
  var hoy = new Date();

  // Calcular la diferencia en años
  var edad = hoy.getFullYear() - fechaNac.getFullYear();

  // Ajustar si la persona no ha cumplido años aún este año
  var mes = hoy.getMonth() - fechaNac.getMonth();
  if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNac.getDate())) {
    edad--;
  }

  return edad;
};

export const compareCreatedAt = (orderA: Order, orderB: Order) => {
  const dateA = new Date(orderA.createdAt);
  const dateB = new Date(orderB.createdAt);
  if (!dateA || !dateB) {
    return 0;
  }
  if (dateA < dateB) {
    return 1;
  } else if (dateA > dateB) {
    return -1;
  }
  return 0;
};

export const parseDateStringToTime = (timeString: string) => {
  if (!timeString) return null;
  const [hours, minutes] = timeString.split(":").map(Number);
  const date = new Date();
  date.setHours(hours);
  date.setMinutes(minutes);
  return date;
};

export const parseDateStringToDate = (dateString: string) => {
  if (!dateString) return null;
  const parts = dateString.split("/");
  const day = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1; // Months are zero-based in JavaScript Date objects
  const year = parseInt(parts[2], 10);
  const date = new Date(year, month, day);
  return date;
};

export const isValidDateInFutureOf = (
  input: string,
  dateToCompare: string
): boolean => {
  if (!isValidDate(input) || !isValidDate(dateToCompare)) {
    return false;
  }

  const currentDate = parseDate(dateToCompare);
  const inputDate = parseDate(input);

  if (!inputDate || !currentDate) {
    return true;
  }

  currentDate.setHours(0, 0, 0, 0);
  inputDate.setHours(0, 0, 0, 0);

  return inputDate > currentDate;
};

export const isValidDate = (input: string) => {
  if (input == "") return true;
  if (input?.length < 10) return false;

  // Regular expression for the DD/MM/YYYY format
  const dateRegex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;

  if (!dateRegex.test(input)) {
    return false;
  }

  // Attempt to parse the date to check if it's a valid date
  const parts = input.split("/");
  const day = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1; // Months are 0-based (0 = January)
  const year = parseInt(parts[2], 10);
  const parsedDate = new Date(year, month, day);

  if (
    isNaN(parsedDate.getDate()) || // Invalid date
    parsedDate.getFullYear() !== year || // Year may differ (e.g., 00 for 2000)
    parsedDate.getMonth() !== month || // Month may differ
    parsedDate.getDate() !== day // Day may differ
  ) {
    return false;
  }

  return true;
};

export const parseDate = (input: string): Date | null => {
  const parts = input.split("/");
  const day = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1;
  const year = parseInt(parts[2], 10);

  if (isNaN(day) || isNaN(month) || isNaN(year)) {
    return null;
  }

  return new Date(year, month, day);
};

export function obtenerDiasOcupados(
  checkin: string,
  checkout: string
): string[] {
  const diasOcupados: string[] = [];
  if (!checkin || !checkout) {
    return [];
  }
  const fechaInicioParts = checkin?.split("/");
  const fechaFinParts = checkout?.split("/");

  const fechaInicio = new Date(
    parseInt(fechaInicioParts[2]),
    parseInt(fechaInicioParts[1]) - 1,
    parseInt(fechaInicioParts[0])
  );

  const fechaFin = new Date(
    parseInt(fechaFinParts[2]),
    parseInt(fechaFinParts[1]) - 1,
    parseInt(fechaFinParts[0])
  );

  for (
    let fechaActual = fechaInicio;
    fechaActual <= fechaFin;
    fechaActual.setDate(fechaActual.getDate() + 1)
  ) {
    const dia = fechaActual.getDate().toString().padStart(2, "0");
    const mes = (fechaActual.getMonth() + 1).toString().padStart(2, "0");
    const anio = fechaActual.getFullYear();
    diasOcupados.push(`${dia}/${mes}/${anio}`);
  }
  return diasOcupados;
}

export const esMayorDe18 = (fechaNacimiento: string) => {
  if (!fechaNacimiento) return false;

  const hoy = new Date();
  const fecha = new Date(fechaNacimiento);

  let diferenciaAnios = hoy.getFullYear() - fecha.getFullYear();

  const mesActual = hoy.getMonth();
  const diaActual = hoy.getDate();
  const mesNacimiento = fecha.getMonth();
  const diaNacimiento = fecha.getDate();

  if (
    mesActual < mesNacimiento ||
    (mesActual === mesNacimiento && diaActual < diaNacimiento)
  ) {
    diferenciaAnios--;
  }

  return diferenciaAnios >= 18;
};

export const calculateDateDifference = (
  checkinDateString: string,
  checkoutDateString: string
): number => {
  const checkinDate = parseDate(checkinDateString);
  const checkoutDate = parseDate(checkoutDateString);

  if (!checkinDate || !checkoutDate) {
    return 0;
  }

  const oneDay = 24 * 60 * 60 * 1000;
  const diffInDays = Math.round(
    Math.abs((checkinDate.getTime() - checkoutDate.getTime()) / oneDay)
  );
  return diffInDays;
};

export const getDayOfWeek = (dateStr: string) => {
  const date = parseDate(dateStr);
  if (!date) {
    return 0;
  }
  const dayIndex = date.getUTCDay();
  return dayIndex;
};

export const getFirstAndLastDate = (
  selectedDays?: ISelectedDay[] | SelectedDay[]
) => {
  if (!selectedDays || selectedDays.length === 0) {
    return { firstDate: "", lastDate: "" };
  }

  const sortedDays = selectedDays.sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const firstDate = isoToDdmmyyyy(sortedDays[0].date);
  const lastDate = isoToDdmmyyyy(sortedDays[sortedDays.length - 1].date);

  return { firstDate, lastDate };
};

export const getHourAndMinutes = (date: Date) => {
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  return `${hours}:${minutes}`;
};

export const timeSince = (date: Date): string => {
  const now = new Date();
  const previousDate = new Date(date);
  const seconds = Math.floor((now.getTime() - previousDate.getTime()) / 1000);

  const intervals = [
    { label: "año", seconds: 31536000 },
    { label: "mes", seconds: 2592000 },
    { label: "semana", seconds: 604800 },
    { label: "día", seconds: 86400 },
    { label: "hora", seconds: 3600 },
    { label: "minuto", seconds: 60 },
  ];

  for (const interval of intervals) {
    const intervalCount = Math.floor(seconds / interval.seconds);
    if (intervalCount >= 1) {
      return ` ${intervalCount} ${interval.label}${intervalCount > 1 ? "s" : ""}`;
    }
  }

  return " unos segundos";
};

export const getShortDate = (date: Date) => {
  const mesesAbreviados = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const dia = date.getDate();
  const mes = mesesAbreviados[date.getMonth()];
  const año = date.getFullYear() % 100;

  return {
    dia: dia,
    mes: mes,
    año: año,
  };
};
