export interface InvestmentPlan {
  _id: string;
  type: string; // "BRONZE" | "SILVER" | "GOLD" | "PLATINUM"
  returnRate: number;
  duration: number; // in months
  min: number;
  max: number | null; // Max can be null for no upper limit
  example: string; // e.g., "$500 returns $525"
  createdAt: string;
  updatedAt: string;
  __v?: number;
}

export interface GetInvestmentOptionsResponse {
  statusCode: number;
  message: string;
  data: InvestmentPlan[];
}

export interface CreateInvestmentRequest {
  amount: number;
  investment: string; // The _id of the investment plan
}

export interface CreateInvestmentResponse {
  statusCode: number;
  message: string;
  data: {
    key: string; // Paystack public key
    email: string; // User email
    amount: number; // Amount in kobo/cents
    ref: string; // Transaction reference
    message: string;
    statusCode: number;
  };
}

export interface InvestmentHistory {
  _id: string;
  user: string; // User ID
  amount: number; // Investment amount
  createdAt: string; // Investment creation date (ISO 8601)
  expectedReturn: number; // Expected return amount
  hasMatured: boolean; // Whether the investment has matured
  investment: string; // Investment plan ID
  investmentData: {
    type: string; // "BRONZE" | "SILVER" | "GOLD" | "PLATINUM"
    returnRate: number;
    duration: number; // in months
  };
  maturityDate: string; // Maturity date (ISO 8601)
  status: string; // "active" | "matured" (lowercase)
  [key: string]: any; // Allow for additional fields
}

export interface GetInvestmentHistoryResponse {
  statusCode: number;
  message: string;
  data: InvestmentHistory[];
}

