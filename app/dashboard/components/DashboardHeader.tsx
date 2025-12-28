/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { User } from "@/lib/types/auth";

interface DashboardHeaderProps {
  title: string;
  user: User | null;
  loading?: boolean;
}

export default function DashboardHeader({
  title,
  user,
  loading = false,
}: DashboardHeaderProps) {
  return (
    <div className="bg-white shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between p-4 md:p-6 gap-4">
        <h1
          className="text-xl md:text-2xl font-bold text-gray-900"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          {title}
        </h1>
        <div className="flex items-center justify-between md:justify-end gap-2 md:gap-4">
          <Link href="/dashboard/notifications" className="relative">
            <svg
              className="w-5 h-5 md:w-6 md:h-6 text-gray-600 hover:text-gray-900 transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
            <span className="absolute top-0 right-0 block h-2 w-2 bg-red-500 rounded-full"></span>
          </Link>
          <div className="flex items-center gap-2 md:gap-3">
            <img
              src={user?.image || "/avatar.svg"}
              alt="Profile"
              width={50}
              height={50}
              className="md:w-[70px] md:h-[70px] rounded-full object-cover"
            />
            <div className="text-left hidden sm:block">
              <p className="font-semibold text-gray-900 text-sm md:text-base">
                {loading
                  ? "Loading..."
                  : user
                  ? `${user.firstName} ${user.lastName}`
                  : "User"}
              </p>
              <p className="text-xs md:text-sm text-gray-600">
                {loading ? "..." : user?.email || ""}
              </p>
              <button className="bg-linear-to-r from-[#3CB878] to-[#1A3C64] text-white px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium hover:opacity-90 transition-colors mt-1 md:mt-2">
                {user?.role === "INVESTOR"
                  ? "Bflexi Investor"
                  : user?.role || "User"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

