"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { getCourses } from "@/app/services/course.services";
import CourseCard from "@/components/CourseCard";
import HeroSection from "@/components/home/HeroSection";
import CourseSearchBar from "@/components/home/CourseSearchBar";
import LatestArticles from "@/components/home/LatestArticles";
import { BiBookAlt, BiRightArrowAlt } from "react-icons/bi";
import CommentsSlider from "@/components/home/CommentSlider";
import api from "./services/api";

type Course = {
  id: number;
  title: string;
  description: string;
  price_per_toman: number;
  level: string;
  image?: string | null;
  tutorName?: string;
};

export default function Home() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [coursesData, tutorsData] = await Promise.all([
          api.coursesList(),
          api.tutorsList(),
        ]);

        const rawCourses = Array.isArray(coursesData)
          ? coursesData
          : coursesData?.results || [];
        const tutors = Array.isArray(tutorsData)
          ? tutorsData
          : tutorsData?.results || [];

        const tutorMap = tutors.reduce(
          (acc, tutor) => {
            acc[tutor.id] = tutor.user.first_name + tutor.user.last_name;
            return acc;
          },
          {} as Record<number, string>,
        );
        console.log(tutorMap);

        const enrichedCourses = rawCourses.map((c: any) => ({
          ...c,
          tutorName: tutorMap[c.tutor.id] || "مدرس ناشناس",
        }));

        setCourses(enrichedCourses);
      } catch (err) {
        console.error(err);
        setError("خطا در دریافت اطلاعات");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  const filteredCourses = useMemo(() => {
    return courses
      .filter((course) =>
        course.title.toLowerCase().includes(search.toLowerCase()),
      )
      .slice(0, 6);
  }, [courses, search]);

  return (
    <main className=" min-h-screen">
      <HeroSection />
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-center justify-between gap-4 flex-wrap mb-8">
          <div>
            <span className="text-blue-600 font-semibold text-sm">
              دوره‌های آموزشی
            </span>
            <h2 className="text-3xl text-gray-900 font-extrabold mt-2 ">
              جدیدترین دوره‌ها
            </h2>
            <p className="text-gray-500 mt-2 text-sm dark:text-gray-400">
              جستجو کن و بهترین دوره مناسب خودت را پیدا کن
            </p>
          </div>

          <Link
            href="/courses"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold"
          >
            مشاهده همه دوره‌ها
            <BiRightArrowAlt className="text-xl" />
          </Link>
        </div>

        <div className="mb-10">
          <CourseSearchBar value={search} onChange={setSearch} />
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse rounded-3xl border border-gray-100 dark:bg-slate-800 bg-white overflow-hidden dark:border-slate-700 shadow-sm"
              >
                <div className="h-40 bg-gray-200" />
                <div className="p-4 space-y-4">
                  <div className="h-4 w-3/4 bg-gray-200 rounded" />
                  <div className="h-4 w-1/2 bg-gray-200 rounded" />
                  <div className="h-10 w-full bg-gray-200 rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-600 border border-red-100 rounded-2xl p-4 text-sm">
            {error}
          </div>
        ) : filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <CourseCard
                key={course.id}
                id={course.id}
                title={course.title}
                level={course.level}
                description={course.description}
                price={course.price_per_toman}
                image={course.image}
                tutor_name={course.tutorName}
                // tutor_id={}
                showTutor={true}
              />
            ))}
          </div>
        ) : (
          <div className="bg-gray-50 dark:bg-slate-800 border border-gray-100 rounded-2xl dark:border-slate-700 p-8 text-center">
            <div className="flex justify-center mb-3">
              <div className="bg-blue-50 p-4 rounded-full">
                <BiBookAlt className="text-3xl text-blue-600" />
              </div>
            </div>
            <h3 className="font-bold text-gray-800 text-lg mb-2">
              دوره‌ای پیدا نشد
            </h3>
            <p className="text-sm text-gray-500">
              عنوان دیگری جستجو کن یا همه دوره‌ها را مشاهده کن.
            </p>
          </div>
        )}
      </section>

      <LatestArticles />
      <CommentsSlider />
    </main>
  );
}
