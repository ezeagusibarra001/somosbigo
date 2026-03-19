import { z } from "zod";

// Define the schema for a single time interval
const timeIntervalSchema = z
  .tuple([
    z.string().refine((val) => val !== "", {
      message: "Time cannot be an empty string",
    }),
    z.string().refine((val) => val !== "", {
      message: "Time cannot be an empty string",
    }),
  ])
  .refine(([start, end]) => start < end, {
    message: "Start time must be earlier than end time",
  });

// Define the schema for a daily schedule
const dayScheduleSchema = z.object({
  day: z.number().int().min(0).max(6), // 0 for Sunday, 1 for Monday, ..., 6 for Saturday
  time: z.array(timeIntervalSchema).nonempty({
    message: "At least one time interval is required",
  }),
});

// Define the schema for the complete schedule
export const schedulesSchema = z
  .record(z.array(dayScheduleSchema))
  .refine(
    (value) =>
      Object.entries(value).every(
        ([key, array]) =>
          array.length > 0 &&
          array.every((daySchedule) =>
            daySchedule.time.every(([start, end]) => start !== "" && end !== "")
          )
      ),
    {
      message:
        "At least one entry must have a non-empty array and time intervals cannot contain empty strings",
    }
  )
  .nullable()
  .refine((value) => value !== null, {
    message: "Obligatorio",
  });

export type SchedulesSchema = z.infer<typeof schedulesSchema>;
