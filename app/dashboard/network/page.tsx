/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import DashboardHeader from "../components/DashboardHeader";
import { useUser } from "../context/UserContext";

export default function NetworkPage() {
  const { user, loading } = useUser();
  const [activeTab, setActiveTab] = useState<"list" | "hierarchy">("list");

  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      <DashboardHeader
        title="Bflexi Investor Network"
        user={user}
        loading={loading}
      />

      {/* Main Content */}
      <div className="p-4 md:p-8 space-y-6 md:space-y-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Total Sub-Agents",
              amount: "3 / 5",
              lifetime: "+10%",
              icon: "cart",
              color: "text-black",
            },
            {
              title: "Total Commission Earned",
              amount: "$2,876.05",
              lifetime: "+8.5%",
              icon: "gift",
              color: "text- black",
            },
            {
              title: "Total Network Purchases",
              amount: "$67,890.00",
              lifetime: "+15.2%",
              icon: "wallet",
              color: "text-[#41A94E]",
            },
          ].map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow"
            >
              <p className="text-gray-600 text-sm mb-2">{card.title}</p>
              <p className={`text-2xl font-bold mb-1`}>{card.amount}</p>
              <p className="text-[#41A94E] text-xs">{card.lifetime}</p>
            </div>
          ))}
        </div>

        {/* Sub-Agent List Section */}
        <div className="bg-white rounded-lg shadow-sm">
          {/* Tabs */}
          <div className="border-b border-gray-200 px-4 md:px-6">
            <div className="flex space-x-4 md:space-x-8 overflow-x-auto">
              <button
                onClick={() => setActiveTab("list")}
                className={`py-3 md:py-4 px-1 text-sm md:text-base font-medium transition-colors whitespace-nowrap ${
                  activeTab === "list"
                    ? "border-b-2 border-[#3CB878] text-gray-900"
                    : "border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Sub-Agent List
              </button>
              <button
                onClick={() => setActiveTab("hierarchy")}
                className={`py-3 md:py-4 px-1 text-sm md:text-base font-medium transition-colors whitespace-nowrap ${
                  activeTab === "hierarchy"
                    ? "border-b-2 border-[#3CB878] text-gray-900"
                    : "border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Network Hierarchy
              </button>
            </div>
          </div>

          {activeTab === "list" && (
            <>
              {/* Filters and Search */}
              <div className="p-4 md:p-6 border-b border-gray-200">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg
                        className="h-5 w-5 text-gray-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                      </svg>
                    </div>
                    <input
                      type="text"
                      placeholder="Search by customer name or ID..."
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-[#3CB878] focus:border-[#3CB878] sm:text-sm"
                    />
                  </div>

                  <select className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#3CB878] focus:border-[#3CB878]">
                    <option>Filter by Status</option>
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>

                  <select className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#3CB878] focus:border-[#3CB878]">
                    <option>Sort by Commission</option>
                    <option>Highest First</option>
                    <option>Lowest First</option>
                  </select>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto -mx-4 md:mx-0">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        SUB-AGENT
                      </th>
                      <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        STATUS
                      </th>
                      <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        PURCHASES
                      </th>
                      <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        COMMISSION
                      </th>
                      <th className="px-3 md:px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        ACTION
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {/* Tobi Micheal */}
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2 md:space-x-3">
                          <img
                            src="/avatar.svg"
                            alt="Tobi Micheal"
                            className="h-8 w-8 md:h-10 md:w-10 rounded-full"
                          />
                          <span className="font-medium text-xs md:text-sm text-gray-900">
                            Tobi Micheal
                          </span>
                        </div>
                      </td>
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2 py-0.5 md:px-2.5 md:py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Active
                        </span>
                      </td>
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap text-xs md:text-sm text-gray-900 font-medium">
                        $17,042.00
                      </td>
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap text-xs md:text-sm text-gray-900 font-medium">
                        $470.00
                      </td>
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap text-right">
                        <button className="text-gray-400 hover:text-gray-600">
                          <svg
                            className="w-4 h-4 md:w-5 md:h-5"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                          </svg>
                        </button>
                      </td>
                    </tr>

                    {/* Matt Ashimolowo */}
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2 md:space-x-3">
                          <img
                            src="/avatar.svg"
                            alt="Matt Ashimolowo"
                            className="h-8 w-8 md:h-10 md:w-10 rounded-full"
                          />
                          <span className="font-medium text-xs md:text-sm text-gray-900">
                            Matt Ashimolowo
                          </span>
                        </div>
                      </td>
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2 py-0.5 md:px-2.5 md:py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          Inactive
                        </span>
                      </td>
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap text-xs md:text-sm text-gray-900 font-medium">
                        $9,200.00
                      </td>
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap text-xs md:text-sm text-gray-900 font-medium">
                        $250.00
                      </td>
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap text-right">
                        <button className="text-gray-400 hover:text-gray-600">
                          <svg
                            className="w-4 h-4 md:w-5 md:h-5"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                          </svg>
                        </button>
                      </td>
                    </tr>

                    {/* Pamelà Pam */}
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2 md:space-x-3">
                          <img
                            src="/avatar.svg"
                            alt="Pamelà Pam"
                            className="h-8 w-8 md:h-10 md:w-10 rounded-full"
                          />
                          <span className="font-medium text-xs md:text-sm text-gray-900">
                            Pamelà Pam
                          </span>
                        </div>
                      </td>
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2 py-0.5 md:px-2.5 md:py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Active
                        </span>
                      </td>
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap text-xs md:text-sm text-gray-900 font-medium">
                        $12,500.00
                      </td>
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap text-xs md:text-sm text-gray-900 font-medium">
                        $320.00
                      </td>
                      <td className="px-3 md:px-6 py-4 whitespace-nowrap text-right">
                        <button className="text-gray-400 hover:text-gray-600">
                          <svg
                            className="w-4 h-4 md:w-5 md:h-5"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === "hierarchy" && (
            <div className="p-4 md:p-8 min-h-screen">
              <div className="max-w-7xl mx-auto relative">
                {/* Tier 1 - You */}
                <div className="flex justify-center mb-8 md:mb-12 relative z-10">
                  <div className="rounded-lg shadow-lg p-4 md:p-6 text-center w-full max-w-[280px] md:w-72">
                    <img
                      src="/avatar.svg"
                      alt="You"
                      className="h-16 w-16 md:h-20 md:w-20 rounded-full mx-auto mb-3 md:mb-4 border-4 border-white"
                    />
                    <h3 className="text-gray-900 font-bold text-sm mb-1">
                      Matt Ashimolowo
                    </h3>
                    <p className="text-gray-500 text-xs mb-3">Tier 2 Agent</p>
                    <div className="bg-gray-50 rounded-lg p-2 mt-2">
                      <p className="text-gray-700 text-xs md:text-sm">
                        <span className="text-gray-500">Commission:</span>{" "}
                        $2,876.05
                      </p>
                      <p className="text-gray-700 text-xs md:text-sm mt-1">
                        <span className="text-gray-500">Sub-Agents:</span> 3
                      </p>
                    </div>
                  </div>
                </div>

                {/* Connection line from Tier 1 */}
                {/* <div className="absolute top-56 left-1/2 -translate-x-1/2 w-px h-8 bg-gray-500 z-0"></div> */}

                {/* Horizontal connector */}
                {/* <div className="absolute top-60 left-1/4 right-1/4 h-px bg-gray-500 z-0"></div> */}

                {/* Tier 2 Agents */}
                <div className="flex flex-col md:flex-row md:justify-around gap-6 md:gap-0 mb-12 md:mb-16 relative z-10">
                  {/* Tobi Micheal */}
                  <div className="relative mx-auto md:mx-0">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-8 bg-gray-500 z-0 hidden md:block"></div>
                    <div className="bg-white rounded-lg shadow-md p-4 md:p-6 text-center w-full max-w-[240px] md:w-56 relative z-10">
                      <img
                        src="/avatar.svg"
                        alt="Tobi Micheal"
                        className="h-12 w-12 md:h-16 md:w-16 rounded-full mx-auto mb-2 md:mb-3 border-2 border-gray-200"
                      />
                      <h3 className="text-gray-900 font-bold text-xs md:text-sm mb-1">
                        Tobi Micheal
                      </h3>
                      <p className="text-gray-500 text-xs mb-2 md:mb-3">
                        Tier 2 Agent
                      </p>
                      <div className="bg-gray-50 rounded-lg p-2 mt-2">
                        <p className="text-gray-700 text-xs md:text-sm">
                          <span className="text-gray-500">Commission:</span>{" "}
                          $470.00
                        </p>
                        <p className="text-gray-700 text-xs md:text-sm mt-1">
                          <span className="text-gray-500">Sub-Agents:</span> 2
                        </p>
                      </div>
                    </div>

                    {/* Lines from Tobi to his sub-agents */}
                    {/* <div className="absolute top-full left-1/2 -translate-x-1/2 w-px h-8 bg-gray-500 mt-6"></div>
                    <div
                      className="absolute top-full left-0 right-0 w-full h-px bg-gray-500"
                      style={{ top: "calc(100% + 38px)" }}
                    ></div> */}
                  </div>

                  {/* Matt Ashimolowo */}
                  <div className="relative mx-auto md:mx-0">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-8 bg-gray-500 z-0 hidden md:block"></div>
                    <div className="bg-white rounded-lg shadow-md p-4 md:p-6 text-center w-full max-w-[240px] md:w-56 relative z-10">
                      <img
                        src="/avatar.svg"
                        alt="Matt Ashimolowo"
                        className="h-12 w-12 md:h-16 md:w-16 rounded-full mx-auto mb-2 md:mb-3 border-2 border-gray-200"
                      />
                      <h3 className="text-gray-900 font-bold text-xs md:text-sm mb-1">
                        Matt Ashimolowo
                      </h3>
                      <p className="text-gray-500 text-xs mb-2 md:mb-3">
                        Tier 2 Agent
                      </p>
                      <div className="bg-gray-50 rounded-lg p-2 mt-2">
                        <p className="text-gray-700 text-xs md:text-sm">
                          <span className="text-gray-500">Commission:</span>{" "}
                          $250.00
                        </p>
                        <p className="text-gray-700 text-xs md:text-sm mt-1">
                          <span className="text-gray-500">Sub-Agents:</span> 0
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Pamela Pam */}
                  <div className="relative mx-auto md:mx-0">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-8 bg-gray-500 z-0 hidden md:block"></div>
                    <div className="bg-white rounded-lg shadow-md p-4 md:p-6 text-center w-full max-w-[240px] md:w-56 relative z-10">
                      <img
                        src="/avatar.svg"
                        alt="Pamela Pam"
                        className="h-12 w-12 md:h-16 md:w-16 rounded-full mx-auto mb-2 md:mb-3 border-2 border-gray-200"
                      />
                      <h3 className="text-gray-900 font-bold text-xs md:text-sm mb-1">
                        Pamela Pam
                      </h3>
                      <p className="text-gray-500 text-xs mb-2 md:mb-3">
                        Tier 2 Agent
                      </p>
                      <div className="bg-gray-50 rounded-lg p-2 mt-2">
                        <p className="text-gray-700 text-xs md:text-sm">
                          <span className="text-gray-500">Commission:</span>{" "}
                          $320.00
                        </p>
                        <p className="text-gray-700 text-xs md:text-sm mt-1">
                          <span className="text-gray-500">Sub-Agents:</span> 1
                        </p>
                      </div>
                    </div>

                    {/* Line from Pamela to her sub-agent */}
                    {/* <div className="absolute top-full left-1/2 -translate-x-1/2 w-px h-8 bg-gray-500 mt-6"></div> */}
                  </div>
                </div>

                {/* Tier 3 Agents */}
                <div className="flex flex-col md:flex-row md:justify-around gap-6 md:gap-0 relative z-10">
                  {/* Tobi's sub-agents */}
                  <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center md:justify-start">
                    <div className="relative mx-auto sm:mx-0">
                      <div className="bg-white rounded-lg shadow-md p-3 md:p-4 text-center w-full max-w-[200px] md:w-48 mt-0 md:mt-8">
                        <img
                          src="/avatar.svg"
                          alt="Seun Anuwe"
                          className="h-12 w-12 md:h-14 md:w-14 rounded-full mx-auto mb-2 border-2 border-gray-200"
                        />
                        <h3 className="text-gray-900 font-bold text-xs md:text-sm mb-1">
                          Seun Anuwe
                        </h3>
                        <p className="text-gray-500 text-xs mb-2">
                          Tier 3 Agent
                        </p>
                        <span className="inline-flex items-center px-2 py-0.5 md:px-2.5 md:py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Active
                        </span>
                      </div>
                    </div>

                    <div className="relative mx-auto sm:mx-0">
                      <div className="bg-white rounded-lg shadow-md p-3 md:p-4 text-center w-full max-w-[200px] md:w-48 mt-0 md:mt-8">
                        <img
                          src="/avatar.svg"
                          alt="Hans Bellington"
                          className="h-12 w-12 md:h-14 md:w-14 rounded-full mx-auto mb-2 border-2 border-gray-200"
                        />
                        <h3 className="text-gray-900 font-bold text-xs md:text-sm mb-1">
                          Hans Bellington
                        </h3>
                        <p className="text-gray-500 text-xs mb-2">
                          Tier 3 Agent
                        </p>
                        <span className="inline-flex items-center px-2 py-0.5 md:px-2.5 md:py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          Inactive
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Empty space */}
                  <div className="hidden md:block w-56"></div>

                  {/* Pamela's sub-agent */}
                  <div className="relative mx-auto md:mx-0">
                    <div className="bg-white rounded-lg shadow-md p-3 md:p-4 text-center w-full max-w-[200px] md:w-48 mt-0 md:mt-8">
                      <img
                        src="/avatar.svg"
                        alt="Arike Ednut"
                        className="h-12 w-12 md:h-14 md:w-14 rounded-full mx-auto mb-2 border-2 border-gray-200"
                      />
                      <h3 className="text-gray-900 font-bold text-xs md:text-sm mb-1">
                        Arike Ednut
                      </h3>
                      <p className="text-gray-500 text-xs mb-2">Tier 3 Agent</p>
                      <span className="inline-flex items-center px-2 py-0.5 md:px-2.5 md:py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Active
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
