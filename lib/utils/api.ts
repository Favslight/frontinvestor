import axios, { AxiosInstance, AxiosError } from "axios";
import Cookies from "js-cookie";

// Get base URL from environment variable
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";

// Cookie configuration
const INVESTOR_AUTH_TOKEN_COOKIE = "investor_auth_token";
const COOKIE_OPTIONS = {
  expires: 7, // 7 days
  secure: process.env.NODE_ENV === "production", // Only send over HTTPS in production
  sameSite: "strict" as const, // CSRF protection
  path: "/",
};

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000, // 30 seconds
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Unauthorized - token is invalid or expired
      clearAuthToken();
      if (typeof window !== "undefined") {
        // Only redirect if not already on login page
        if (!window.location.pathname.includes("/auth/login")) {
          // Use a custom event to notify the app about the 401 error
          window.dispatchEvent(
            new CustomEvent("auth:session-expired", {
              detail: {
                message: "Your session has expired. Please login again.",
              },
            })
          );
          // Small delay to ensure event is handled
          setTimeout(() => {
            window.location.href = "/auth/login";
          }, 100);
        }
      }
    }
    return Promise.reject(error);
  }
);

// Token management utilities using cookies
export const getAuthToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return Cookies.get(INVESTOR_AUTH_TOKEN_COOKIE) || null;
};

export const setAuthToken = (
  token: string,
  rememberMe: boolean = false
): void => {
  if (typeof window === "undefined") return;

  // If rememberMe is true, extend cookie expiration to 30 days, otherwise use default (7 days)
  const expirationDays = rememberMe ? 30 : COOKIE_OPTIONS.expires;

  Cookies.set(INVESTOR_AUTH_TOKEN_COOKIE, token, {
    ...COOKIE_OPTIONS,
    expires: expirationDays,
  });
};

export const clearAuthToken = (): void => {
  if (typeof window === "undefined") return;
  Cookies.remove(INVESTOR_AUTH_TOKEN_COOKIE, { path: "/" });
};

export default apiClient;
