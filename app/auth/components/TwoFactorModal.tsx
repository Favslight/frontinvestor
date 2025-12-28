"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { verifyTwoFactor } from "@/lib/api/auth";
import { ApiError } from "@/lib/types/auth";
import { useRouter } from "next/navigation";

interface TwoFactorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

export default function TwoFactorModal({
  isOpen,
  onClose,
  onComplete,
}: TwoFactorModalProps) {
  const [verificationCode, setVerificationCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const router = useRouter();
  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);
    setVerificationCode(value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (verificationCode.length !== 6) return;

    setIsVerifying(true);

    try {
      const response = await verifyTwoFactor({
        otp: verificationCode,
      });

      if (response.statusCode === 200) {
        setVerificationCode("");
        onComplete();
        toast.success("Verification successful! Redirecting...");
        router.push("/auth/login");
      } else {
        toast.error(response.message || "Verification failed. Please try again.");
      }
    } catch (err) {
      const apiError = err as ApiError;
      toast.error(apiError.message || "An error occurred. Please try again.");
    } finally {
      setIsVerifying(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 animate-in fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative pointer-events-auto animate-in zoom-in-95 duration-300">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
          >
            <svg
              className="w-4 h-4 text-white"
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

          {/* Modal Content */}
          <div className="text-center">
            {/* Title */}
            <h1
              className="text-2xl font-bold text-secondary mb-4"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Two-Factor Authentication
            </h1>

            {/* Instructions */}
            <p className="text-gray-600 mb-6">
              Please enter the 6-digit verification code sent to your email address.
            </p>

            {/* Verification Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="verificationCode"
                  className="block text-sm font-medium text-gray-700 mb-2 text-left"
                >
                  Enter 6-digit code
                </label>
                <input
                  type="text"
                  id="verificationCode"
                  value={verificationCode}
                  onChange={handleCodeChange}
                  placeholder="e.g. 123456"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-center text-lg tracking-widest"
                  maxLength={6}
                  required
                />
              </div>

              {/* Verify Button */}
              <button
                type="submit"
                disabled={verificationCode.length !== 6 || isVerifying}
                className="w-full bg-secondary text-white py-3 px-4 rounded-full font-medium hover:bg-secondary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isVerifying ? (
                  <div className="flex items-center justify-center">
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Verifying...
                  </div>
                ) : (
                  "Verify Code"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
