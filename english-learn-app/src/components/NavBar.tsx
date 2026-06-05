"use client";

import Link from "next/link";
import NavLink from "./NavLink";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { logout as logoutAction } from "@/app/store/authSlice";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BiUserCircle } from "react-icons/bi";
import { FaChalkboardTeacher } from "react-icons/fa";
import { toast } from "react-toastify";
import api from "@/app/services/api";
import { getDashboardPath, getUserDisplayName } from "@/lib/auth-helpers";

const NavBar = () => {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const user = useAppSelector((state) => state.auth.user);
  const loading = useAppSelector((state) => state.auth.loading);

  const dispatch = useAppDispatch();
  const router = useRouter();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await api.logout();
      dispatch(logoutAction());
      setIsDropdownOpen(false);
      toast.success("با موفقیت خارج شدید");
      router.push("/login");
      router.refresh();
    } catch {
      dispatch(logoutAction());
      setIsDropdownOpen(false);
      router.push("/");
      router.refresh();
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="fixed left-0 right-0 top-0 z-50 flex w-full justify-center border-b border-gray-100 bg-white/90 p-5 text-lg backdrop-blur-md">
      <div className="flex w-3xl items-center justify-between lg:w-5xl">
        <div className="flex">
          <NavLink href="/" title="صفحه اصلی" />
          <NavLink href="/courses" title="دوره ها" />
          <NavLink href="/tutors" title="اساتید" />
          <NavLink href="/blog" title="بلاگ" />
        </div>

        <div className="flex items-center">
          {loading ? (
            <div className="text-sm text-slate-400">...</div>
          ) : isAuthenticated && user ? (
            <div className="relative" ref={dropdownRef}>
              <div
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex cursor-pointer items-center gap-2 rounded-md border-b border-t border-white px-2 py-1 text-sm text-gray-700 transition-all hover:border-amber-600"
              >
                <button className="cursor-pointer text-sm text-gray-700 transition-all hover:text-amber-600">
                  {getUserDisplayName(user)}
                </button>

                {user.is_teacher ? (
                  <FaChalkboardTeacher size={25} color="gray" />
                ) : (
                  <BiUserCircle size={25} color="gray" />
                )}
              </div>

              {isDropdownOpen && (
                <div className="absolute left-0 z-150 mt-2 w-48 rounded-lg border border-gray-100 bg-white py-2 shadow-xl">
                  <Link
                    href={getDashboardPath(user)}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    پروفایل کاربری
                  </Link>

                  <Link
                    href={user.is_teacher ? "/tutor/edit" : "/student/edit"}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    ویرایش پروفایل
                  </Link>

                  <button
                    className="block w-full cursor-pointer px-4 py-2 text-right text-sm text-red-600 hover:bg-red-50"
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                  >
                    {isLoggingOut ? "در حال خروج..." : "خروج"}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                className="ml-2 text-sm text-gray-500 transition-all hover:text-black"
                href="/login"
              >
                ورود
              </Link>
              {" | "}
              <Link
                className="mr-2 text-sm text-gray-500 transition-all hover:text-black"
                href="/register"
              >
                ثبت نام
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default NavBar;
