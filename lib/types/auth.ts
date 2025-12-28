// Auth API Request Types
export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface SignupRequest {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  dob?: string; // Date of birth in YYYY-MM-DD format
  agreeToTerms: boolean; // Frontend-only validation, not sent to API
}

export interface TwoFactorVerifyRequest {
  otp: string;
  userId?: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  password: string;
}

// Auth API Response Types
export interface AuthResponse {
  statusCode: number;
  success: boolean;
  message?: string;
  data?: {
    role: string;
    user: User;
    token: string;
    refreshToken?: string;
  };
}

export interface User {
  _id: string;
  email: string;
  authType: string;
  code: string;
  createdAt: string;
  firstName: string;
  hash?: string; // Password hash - usually not returned but may be in some responses
  image: string;
  isVerified: boolean;
  lastName: string;
  phoneNumber: string;
  referredBy: string | null;
  role: string;
  updatedAt: string;
  __v?: number;
}

export interface GetCurrentUserResponse {
  status: number;
  message: string;
  data: User;
}

export interface TwoFactorSetupResponse {
  success: boolean;
  message?: string;
  data?: {
    qrCode: string;
    secret: string;
  };
}

export interface ApiError {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}
