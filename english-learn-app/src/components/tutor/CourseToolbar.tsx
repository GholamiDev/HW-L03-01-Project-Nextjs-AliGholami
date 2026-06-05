"use client";

import { BiSearch } from "react-icons/bi";

export type CourseFilters = {
  q: string;
  language: string;
  level: string;
};

export default function CourseToolbar({
  value,
  onChange,
  languages,
  levels,
}: {
  value: CourseFilters;
  onChange: (next: CourseFilters) => void;
  languages: string[];
  levels: string[];
}) {
  return (
    <div className="max-w-5xl mx-auto px-3 mb-6">
      <div className="bg-white border border-slate-100 rounded-2xl p-4 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-xl px-3 py-2 flex-1">
          <BiSearch className="text-slate-400" />
          <input
            value={value.q}
            onChange={(e) => onChange({ ...value, q: e.target.value })}
            placeholder="جستجو در دوره‌ها..."
            className="bg-transparent outline-none w-full text-sm"
          />
        </div>

        <div className="flex gap-3">
          <select
            className="bg-slate-50 border border-slate-100 rounded-xl px-3 py-2 text-sm cursor-pointer"
            value={value.language}
            onChange={(e) => onChange({ ...value, language: e.target.value })}
          >
            <option value="all">همه زبان‌ها</option>
            {languages.map((l) => (
              <option key={l} value={l}>
                {l.toUpperCase()}
              </option>
            ))}
          </select>

          <select
            className="bg-slate-50 border border-slate-100 rounded-xl px-3 py-2 text-sm cursor-pointer"
            value={value.level}
            onChange={(e) => onChange({ ...value, level: e.target.value })}
          >
            <option value="all">همه سطح‌ها</option>
            {levels.map((lv) => (
              <option key={lv} value={lv}>
                {lv}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
