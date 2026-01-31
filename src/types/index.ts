/**
 * Types aligned with backend API contract.
 * Used across Dashboard, Wallets, Wallet Detail, and Graphs.
 */

export type DatasetOption = 'elliptic' | 'ethereum' | 'synthetic' | 'combined';

export interface RunAnalysisRequest {
  dataset: DatasetOption;
}

export interface RunAnalysisResponse {
  status: string;
  message: string;
}

export interface WalletScore {
  wallet_id: string;
  risk_score: number;
  primary_risk_factor: string;
  chain_type: string;
}

export interface WalletExplanation {
  wallet_id: string;
  risk_score: number;
  explanation_text: string;
  detected_patterns: string[];
  cross_chain_flag: boolean;
}

export interface CrossChainSummary {
  wallet_id: string;
  chains_detected: string[];
  risk_consistency: string;
}

export type RiskCategory = 'Low' | 'Medium' | 'High';

export function getRiskCategory(score: number): RiskCategory {
  if (score >= 0.7) return 'High';
  if (score >= 0.4) return 'Medium';
  return 'Low';
}
