export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  recommendation?: InvestmentRecommendation;
}

export interface InvestmentRecommendation {
  type: string;
  description: string;
  risk: 'Low' | 'Medium' | 'High';
  timeline: string;
  allocation?: Array<{ asset: string; percentage: number }>;
  expectedReturn?: string;
}

export interface UserProfile {
  name: string;
  age: number;
  occupation: string;
  investmentGoal: string;
  riskTolerance: 'conservative' | 'moderate' | 'aggressive';
  investmentHorizon: string;
  monthlyInvestment: number;
  hasCompletedOnboarding: boolean;
}
