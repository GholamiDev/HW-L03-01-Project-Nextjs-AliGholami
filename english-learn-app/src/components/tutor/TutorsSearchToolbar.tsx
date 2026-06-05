"use client";

import { FiSearch } from "react-icons/fi";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function TutorsSearchToolbar({ value, onChange }: Props) {
  return (
    <div className="w-full flex justify-between items-center gap-4 bg-white border border-blue-100 shadow-sm rounded-xl p-3 mb-8">
      <div className="flex items-center gap-2 flex-1 bg-blue-50 rounded-lg px-3 py-2 border border-blue-100">
        <FiSearch className="text-blue-500" />

        <input
          type="text"
          placeholder="جستجوی استاد بر اساس نام..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="bg-transparent outline-none w-full text-sm"
        />
      </div>
    </div>
  );
}
