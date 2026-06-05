"use client";

import { BiSearch } from "react-icons/bi";

type CourseSearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

const CourseSearchBar = ({ value, onChange }: CourseSearchBarProps) => {
  return (
    <div className="relative w-full max-w-xl">
      <BiSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="جستجو در عنوان دوره‌ها..."
        className="w-full pr-12 pl-4 py-3 rounded-2xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
      />
    </div>
  );
};

export default CourseSearchBar;
