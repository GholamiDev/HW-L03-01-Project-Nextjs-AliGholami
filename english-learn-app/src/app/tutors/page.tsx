"use client";

import { useEffect, useMemo, useState } from "react";
import api from "@/app/services/api";
import TutorCard from "@/components/TutorCard";
import TutorsSearchToolbar from "@/components/tutor/TutorsSearchToolbar";
import TutorSkeleton from "@/components/loading/TutorSkeleton";

const TutorsPage = () => {
  const [tutors, setTutors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchTutors = async () => {
      try {
        const res = await api.tutorsList();

        console.log("RAW res:", res);
        console.log("res.data:", (res as any)?.data);

        const payload = (res as any)?.data ?? res;
        const list = Array.isArray(payload)
          ? payload
          : Array.isArray(payload?.results)
            ? payload.results
            : [];

        setTutors(list);
        // console.log(tutors.profile_picture);
      } catch (err) {
        console.error("خطا در دریافت لیست اساتید", err);
        setTutors([]); // امن
      } finally {
        setLoading(false);
      }
    };

    fetchTutors();
  }, []);

  const filteredTutors = useMemo(() => {
    if (!search) return tutors;

    return tutors.filter((tutor) => {
      const name =
        (tutor?.user?.first_name || "") + " " + (tutor?.user?.last_name || "");

      return name.toLowerCase().includes(search.toLowerCase());
    });
  }, [search, tutors]);

  return (
    <div className="min-h-[80vh] w-full flex justify-center bg-linear-to-b from-blue-50 to-white">
      <div className="w-full max-w-7xl mx-3 mt-24 mb-12">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-3 flex items-center gap-3 text-blue-900">
            <span className="w-2 h-8 bg-blue-600 rounded-full"></span>
            اساتید مجرب ما
          </h1>

          <p className="text-gray-500">
            از بین اساتید تاییدشده، استاد مناسب خود را انتخاب کنید.
          </p>
        </div>

        <TutorsSearchToolbar value={search} onChange={setSearch} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {loading ? (
            Array.from({ length: 12 }).map((_, i) => <TutorSkeleton key={i} />)
          ) : filteredTutors.length > 0 ? (
            filteredTutors.map((tutor: any) => (
              <TutorCard
                key={tutor.id}
                id={tutor.id}
                avatarUrl={tutor.profile_picture}
                fullName={`${tutor.user.first_name} ${tutor.user.last_name}`}
                email={tutor.user.email}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-10 text-gray-500">
              استادی با این نام پیدا نشد
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TutorsPage;
