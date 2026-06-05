"use client";

import Link from "next/link";
import { BiSearchAlt2, BiBookOpen, BiUserVoice } from "react-icons/bi";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-blue-50 via-white to-indigo-50">
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-10 right-10 w-40 h-40 bg-blue-200 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-56 h-56 bg-purple-200 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
          <div className="text-center lg:text-right">
            <span className="inline-block bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-2 rounded-full mb-5">
              یادگیری هوشمند، آینده روشن
            </span>

            <h1 className="text-4xl md:text-5xl leading-tight font-extrabold text-gray-900 mb-5">
              یادگیری زبان انگلیسی را
              <span className="text-blue-600"> حرفه‌ای </span>
              شروع کن
            </h1>

            <p className="text-gray-600 text-base md:text-lg leading-8 mb-8 max-w-2xl mx-auto lg:mx-0">
              در آکادمی ما به مجموعه‌ای از دوره‌های تخصصی زبان، اساتید حرفه‌ای،
              مقالات آموزشی و تجربه یادگیری مدرن دسترسی داری. همین امروز مسیر
              پیشرفتت را شروع کن.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/courses"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-semibold transition-all shadow-md hover:shadow-lg"
              >
                <BiBookOpen className="text-xl" />
                مشاهده دوره‌ها
              </Link>

              <Link
                href="/tutors"
                className="inline-flex items-center justify-center gap-2 bg-white border border-gray-200 hover:border-blue-400 text-gray-800 px-6 py-3 rounded-2xl font-semibold transition-all"
              >
                <BiUserVoice className="text-xl" />
                آشنایی با اساتید
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-10">
              <div className="bg-white/90 backdrop-blur-sm border border-gray-100 rounded-2xl p-4 shadow-sm">
                <p className="text-2xl font-extrabold text-blue-600">+120</p>
                <p className="text-sm text-gray-500 mt-1">دوره آموزشی</p>
              </div>
              <div className="bg-white/90 backdrop-blur-sm border border-gray-100 rounded-2xl p-4 shadow-sm">
                <p className="text-2xl font-extrabold text-green-600">+40</p>
                <p className="text-sm text-gray-500 mt-1">مدرس فعال</p>
              </div>
              <div className="bg-white/90 backdrop-blur-sm border border-gray-100 rounded-2xl p-4 shadow-sm">
                <p className="text-2xl font-extrabold text-purple-600">+3K</p>
                <p className="text-sm text-gray-500 mt-1">دانشجو</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-4xl border border-gray-100 shadow-xl p-6 md:p-8">
              <div className="grid grid-cols-1 gap-4">
                <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-blue-600 text-white p-3 rounded-xl">
                      <BiSearchAlt2 className="text-2xl" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">
                        جستجوی سریع دوره‌ها
                      </h3>
                      <p className="text-sm text-gray-500">
                        دوره مناسب خودت را راحت پیدا کن
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 leading-7">
                    از بین دوره‌های متنوع، سریع‌ترین مسیر یادگیری را بر اساس
                    نیاز و سطح خودت انتخاب کن.
                  </p>
                </div>

                <div className="bg-green-50 rounded-2xl p-5 border border-green-100">
                  <h3 className="font-bold text-gray-800 mb-2">
                    چرا این آکادمی؟
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• آموزش پروژه‌محور و کاربردی</li>
                    <li>• مدرسین باتجربه و حرفه‌ای</li>
                    <li>• محتوای آموزشی به‌روز</li>
                    <li>• تجربه کاربری سریع و ساده</li>
                  </ul>
                </div>

                <div className="bg-linear-to-r from-indigo-600 to-blue-600 text-white rounded-2xl p-5">
                  <p className="text-sm opacity-90 mb-2">شروع کن و رشد کن</p>
                  <h3 className="text-xl font-bold leading-8">
                    یادگیری امروز، سرمایه‌گذاری برای موفقیت فرداست.
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
