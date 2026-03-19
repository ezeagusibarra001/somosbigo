export const generateDefaultSchedule = () => {
  const daysOfWeek = [0, 1, 2, 3, 4, 5, 6];
  return daysOfWeek.map((day) => ({
    day,
    time: [["00:00", "23:59"]],
  }));
};

export const generateTimeIntervals = (start: string, end: string) => {
  const intervals = [];
  let [startHour, startMinute] = start.split(":").map(Number);
  const [endHour, endMinute] = end.split(":").map(Number);

  // Agregar el inicio al arreglo de intervalos
  intervals.push(
    `${String(startHour).padStart(2, "0")}:${String(startMinute).padStart(2, "0")}`
  );

  while (
    startHour < endHour ||
    (startHour === endHour && startMinute < endMinute)
  ) {
    startMinute += 30;
    if (startMinute >= 60) {
      startMinute -= 60;
      startHour += 1;
    }

    const timeString = `${String(startHour).padStart(2, "0")}:${String(startMinute).padStart(2, "0")}`;
    if (
      startHour < endHour ||
      (startHour === endHour && startMinute <= endMinute)
    ) {
      intervals.push(timeString);
    }
  }

  return intervals;
};
