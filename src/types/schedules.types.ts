export interface ScheduleTime {
  day: number;
  time: string[][];
}

export interface Schedule {
  [x: string]: ScheduleTime[];
}

export interface Time {
  timeIn?: string;
  timeOut?: string;
}

export interface ServiceSchedule {
  day: number;
  time: string[];
}
