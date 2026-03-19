"use client";
import { useNextCalendarApp, ScheduleXCalendar } from "@schedule-x/react";
import {
  createViewDay,
  createViewMonthAgenda,
  createViewMonthGrid,
  createViewWeek,
} from "@schedule-x/calendar";
import { createEventsServicePlugin } from "@schedule-x/events-service";
import "@schedule-x/theme-default/dist/index.css";
import { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/config/axios.config";
import { AuthContext } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import CalendarSkeleton from "./CalendarSkeleton";
import Metadata from "../components/Metadata";

interface CalendarInterval {
  startDate: string;
  endDate: string;
}

export default function Agenda() {
  const router = useRouter();
  const [calendarInterval, setCalendarInterval] =
    useState<CalendarInterval | null>(null);
  const { userData } = useContext(AuthContext);
  const plugins = [createEventsServicePlugin()];

  const viewDay = createViewDay();
  const viewWeek = createViewWeek();
  const viewMonth = createViewMonthGrid();
  const viewMonthAgenda = createViewMonthAgenda();

  const calendar = useNextCalendarApp(
    {
      calendars: {
        primary: {
          colorName: "primary",
          lightColors: {
            main: "#B278B6",
            container: "#E4CEE5",
            onContainer: "#3E3E3E",
          },
        },
        secondary: {
          colorName: "secondary",
          lightColors: {
            main: "#725174",
            container: "#B278B6",
            onContainer: "#FFFFFF",
          },
        },
      },
      views: [viewDay, viewWeek, viewMonth, viewMonthAgenda],
      events: [],
      defaultView: viewMonth.name,
      locale: "es-ES",
      callbacks: {
        onEventClick: (event) => {
          router.push("/chats");
        },
        onRangeUpdate: async (range) => {
          setCalendarInterval({
            startDate: new Date(range.start).toISOString(),
            endDate: new Date(range.end).toISOString(),
          });
        },
      },
    },
    plugins
  );

  const getEvents = async () => {
    try {
      if (!calendar || !userData) return;
      const queryParams = new URLSearchParams({
        userId: userData.id,
      });
      if (calendarInterval) {
        queryParams.append("startDate", calendarInterval.startDate);
        queryParams.append("endDate", calendarInterval.endDate);
      }
      const { data } = await api.get(`/calendars?${queryParams.toString()}`);
      calendar.events.set(data.resource);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (userData && calendar) getEvents();
  }, [userData, calendar, calendarInterval]);

  if (!calendar || !userData)
    return (
      <div className="w-fit mx-auto md:py-8 px-8">
        <CalendarSkeleton />
      </div>
    );

  return (
    <div className="w-fit mx-auto md:py-8">
      <Metadata
        title={"Tu Agenda de Servicios de Mascotas | SomosBigo"}
        description={
          "Consulta y organiza tu agenda de servicios de cuidado de mascotas en SomosBigo. Gestiona tus reservas y disponibilidad de forma fácil y segura."
        }
      />
      <ScheduleXCalendar calendarApp={calendar} />
    </div>
  );
}
