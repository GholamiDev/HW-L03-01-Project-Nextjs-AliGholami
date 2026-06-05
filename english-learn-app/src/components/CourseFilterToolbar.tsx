"use client";

import { useEffect, useState } from "react";
import { BiSearch } from "react-icons/bi";

type Filters = {
  search: string;
  level: string;
  language: string;
  sort: string;
};

type Props = {
  levels: string[];
  languages: string[];
  onFilterChange: (filters: Filters) => void;
};

export default function CoursesFilterToolbar({
  levels,
  languages,
  onFilterChange,
}: Props) {
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("");
  const [language, setLanguage] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      onFilterChange({
        search,
        level,
        language,
        sort,
      });
    }, 300);

    return () => clearTimeout(timeout);
  }, [search, level, language, sort, onFilterChange]);

  const clearFilters = () => {
    setSearch("");
    setLevel("");
    setLanguage("");
    setSort("");
  };

  return (
    <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        {/* Search */}
        <div className="relative w-full lg:flex-1">
          <BiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
          <input
            type="text"
            placeholder="جستجو دوره..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-200 py-2.5 pr-10 pl-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Level */}
        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 lg:w-44"
        >
          <option value="">همه سطوح</option>
          {levels.map((lvl) => (
            <option key={lvl} value={lvl}>
              {lvl}
            </option>
          ))}
        </select>

        {/* Language */}
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 lg:w-44"
        >
          <option value="">همه زبان‌ها</option>
          {languages.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>

        {/* Sort */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 lg:w-44"
        >
          <option value="">مرتب‌سازی</option>
          <option value="price_desc">گران‌ترین</option>
          <option value="price_asc">ارزان‌ترین</option>
          <option value="newest">جدیدترین</option>
        </select>

        {/* Clear */}
        <button
          onClick={clearFilters}
          className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-600 transition hover:bg-slate-50"
        >
          پاک کردن
        </button>
      </div>
    </div>
  );
}
