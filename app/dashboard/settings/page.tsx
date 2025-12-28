/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import DashboardHeader from "../components/DashboardHeader";
import { useUser } from "../context/UserContext";

export default function SettingsPage() {
  const { user, loading } = useUser();
  const [activeTab, setActiveTab] = useState<
    "profile" | "security" | "notification"
  >("profile");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      <DashboardHeader title="Settings" user={user} loading={loading} />

      {/* Main Content */}
      <div className="p-4 md:p-8 space-y-4 md:space-y-6">
        {/* Profile Summary Card */}
        <div className="bg-white rounded-lg shadow-sm p-4 md:p-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-center sm:justify-between gap-4">
            <div className="flex items-center space-x-3 md:space-x-4">
              <img
                src={user?.image || "/avatar.svg"}
                alt={user ? `${user.firstName} ${user.lastName}` : "User"}
                className="h-16 w-16 md:h-20 md:w-20 rounded-full border-4 border-gray-200 object-cover"
              />
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                  {loading
                    ? "Loading..."
                    : user
                    ? `${user.firstName} ${user.lastName}`
                    : "User"}
                </h2>
                <p className="text-sm md:text-base text-gray-600">
                  {loading ? "..." : user?.email || ""}
                </p>
                {user && (
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                        user.isVerified
                          ? "bg-[#22C55E] text-white"
                          : "bg-gray-300 text-gray-700"
                      }`}
                    >
                      {user.isVerified ? "Verified" : "Unverified"}
                    </span>
                    {user.role && (
                      <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-primary/10 text-primary">
                        {user.role}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
            <button className="bg-[#3CB87826] border border-primary text-primary px-4 md:px-6 py-2 md:py-3 rounded-lg text-sm md:text-base font-medium hover:bg-[#2ea366] transition-colors flex items-center space-x-2 w-full sm:w-auto justify-center">
              <svg
                className="w-4 h-4 md:w-5 md:h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
              <span>Upload Your Photo</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="border-b border-gray-200 px-4 md:px-6">
            <nav className="flex space-x-4 md:space-x-8 overflow-x-auto">
              <button
                onClick={() => setActiveTab("profile")}
                className={`py-3 md:py-4 px-1 text-sm md:text-base font-medium transition-colors whitespace-nowrap ${
                  activeTab === "profile"
                    ? "border-b-2 border-[#3CB878] text-gray-900"
                    : "border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Profile
              </button>
              <button
                onClick={() => setActiveTab("security")}
                className={`py-3 md:py-4 px-1 text-sm md:text-base font-medium transition-colors whitespace-nowrap ${
                  activeTab === "security"
                    ? "border-b-2 border-[#3CB878] text-gray-900"
                    : "border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Security
              </button>
              <button
                onClick={() => setActiveTab("notification")}
                className={`py-3 md:py-4 px-1 text-sm md:text-base font-medium transition-colors whitespace-nowrap ${
                  activeTab === "notification"
                    ? "border-b-2 border-[#3CB878] text-gray-900"
                    : "border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Notification
              </button>
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-4 md:p-6">
            {activeTab === "profile" && (
              <div className="space-y-4 md:space-y-6">
                {/* Personal Information */}
                <div className="bg-gray-50 rounded-lg p-4 md:p-6">
                  <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">
                    Personal Information
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          First Name
                        </label>
                        <input
                          type="text"
                          value={user?.firstName || ""}
                          disabled
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed"
                          placeholder={loading ? "Loading..." : "N/A"}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Last Name
                        </label>
                        <input
                          type="text"
                          value={user?.lastName || ""}
                          disabled
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed"
                          placeholder={loading ? "Loading..." : "N/A"}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={user?.email || ""}
                          disabled
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed"
                          placeholder={loading ? "Loading..." : "N/A"}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="text"
                          value={user?.phoneNumber || ""}
                          disabled
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed"
                          placeholder={loading ? "Loading..." : "N/A"}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          User Code
                        </label>
                        <input
                          type="text"
                          value={user?.code || ""}
                          disabled
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed"
                          placeholder={loading ? "Loading..." : "N/A"}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Authentication Type
                        </label>
                        <input
                          type="text"
                          value={user?.authType || ""}
                          disabled
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed"
                          placeholder={loading ? "Loading..." : "N/A"}
                        />
                      </div>
                    </div>
                    {user?.referredBy && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Referred By
                        </label>
                        <input
                          type="text"
                          value={user.referredBy}
                          disabled
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed"
                        />
                      </div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-300">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Account Created
                        </label>
                        <input
                          type="text"
                          value={formatDate(user?.createdAt)}
                          disabled
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Last Updated
                        </label>
                        <input
                          type="text"
                          value={formatDate(user?.updatedAt)}
                          disabled
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Application Preferences */}
                <div className="bg-gray-50 rounded-lg p-4 md:p-6">
                  <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">
                    Application Preferences
                  </h3>
                  <div className="space-y-4 md:space-y-6">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Language
                        </label>
                        <p className="text-sm text-gray-500 mb-3">
                          Select your preferred language
                        </p>
                      </div>
                      <select className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#3CB878] focus:border-transparent">
                        <option value="en-us">English (US)</option>
                        <option value="en-uk">English (UK)</option>
                        <option value="es">Spanish</option>
                        <option value="fr">French</option>
                      </select>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Theme
                        </label>
                        <p className="text-sm text-gray-500 mb-3">
                          Choose your preferred theme
                        </p>
                      </div>
                      <div className="flex space-x-4 bg-[#0000000D] p-1 w-full sm:w-auto justify-center sm:justify-start">
                        <button
                          onClick={() => setTheme("light")}
                          className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-sm md:text-base font-medium transition-colors ${
                            theme === "light"
                              ? "bg-white text-gray-900"
                              : "bg-gray-200 text-gray-600 border-2 border-transparent"
                          }`}
                        >
                          Light
                        </button>
                        <button
                          onClick={() => setTheme("dark")}
                          className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-sm md:text-base font-medium transition-colors ${
                            theme === "dark"
                              ? "bg-gray-800 text-white "
                              : " text-gray-600"
                          }`}
                        >
                          Dark
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "security" && (
              <div className="space-y-4 md:space-y-6">
                {/* Password Management */}
                <div className="bg-white rounded-lg shadow-sm p-4 md:p-6">
                  <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">
                    Password Management
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Current Password
                        </label>
                        <input
                          type="password"
                          placeholder="Enter current password"
                          className="w-full px-3 py-2 border bg-[#0000000D] border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3CB878] focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          New Password
                        </label>
                        <input
                          type="password"
                          placeholder="Enter new password"
                          className="w-full px-3 py-2 border bg-[#0000000D] border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3CB878] focus:border-transparent"
                        />
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <button className="bg-[#3CB87840] border border-[#3CB878] text-primary px-4 md:px-6 py-2 rounded-full text-sm md:text-base font-medium hover:bg-[#2ea366] transition-colors">
                        Update Password
                      </button>
                    </div>
                  </div>
                </div>

                {/* Two-Factor Authentication */}
                <div className="bg-white rounded-lg shadow-sm p-4 md:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-2">
                        Two-Factor Authentication
                      </h3>
                      <p className="text-sm">
                        Status:{" "}
                        <span
                          className={`font-medium ${
                            user?.isVerified
                              ? "text-[#3CB878]"
                              : "text-gray-500"
                          }`}
                        >
                          {user?.isVerified
                            ? "Verified Account"
                            : "Unverified Account"}
                        </span>
                      </p>
                      <p className="text-sm text-gray-600 mb-1">
                        Protect your account with an extra layer of security
                      </p>
                    </div>
                    <button className="bg-[#0000000D] border border-[#00000080] text-gray-700 px-4 py-2 rounded-lg text-sm md:text-base font-medium hover:bg-gray-300 transition-colors w-full sm:w-auto">
                      Disable 2FA
                    </button>
                  </div>
                </div>

                {/* Login Activity */}
                <div className="bg-white rounded-lg shadow-sm p-4 md:p-6">
                  <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">
                    Login Activity
                  </h3>
                  <div className="space-y-4">
                    {/* Current Session */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center shrink-0">
                          <svg
                            className="w-5 h-5 md:w-6 md:h-6 text-[#1A3C64D9]"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-sm md:text-base text-gray-900">
                            Chrome on Windows
                          </p>
                          <p className="text-xs md:text-sm text-gray-500">
                            Jos, Plateau State - Current Session
                          </p>
                        </div>
                      </div>
                      <span className="text-[#3CB878] text-xs md:text-sm font-medium shrink-0">
                        Active Now
                      </span>
                    </div>

                    {/* Previous Session */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center shrink-0">
                          <svg
                            className="w-5 h-5 md:w-6 md:h-6 text-[#1A3C64D9]"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-sm md:text-base text-gray-900">
                            Bflexi App on Android
                          </p>
                          <p className="text-xs md:text-sm text-gray-500">
                            Jos, Plateau State - 20-10-2025
                          </p>
                        </div>
                      </div>
                      <span className="text-gray-400 text-xs md:text-sm shrink-0">
                        Ended
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "notification" && (
              <div className="space-y-4 md:space-y-6">
                <div className="bg-white rounded-lg shadow-sm p-4 md:p-6">
                  <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-2">
                    Notification Preferences
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 md:mb-6">
                    Choose how you want to be notified.
                  </p>
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 bg-gray-50 rounded-lg">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm md:text-base text-gray-900 mb-1">
                          New Bonuses
                        </h4>
                        <p className="text-xs md:text-sm text-gray-500">
                          Be notified when you receive a new performance bonus
                          or incentive.
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer shrink-0">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          defaultChecked
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#3CB878]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#3CB878]"></div>
                      </label>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 bg-gray-50 rounded-lg">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm md:text-base text-gray-900 mb-1">
                          Network Activity
                        </h4>
                        <p className="text-xs md:text-sm text-gray-500">
                          Receive an alert when someone joins your network or
                          makes their first purchase.
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer shrink-0">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          defaultChecked
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#3CB878]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#3CB878]"></div>
                      </label>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 bg-gray-50 rounded-lg">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm md:text-base text-gray-900 mb-1">
                          Purchase Updates
                        </h4>
                        <p className="text-xs md:text-sm text-gray-500">
                          Get updates on the status of the purchases made by
                          through your agent link.
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer shrink-0">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#3CB878]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#3CB878]"></div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-end gap-3 sm:gap-4 sm:space-x-0">
          <button className="px-4 md:px-6 py-2 md:py-3 border border-gray-300 text-gray-700 rounded-full text-sm md:text-base font-medium hover:bg-gray-50 transition-colors w-full sm:w-auto">
            Cancel
          </button>
          <button className="px-4 md:px-6 py-2 md:py-3 bg-[#3CB878] text-white rounded-full text-sm md:text-base font-medium hover:bg-[#2ea366] transition-colors w-full sm:w-auto">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
