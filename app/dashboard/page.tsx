/* eslint-disable @next/next/no-img-element */
"use client";

import DashboardHeader from "./components/DashboardHeader";
import { useUser } from "./context/UserContext";

export default function Dashboard() {
  const { user, loading } = useUser();

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader
        title="Bflexi Investor Dashboard"
        user={user}
        loading={loading}
      />

      {/* Main Content */}
      <div className="p-4 md:p-8 space-y-6 md:space-y-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Available Investment",
              amount: "$0.00",
              lifetime: "",
              icon: "cart",
              color: "text-black",
            },
            {
              title: "Pending ROI",
              amount: "$0.00",
              lifetime: "",
              icon: "gift",
              color: "text- black",
            },
            {
              title: "Lifetime Investment",
              amount: "$0.00",
              lifetime: "",
              icon: "wallet",
              color: "text-[#41A94E]",
            },
            {
              title: "Lifetime ROI",
              amount: "$0.00",
              lifetime: "",
              icon: "pending",
              color: "text-[#FFCD0F]",
            },
          ].map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow"
            >
              <p className="text-gray-600 text-sm mb-2">{card.title}</p>
              <p className={`text-2xl font-bold mb-1 ${card.color}`}>
                {card.amount}
              </p>
              <p className="text-gray-500 text-xs">{card.lifetime}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 w-full h-full gap-5">
          <div className="lg:col-span-2 space-y-5 h-full">
            {/* Agent Tier Card */}
            <div className="bg-white rounded-lg p-4 md:p-6">
              <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-3 md:mb-4">
                Investor Tier: Gold{" "}
              </h2>
              <div className="relative w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="absolute inset-0 bg-yellow-400"
                  style={{ width: "75%" }}
                ></div>
                {/* </div>
              <p className="mt-2 text-sm md:text-base text-gray-600">
                Next Tier: Platinum at $200,000.00
              </p> */}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-5 h-full">
            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 bg-white rounded-lg p-4 md:p-6">
              <button className="bg-primary text-white px-6 py-3 rounded-full gap-2 font-medium hover:bg-primary/90 transition-colors flex items-center justify-center">
                <img src="/cart.svg" alt="" />
                Make Purchase
              </button>
              <button className="bg-primary/10 text-primary px-6 py-3 rounded-full gap-2 font-medium hover:bg-primary/20 transition-colors flex items-center justify-center">
                <img src="/cash.svg" alt="" />
                Request Withdrawal
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6">
          <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">
            Investment Countdown
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center bg-[#F5F7FB] rounded-lg p-6">
            {/* Days Till Maturity */}
            <div>
              <p className="text-sm text-gray-600 mb-2">Days Till Maturity</p>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl md:text-5xl lg:text-[120px] font-bold text-black">
                  0
                </span>
                <span className="text-2xl md:text-3xl font-bold text-black">
                  Days
                </span>
              </div>
            </div>

            {/* Growth Progress */}
            <div className="flex flex-col items-center justify-center">
              <div className="relative w-32 h-32 md:w-40 lg:w-[200px] md:h-40 lg:h-[200px]">
                <svg
                  className="w-full h-full transform -rotate-90"
                  viewBox="0 0 100 100"
                >
                  {/* Background circle */}
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth="8"
                  />
                  {/* Progress circle - 12% */}
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="#22C55E"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 42}`}
                    strokeDashoffset={`${2 * Math.PI * 42 * (1 - 0.12)}`}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl md:text-4xl font-bold text-black">
                    12%
                  </span>
                  <span className="text-sm text-gray-600 mt-1">Growth</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Monthly Earnings Chart */}
        <div className="bg-white rounded-lg shadow p-4 md:p-6">
          <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4 md:mb-6">
            Monthly Earnings Trend (Last 6 Months)
          </h2>
          <div className="h-64 md:h-78 flex items-end justify-between gap-1 md:gap-2">
            {[
              { month: "May", amount: 1200, isGreen: false },
              { month: "June", amount: 1800, isGreen: false },
              { month: "July", amount: 2800, isGreen: true },
              { month: "August", amount: 1500, isGreen: false },
              { month: "September", amount: 2200, isGreen: true },
              { month: "October", amount: 1900, isGreen: false },
            ].map((bar, index) => (
              <div
                key={index}
                className="flex-1 flex flex-col items-center h-full"
              >
                <div className="flex-1 flex items-end w-[50]">
                  <div
                    className={`w-full rounded-t-[10px] ${
                      bar.isGreen ? "bg-primary" : "bg-secondary"
                    }`}
                    style={{
                      height: `${Math.max((bar.amount / 3000) * 100, 10)}%`,
                      minHeight: "20px",
                    }}
                  ></div>
                </div>
                <p className="mt-2 text-xs text-gray-600 whitespace-nowrap">
                  {bar.month}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
