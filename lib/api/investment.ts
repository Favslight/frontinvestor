/* eslint-disable @typescript-eslint/no-explicit-any */
import apiClient from "@/lib/utils/api";
import {
  GetInvestmentOptionsResponse,
  CreateInvestmentRequest,
  CreateInvestmentResponse,
  GetInvestmentHistoryResponse,
} from "@/lib/types/investment";
import { ApiError } from "@/lib/types/auth";

/**
 * Handle API errors and extract meaningful messages
 */
function handleApiError(error: any): ApiError {
  if (error.response) {
    // Server responded with error status
    const status = error.response.status;
    const data = error.response.data;

    return {
      success: false,
      message: data?.message || `Request failed with status ${status}`,
      errors: data?.errors,
    };
  } else if (error.request) {
    // Request made but no response received
    return {
      success: false,
      message: "Network error. Please check your connection.",
    };
  } else {
    // Something else happened
    return {
      success: false,
      message: error.message || "An unexpected error occurred",
    };
  }
}

/**
 * Get investment options
 * GET /investments - Requires Bearer Token authentication
 */
export const getInvestmentOptions = async (): Promise<GetInvestmentOptionsResponse> => {
  try {
    const response = await apiClient.get<GetInvestmentOptionsResponse>("/investments");
    return response.data;
  } catch (error: any) {
    throw handleApiError(error);
  }
};

/**
 * Create investment (initiate payment)
 * POST /paystack/invest - Requires Bearer Token authentication
 * @param data - Investment data containing amount and investment plan _id
 */
export const createInvestment = async (
  data: CreateInvestmentRequest
): Promise<CreateInvestmentResponse> => {
  try {
    const response = await apiClient.post<CreateInvestmentResponse>(
      "/paystack/invest",
      data
    );
    return response.data;
  } catch (error: any) {
    throw handleApiError(error);
  }
};

/**
 * Get investment history
 * GET /investments/history - Requires Bearer Token authentication
 */
export const getInvestmentHistory = async (): Promise<GetInvestmentHistoryResponse> => {
  try {
    const response = await apiClient.get<GetInvestmentHistoryResponse>(
      "/investments/history"
    );
    return response.data;
  } catch (error: any) {
    throw handleApiError(error);
  }
};

