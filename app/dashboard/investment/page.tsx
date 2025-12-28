/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import DashboardHeader from "../components/DashboardHeader";
import { useUser } from "../context/UserContext";
import {
  getInvestmentOptions,
  createInvestment,
  getInvestmentHistory,
} from "@/lib/api/investment";
import { InvestmentPlan, InvestmentHistory } from "@/lib/types/investment";
import toast from "react-hot-toast";

export default function PurchasesPage() {
  const { user, loading: userLoading } = useUser();
  const [plans, setPlans] = useState<InvestmentPlan[]>([]);
  const [loadingPlans, setLoadingPlans] = useState(true);
  const [investmentHistory, setInvestmentHistory] = useState<
    InvestmentHistory[]
  >([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<string>("");
  const [amount, setAmount] = useState("1000");
  const [hasReadTerms, setHasReadTerms] = useState(false);
  const [isInvesting, setIsInvesting] = useState(false);

  // Load Paystack inline script
  useEffect(() => {
    // Check if script is already loaded
    if (
      document.querySelector(
        'script[src="https://js.paystack.co/v1/inline.js"]'
      )
    ) {
      return;
    }

    const script = document.createElement("script");
    script.src = "https://js.paystack.co/v1/inline.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup script on unmount if it exists
      const existingScript = document.querySelector(
        'script[src="https://js.paystack.co/v1/inline.js"]'
      );
      if (existingScript && existingScript.parentNode) {
        existingScript.parentNode.removeChild(existingScript);
      }
    };
  }, []);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoadingPlans(true);
        const response = await getInvestmentOptions();
        setPlans(response.data);

        // Set default selected plan to first one if available
        if (response.data.length > 0) {
          setSelectedPlan(response.data[0].type);
          setAmount(response.data[0].min.toString());
        }
      } catch (error) {
        console.error("Failed to fetch investment plans:", error);
        let errorMessage = "Failed to load investment plans";
        if (error && typeof error === "object" && "message" in error) {
          errorMessage = (error as { message: string }).message;
        } else if (error instanceof Error) {
          errorMessage = error.message;
        }
        toast.error(errorMessage);
      } finally {
        setLoadingPlans(false);
      }
    };

    fetchPlans();
  }, []);

  // Fetch investment history
  const fetchInvestmentHistory = async () => {
    try {
      setLoadingHistory(true);
      const response = await getInvestmentHistory();
      setInvestmentHistory(response.data);
    } catch (error) {
      console.error("Failed to fetch investment history:", error);
      let errorMessage = "Failed to load investment history";
      if (error && typeof error === "object" && "message" in error) {
        errorMessage = (error as { message: string }).message;
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }
      toast.error(errorMessage);
    } finally {
      setLoadingHistory(false);
    }
  };

  useEffect(() => {
    fetchInvestmentHistory();
  }, []);

  const currentPlan = plans.find((plan) => plan.type === selectedPlan);

  // Helper function to format plan type for display (e.g., "BRONZE" -> "Bronze")
  const formatPlanName = (type: string) => {
    return type.charAt(0) + type.slice(1).toLowerCase();
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };
  const formatCurrencyNgn = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const formatInput = (value: string) => {
    const numericValue = value.replace(/[^0-9.]/g, "");
    return numericValue;
  };

  const amountValue = parseFloat(amount) || 0;
  const calculatedReturn = currentPlan
    ? (amountValue * currentPlan.returnRate) / 100
    : 0;
  const totalReturn = amountValue + calculatedReturn;

  const getMaturityDate = () => {
    if (!currentPlan) return "N/A";
    const date = new Date();
    date.setMonth(date.getMonth() + currentPlan.duration);
    const day = date.getDate();
    const dayWithOrdinal =
      day +
      (day === 1 || day === 21 || day === 31
        ? "st"
        : day === 2 || day === 22
        ? "nd"
        : day === 3 || day === 23
        ? "rd"
        : "th");
    return date
      .toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
      })
      .replace(/\d+/, dayWithOrdinal);
  };

  const findAppropriatePlan = (amount: number): InvestmentPlan | null => {
    if (amount <= 0 || plans.length === 0) return null;

    // Find a plan where the amount fits within min and max
    const suitablePlan = plans.find(
      (plan) => amount >= plan.min && (plan.max === null || amount <= plan.max)
    );

    return suitablePlan || null;
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    // Remove dollar sign, spaces, and commas
    value = value.replace(/[$, ]/g, "");
    const numericValue = formatInput(value);
    setAmount(numericValue);

    // If there's a valid numeric value, check if we need to adjust the plan
    if (numericValue) {
      const newAmount = parseFloat(numericValue);
      if (!isNaN(newAmount) && newAmount > 0) {
        // Check if current plan can accommodate this amount
        if (
          currentPlan &&
          (newAmount < currentPlan.min ||
            (currentPlan.max !== null && newAmount > currentPlan.max))
        ) {
          // Amount is outside current plan's range, find appropriate plan
          const appropriatePlan = findAppropriatePlan(newAmount);
          if (appropriatePlan) {
            setSelectedPlan(appropriatePlan.type);
            toast.success(
              `Switched to ${formatPlanName(
                appropriatePlan.type
              )} plan to match your investment amount`,
              { duration: 3000 }
            );
          } else {
            // No plan found that can accommodate this amount
            const lastPlan = plans[plans.length - 1];
            const maxAmount =
              lastPlan?.max === null
                ? "unlimited"
                : `$${lastPlan.max.toLocaleString()}`;
            toast.error(
              `Investment amount must be between $${plans[0]?.min.toLocaleString()} and ${maxAmount}`,
              { duration: 4000 }
            );
          }
        }
      }
    }
  };

  const displayAmount = amountValue > 0 ? amountValue.toLocaleString() : "";

  const handleInvest = async () => {
    if (!currentPlan || !hasReadTerms) return;

    // Validate amount
    if (amountValue < currentPlan.min) {
      toast.error(
        `Minimum investment amount is ${formatCurrency(currentPlan.min)}`
      );
      return;
    }

    if (currentPlan.max !== null && amountValue > currentPlan.max) {
      toast.error(
        `Maximum investment amount is ${formatCurrency(currentPlan.max)}`
      );
      return;
    }

    setIsInvesting(true);
    try {
      const response = await createInvestment({
        amount: amountValue,
        investment: currentPlan._id,
      });

      // Open Paystack payment popup
      if (response.data) {
        // Declare PaystackPop type
        interface PaystackPop {
          setup: (options: {
            key: string;
            email: string;
            amount: number;
            ref: string;
            currency?: string;
            onClose?: () => void;
            callback?: (response: {
              status: string;
              reference: string;
            }) => void;
          }) => {
            openIframe: () => void;
          };
        }

        const PaystackPop = (window as Window & { PaystackPop?: PaystackPop })
          .PaystackPop;

        if (!PaystackPop) {
          toast.error("Payment service unavailable. Please refresh the page.");
          setIsInvesting(false);
          return;
        }

        const handler = PaystackPop.setup({
          key: response.data.key,
          email: response.data.email,
          amount: Math.round(response.data.amount), // Convert to integer (kobo/cents)
          ref: response.data.ref,
          currency: "NGN", // Assuming Nigerian Naira
          onClose: () => {
            setIsInvesting(false);
            toast("Payment window closed. You can try again when ready.", {
              icon: "ℹ️",
            });
          },
          callback: (paymentResponse: {
            status: string;
            reference: string;
          }) => {
            // Payment successful
            setIsInvesting(false);
            if (paymentResponse.status === "success") {
              toast.success(
                "Payment successful! Your investment has been processed."
              );
              // Refetch investment history to show the new investment
              fetchInvestmentHistory();
            } else {
              toast.error(
                "Payment verification failed. Please contact support."
              );
            }
          },
        });

        handler.openIframe();
      } else {
        toast.error("Payment initialization failed. Please try again.");
        setIsInvesting(false);
      }
    } catch (error) {
      console.error("Investment failed:", error);
      let errorMessage = "Failed to process investment";
      if (error && typeof error === "object" && "message" in error) {
        errorMessage = (error as { message: string }).message;
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }
      toast.error(errorMessage);
    } finally {
      setIsInvesting(false);
    }
  };

  if (userLoading || loadingPlans) {
    return (
      <div className="min-h-screen bg-[#f6f7fb]">
        <DashboardHeader
          title="Bflexi Investments"
          user={user}
          loading={userLoading}
        />
        <div className="p-4 md:p-8 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-gray-600">Loading investment plans...</p>
          </div>
        </div>
      </div>
    );
  }

  if (plans.length === 0) {
    return (
      <div className="min-h-screen bg-[#f6f7fb]">
        <DashboardHeader
          title="Bflexi Investments"
          user={user}
          loading={userLoading}
        />
        <div className="p-4 md:p-8 text-center">
          <p className="text-gray-600">
            No investment plans available at the moment.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      <DashboardHeader
        title="Bflexi Investments"
        user={user}
        loading={userLoading}
      />

      {/* Main Content */}
      <div className="p-4 md:p-8 space-y-8">
        {/* Explore Investment Plans Section */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Explore Investment Plans
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {plans.map((plan) => (
              <button
                key={plan._id}
                onClick={() => {
                  setSelectedPlan(plan.type);
                  setAmount(plan.min.toString());
                }}
                className={`bg-white hover:bg-[#3CB87826] rounded-lg p-6 text-left transition-all ${
                  selectedPlan === plan.type
                    ? "border-2 border-[#22C55E] bg-[#F0FDF4]"
                    : "border-2 border-transparent hover:border-gray-200"
                }`}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {formatPlanName(plan.type)}
                </h3>
                <p className="text-lg font-semibold text-[#3CB878] mb-4">
                  {plan.returnRate}% Return Rate
                </p>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <img src="/check.svg" alt="" />
                    <p>Duration: {plan.duration} Months</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <img src="/check.svg" alt="" />
                    <p>
                      Min/Max: ${plan.min.toLocaleString()}
                      {plan.max ? ` - $${plan.max.toLocaleString()}` : "+"}
                    </p>
                  </div>
                  {plan.example && (
                    <div className="flex items-center gap-2">
                      <img src="/check.svg" alt="" />
                      <p className="text-gray-900">Example: {plan.example}</p>
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
          <div className="flex gap-4 text-sm">
            <Link href="#" className="text-[#00000063] underline">
              Terms and Conditions
            </Link>
            <Link href="#" className="text-[#00000063] underline">
              Risk Disclosure Statement
            </Link>
          </div>
        </div>

        {/* Enter Amount Section */}
        <div className="bg-white rounded-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2">Enter Amount</h3>
          <p className="text-sm text-gray-600 mb-4">
            Input Your amount digits or Min/Max of the selected plan.
          </p>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-primary font-semibold">
              $
            </span>
            <input
              type="text"
              value={displayAmount}
              onChange={handleAmountChange}
              className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-lg"
              placeholder="Enter amount"
            />
          </div>
        </div>

        {/* Calculated Return and Maturity Date Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Calculated Return
            </h3>
            <p className="text-3xl font-bold text-[#22C55E]">
              {formatCurrency(calculatedReturn)}
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Maturity Date
            </h3>
            <p className="text-2xl font-bold text-gray-900">
              {getMaturityDate()}
            </p>
          </div>
        </div>

        {/* Confirm Investment Section */}
        <div className="bg-white rounded-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Confirm Investment
          </h3>
          <p className="text-sm text-gray-600 mb-6">
            Review the details below and confirm.
          </p>
          <div className="bg-[#F5F7FB] rounded-lg p-6 mb-6">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Plan:</span>
                <span className="font-semibold text-gray-900">
                  {currentPlan ? formatPlanName(currentPlan.type) : "N/A"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Amount:</span>
                <span className="font-semibold text-gray-900">
                  {formatCurrency(amountValue)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Duration:</span>
                <span className="font-semibold text-gray-900">
                  {currentPlan?.duration || 0} Months
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Expected Total Return:</span>
                <span className="font-semibold text-primary">
                  {formatCurrency(totalReturn)}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 mb-6">
            <input
              type="checkbox"
              id="terms"
              checked={hasReadTerms}
              onChange={(e) => setHasReadTerms(e.target.checked)}
              className="w-5 h-5 text-primary rounded focus:ring-primary"
            />
            <label htmlFor="terms" className="text-sm text-gray-700">
              I have read the{" "}
              <Link href="#" className="text-[#00000099] underline">
                Terms & Privacy
              </Link>
            </label>
          </div>
          <button
            onClick={handleInvest}
            disabled={
              isInvesting ||
              !hasReadTerms ||
              !currentPlan ||
              amountValue < currentPlan.min ||
              (currentPlan.max !== null && amountValue > currentPlan.max)
            }
            className="w-full md:w-[20%] bg-[#22C55E] text-white py-4 rounded-full font-semibold hover:bg-[#16A34A] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isInvesting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Processing...</span>
              </>
            ) : (
              "Invest Now"
            )}
          </button>
        </div>

        {/* Past Investment History Section */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Past Investment History
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    DATE
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    AMOUNT
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    MATURITY DATE
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    RETURN
                  </th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">
                    STATUS
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {loadingHistory ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-8 text-center text-gray-500"
                    >
                      Loading investment history...
                    </td>
                  </tr>
                ) : investmentHistory.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-8 text-center text-gray-500"
                    >
                      No investment history available
                    </td>
                  </tr>
                ) : (
                  investmentHistory.map((investment) => (
                    <tr key={investment._id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-900">
                        {new Date(investment.createdAt).toLocaleDateString(
                          "en-CA"
                        )}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900">
                        {formatCurrencyNgn(investment.amount)}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900">
                        {new Date(investment.maturityDate).toLocaleDateString(
                          "en-CA"
                        )}
                      </td>
                      <td
                        className={`px-4 py-3 text-sm font-medium ${
                          investment.expectedReturn >= 0
                            ? "text-[#22C55E]"
                            : "text-[#EF4444]"
                        }`}
                      >
                        {investment.expectedReturn >= 0 ? "+" : ""}
                        {formatCurrencyNgn(investment.expectedReturn)}
                      </td>
                      <td className="px-4 text-center py-3">
                        <span
                          className={`inline-block px-6 w-[140px] text-center py-3 rounded-full text-xs font-medium ${
                            investment.status === "active"
                              ? "bg-[#FFCD0F4D] text-black"
                              : "bg-[#41A94E4D] text-primary"
                          }`}
                        >
                          {investment.status === "active"
                            ? "Active"
                            : investment.hasMatured
                            ? "Matured"
                            : investment.status.charAt(0).toUpperCase() +
                              investment.status.slice(1)}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
