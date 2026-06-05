"use client";

import { BiTimeFive } from "react-icons/bi";
import { findNextClass, formatHoursFromNow } from "@/lib/schedule";

export type Weekday =
  | "Saturday"
  | "Sunday"
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday";

export interface CourseForSchedule {
  id: number;
  title: string;
  schedule_day: Weekday;
  schedule_start: string;
}

export default function NextClassCard({
  courses,
}: {
  courses: CourseForSchedule[];
}) {
  const next = findNextClass(courses);
  if (!next) return null;

  const now = new Date();
  const whenText = formatHoursFromNow(next.date, now);

  const timeFa = next.date.toLocaleTimeString("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const dayFa = next.date.toLocaleDateString("fa-IR", { weekday: "long" });

  return (
    <div className="bg-white w-full mx-auto md:w-2xl rounded-2xl p-5 shadow-sm border border-slate-100 flex items-center justify-between hover:shadow-[0px_0px_10px_10px_rgba(0,0,0,.25)] transition .4s">
      <div className="flex items-center gap-3">
        <div className="bg-indigo-50 text-indigo-600 p-3 rounded-xl">
          <BiTimeFive size={24} />
        </div>
        <div>
          <div className="text-sm text-slate-500">کلاس بعدی</div>
          <div className="font-bold text-slate-900">
            {`«${next.course.title}» ساعت ${timeFa} (${dayFa})`}
          </div>
          <div className="text-xs text-slate-500 mt-1">{whenText}</div>
        </div>
      </div>
    </div>
  );
}
