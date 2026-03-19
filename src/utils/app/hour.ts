const validateTimeRange = (startTime: string, endTime: string): boolean => {
  try {
    const [startHour, startMinute] = startTime.split(":").map(Number);
    const [endHour, endMinute] = endTime.split(":").map(Number);

    const isStartTimeBeforeEndTime =
      startHour < endHour || (startHour === endHour && startMinute < endMinute);

    return (
      isWithinValidRange(startHour, startMinute) &&
      isWithinValidRange(endHour, endMinute) &&
      isStartTimeBeforeEndTime
    );
  } catch (error) {
    return false;
  }
};

const isWithinValidRange = (hour: number, minute: number): boolean => {
  return 0 <= hour && hour <= 23 && 0 <= minute && minute <= 59;
};

const isTimePlus0800 = (startTime: string) => {
  const [startHour, startMinute] = startTime.split(":").map(Number);
  return startHour > 8 || (startHour === 8 && startMinute >= 0);
};

const isTimeMinus2000 = (endTime: string) => {
  const [endHour, endMinute] = endTime.split(":").map(Number);
  return endHour < 20 || (endHour === 20 && endMinute <= 0);
};

export {
  validateTimeRange,
  isWithinValidRange,
  isTimeMinus2000,
  isTimePlus0800,
};
