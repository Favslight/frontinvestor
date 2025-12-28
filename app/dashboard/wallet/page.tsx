/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
// import Link from "next/link";
import DashboardHeader from "../components/DashboardHeader";
import { useUser } from "../context/UserContext";

export default function WalletPage() {
  const { user, loading } = useUser();
  const [activeFilter, setActiveFilter] = useState("All");

  const allTransactions = [
    {
      date: "2025-10-07",
      description: "Bonus Payout-Q4 Performance",
      type: "Deposit",
      amount: "$0.00",
      isPositive: true,
    },
    {
      date: "2025-10-02",
      description: "Withdrawal to Kuda Bank - Tobi Micheal",
      type: "Withdrawal",
      amount: "$0.00",
      isPositive: false,
    },
    {
      date: "2025-10-05",
      description: "Deposit from PayPal - Sarah Johnson",
      type: "Deposit",
      amount: "$0.00",
      isPositive: true,
    },
    {
      date: "2025-10-07",
      description: "Withdrawal to Cleva MFB - Samuel Adeyemi",
      type: "Withdrawal",
      amount: "$0.00",
      isPositive: false,
    },
    {
      date: "2025-10-09",
      description: "Withdrawal to Zenith Bank - Fatima Balogun",
      type: "Withdrawal",
      amount: "$0.00",
      isPositive: false,
    },
  ];

  // Filter transactions based on active filter
  const filteredTransactions =
    activeFilter === "All"
      ? allTransactions
      : allTransactions.filter((transaction) =>
          activeFilter === "Deposits"
            ? transaction.type === "Deposit"
            : transaction.type === "Withdrawal"
        );

  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      <DashboardHeader title="Bflexi Investor Wallet" user={user} loading={loading} />

      {/* Main Content */}
      <div className="p-4 md:p-8 space-y-6 md:space-y-8">
        {/* Wallet Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Available Balance Card */}
          <div className="relative bg-[#3CB878] rounded-2xl p-6 md:p-8 overflow-hidden">
            <div className="absolute bottom-0 right-0 z-10">
              <img
                src="/pattern.svg"
                alt=""
                className="w-24 h-24 md:w-auto md:h-auto"
              />
            </div>
            <div
              className="absolute inset-0 bg-[url('/pat.png')] opacity-14 bg-repeat"
              style={{ zIndex: 0 }}
            />
            <div className="relative z-10">
              <p className="text-white/80 text-xs md:text-sm mb-2">
                Available Balance
              </p>
              <p className="text-3xl md:text-4xl lg:text-[64px] font-bold text-white mb-4">
                $0.00
              </p>
            </div>
          </div>

          {/* Pending Bonuses Card */}
          <div className="bg-[#1A3C64] relative rounded-2xl p-6 md:p-8 overflow-hidden">
            <div
              className="absolute inset-0 bg-[url('/pat.png')] opacity-14 bg-repeat"
              style={{ zIndex: 0 }}
            />
            <div className="relative z-10">
              <p className="text-white/80 text-xs md:text-sm mb-2">
                Pending Bonuses
              </p>
              <p className="text-3xl md:text-4xl lg:text-[64px] font-bold text-white mb-4">
                $0.00
              </p>
            </div>
          </div>
        </div>

        {/* Request Withdrawal Button */}
        <button className="w-full bg-[#3CB87880] text-[#00000099] py-4 px-6 rounded-full font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
          <img src="/withdraw.svg" alt="" />
          Request Withdrawal
        </button>

        {/* Transaction History */}
        <div>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-4">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900">
              Transaction History
            </h2>
            {/* Filter Buttons */}
            <div className="flex gap-2 px-2 py-1 border border-[#0000001A] rounded-[10px] bg-[#EFEFEF]">
              {["All", "Deposits", "Withdrawals"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 md:px-6 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors ${
                    activeFilter === filter
                      ? "bg-[#FFFFFF] text-black"
                      : " text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Transaction Table */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto -mx-4 md:mx-0">
              <table className="w-full min-w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      DATE
                    </th>
                    <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      DESCRIPTION
                    </th>
                    <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      TYPE
                    </th>
                    <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      AMOUNT
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredTransactions.map((transaction, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap text-xs md:text-sm text-gray-500">
                        {transaction.date}
                      </td>
                      <td className="px-3 md:px-6 py-4 text-xs md:text-sm text-gray-900">
                        {transaction.description}
                      </td>
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 md:px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            transaction.type === "Deposit"
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {transaction.type}
                        </span>
                      </td>
                      <td
                        className={`px-3 md:px-6 py-4 whitespace-nowrap text-xs md:text-sm font-medium ${
                          transaction.isPositive
                            ? "text-green-600"
                            : "text-gray-900"
                        }`}
                      >
                        {transaction.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
