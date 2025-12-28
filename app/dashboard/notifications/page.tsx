/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import DashboardHeader from "../components/DashboardHeader";
import { useUser } from "../context/UserContext";

export default function NotificationsPage() {
  const { user, loading } = useUser();
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "purchase",
      icon: "cart",
      iconColor: "text-green-500",
      title: "New Purchase: Matt Ashimolowo",
      description:
        "A new purchase of $550.00 was successfully facilitated for Matt Ashimolowo.",
      timestamp: "2 hours ago",
      isRead: false,
    },
    {
      id: 2,
      type: "bonus",
      icon: "star",
      iconColor: "text-yellow-500",
      title: "Bonus Alert: Month Performance",
      description:
        "A new purchase of $550.00 was successfully facilitated for Matt Ashimolowo.",
      timestamp: "1 Day ago",
      isRead: false,
    },
    {
      id: 3,
      type: "network",
      icon: "network",
      iconColor: "text-blue-500",
      title: "Network Update: New Sub-agent",
      description: "Pamela Pam has joined your network.",
      timestamp: "October 03, 2025",
      isRead: true,
    },
    {
      id: 4,
      type: "purchase",
      icon: "cart",
      iconColor: "text-green-500",
      title: "New Purchase: James Marsden",
      description:
        "A new purchase of $750.00 was successfully facilitated for James Marsden.",
      timestamp: "September 28, 2025",
      isRead: true,
    },
    {
      id: 5,
      type: "withdrawal",
      icon: "warning",
      iconColor: "text-red-500",
      title: "Action Required: Withdrawal Processed",
      description:
        "Your withdrawal request of $1,500.00 has been processed and sent to your bank.",
      timestamp: "September 20, 2025",
      isRead: true,
    },
  ]);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "cart":
        return (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
        );
      case "star":
        return (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
            />
          </svg>
        );
      case "network":
        return (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
            />
          </svg>
        );
      case "warning":
        return (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
        );
      default:
        return null;
    }
  };

  const markAsRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({ ...notification, isRead: true }))
    );
  };

  const deleteNotification = (id: number) => {
    setNotifications((prev) =>
      prev.filter((notification) => notification.id !== id)
    );
  };

  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      <DashboardHeader title="Notifications" user={user} loading={loading} />

      {/* Main Content */}
      <div className="p-4 md:p-8">
        {/* Filters and Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <div className="relative">
              <select className="w-full sm:w-auto appearance-none bg-white border border-gray-300 rounded-lg px-3 md:px-4 py-2 pr-8 text-xs md:text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#3CB878] focus:border-transparent">
                <option>All Categories</option>
                <option>Purchases</option>
                <option>Network</option>
                <option>Withdrawals</option>
                <option>Bonuses</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                <svg
                  className="w-4 h-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                  />
                </svg>
                <svg
                  className="w-3 h-3 text-gray-400 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>

            <div className="relative">
              <select className="w-full sm:w-auto appearance-none bg-white border border-gray-300 rounded-lg px-3 md:px-4 py-2 pr-8 text-xs md:text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#3CB878] focus:border-transparent">
                <option>All</option>
                <option>Unread</option>
                <option>Read</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                <svg
                  className="w-4 h-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <svg
                  className="w-3 h-3 text-gray-400 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>

          <button
            onClick={markAllAsRead}
            className="bg-[#3CB878] text-white px-4 md:px-6 py-2 rounded-full text-xs md:text-sm font-medium hover:bg-[#2ea366] transition-colors w-full sm:w-auto"
          >
            Mark all as read
          </button>
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`bg-white rounded-lg shadow-sm p-4 md:p-6 hover:shadow-md transition-shadow ${
                !notification.isRead ? "border-l-4 border-[#3CB878]" : ""
              }`}
            >
              <div className="flex items-start gap-3 md:gap-4">
                <div className={`shrink-0 ${notification.iconColor}`}>
                  {getIcon(notification.icon)}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-1">
                    {notification.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-600 mb-2">
                    {notification.description}
                  </p>
                  <p className="text-xs md:text-sm text-gray-500">
                    {notification.timestamp}
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  {!notification.isRead && (
                    <button
                      onClick={() => markAsRead(notification.id)}
                      className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                      title="Mark as read"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </button>
                  )}
                  <button
                    onClick={() => deleteNotification(notification.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete notification"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {notifications.length === 0 && (
          <div className="text-center py-12">
            <svg
              className="w-16 h-16 text-gray-400 mx-auto mb-4"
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
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No notifications
            </h3>
            <p className="text-gray-500">
              You&apos;re all caught up! New notifications will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
