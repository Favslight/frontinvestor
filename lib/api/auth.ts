/* eslint-disable @typescript-eslint/no-explicit-any */
import apiClient from "@/lib/utils/api";
import {
  LoginRequest,
  SignupRequest,
  TwoFactorVerifyRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  AuthResponse,
  TwoFactorSetupResponse,
  ApiError,
  GetCurrentUserResponse,
} from "@/lib/types/auth";
import { setAuthToken, clearAuthToken } from "@/lib/utils/api";

/**
 * Login user with email and password
 */
export const login = async (
  credentials: LoginRequest
): Promise<AuthResponse> => {
  try {
    // Only send email and password to API (not rememberMe)
    const response = await apiClient.post<AuthResponse>("/auth/login", {
      email: credentials.email,
      password: credentials.password,
    });
    if (response.data.data?.token) {
      // Use rememberMe client-side for cookie expiration
      setAuthToken(response.data.data.token, credentials.rememberMe);
    }

    return response.data;
  } catch (error: any) {
    throw handleApiError(error);
  }
};

/**
 * Register a new user
 */
export const signup = async (
  userData: SignupRequest
): Promise<AuthResponse> => {
  try {
    // Send role as query parameter (INVESTOR) and only required fields in body
    const response = await apiClient.post<AuthResponse>(
      "/auth/signup?role=INVESTOR",
      {
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        phoneNumber: userData.phoneNumber,
        password: userData.password,
        dob: userData.dob, // API expects 'dob' instead of 'dateOfBirth'
      }
    );

    if (response.data.data?.token) {
      setAuthToken(response.data.data.token, false);
    }

    return response.data;
  } catch (error: any) {
    throw handleApiError(error);
  }
};

/**
 * Verify two-factor authentication code
 */
export const verifyTwoFactor = async (
  data: TwoFactorVerifyRequest
): Promise<AuthResponse> => {
  try {
    const response = await apiClient.post<AuthResponse>(
      "/auth/otpVerify",
      data
    );

    if (response.data.data?.token) {
      setAuthToken(response.data.data.token, false);
    }

    return response.data;
  } catch (error: any) {
    throw handleApiError(error);
  }
};

/**
 * Setup two-factor authentication (get QR code)
 */
export const setupTwoFactor = async (): Promise<TwoFactorSetupResponse> => {
  try {
    const response = await apiClient.post<TwoFactorSetupResponse>(
      "/auth/setup-2fa"
    );
    return response.data;
  } catch (error: any) {
    throw handleApiError(error);
  }
};

/**
 * Send forgot password email
 */
export const forgotPassword = async (
  data: ForgotPasswordRequest
): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await apiClient.post<{
      success: boolean;
      message: string;
    }>("/auth/forgot-password", data);
    return response.data;
  } catch (error: any) {
    throw handleApiError(error);
  }
};

/**
 * Reset password with token
 */
export const resetPassword = async (
  data: ResetPasswordRequest
): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await apiClient.post<{
      success: boolean;
      message: string;
    }>("/auth/reset-password", data);
    return response.data;
  } catch (error: any) {
    throw handleApiError(error);
  }
};

/**
 * Logout user
 */
export const logout = async (): Promise<void> => {
  try {
    await apiClient.post("/auth/logout");
  } catch (error) {
    // Even if the API call fails, clear local token
    console.error("Logout error:", error);
  } finally {
    clearAuthToken();
  }
};

/**
 * Refresh access token
 */
export const refreshToken = async (): Promise<{ token: string }> => {
  try {
    const response = await apiClient.post<{ token: string }>(
      "/auth/refresh-token"
    );

    if (response.data.token) {
      setAuthToken(response.data.token);
    }

    return response.data;
  } catch (error: any) {
    clearAuthToken();
    throw handleApiError(error);
  }
};

/**
 * Get current user profile
 */
export const getCurrentUser = async (): Promise<GetCurrentUserResponse> => {
  try {
    const response = await apiClient.get<GetCurrentUserResponse>("/users/me");
    return response.data;
  } catch (error: any) {
    throw handleApiError(error);
  }
};

/**
 * Validate if the current token is valid
 */
export const validateToken = async (): Promise<boolean> => {
  try {
    await getCurrentUser();
    return true;
  } catch {
    return false;
  }
};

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
