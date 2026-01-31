/**
 * API integration with backend.
 * Base URL: relative /api (proxied to backend in dev via vite.config).
 */

const API_BASE = '/api';

async function request<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const url = path.startsWith('http') ? path : `${API_BASE}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }
  const contentType = res.headers.get('content-type');
  if (contentType?.includes('application/json')) return res.json() as Promise<T>;
  return res.text() as Promise<T>;
}

/** POST /api/run-analysis — triggers preprocessing + GNN inference */
export async function runAnalysis(dataset: string) {
  return request<{ status: string; message: string }>('/run-analysis', {
    method: 'POST',
    body: JSON.stringify({ dataset }),
  });
}

/** GET /api/wallet-scores — list of wallet risk scores */
export async function getWalletScores(): Promise<
  Array<{
    wallet_id: string;
    risk_score: number;
    primary_risk_factor: string;
    chain_type: string;
  }>
> {
  return request('/wallet-scores');
}

/** GET /api/wallet/:wallet_id/explanation — explanation for one wallet */
export async function getWalletExplanation(walletId: string) {
  return request<{
    wallet_id: string;
    risk_score: number;
    explanation_text: string;
    detected_patterns: string[];
    cross_chain_flag: boolean;
  }>(`/wallet/${encodeURIComponent(walletId)}/explanation`);
}

/** URL for global graph (iframe or img). Backend returns HTML or PNG. */
export function getGlobalGraphUrl(): string {
  return `${API_BASE}/graph/global`;
}

/** URL for wallet subgraph (scenario replay). */
export function getWalletGraphUrl(walletId: string): string {
  return `${API_BASE}/graph/wallet/${encodeURIComponent(walletId)}`;
}

/** GET /api/cross-chain-summary */
export async function getCrossChainSummary(walletId: string) {
  return request<{
    wallet_id: string;
    chains_detected: string[];
    risk_consistency: string;
  }>(`/cross-chain-summary?wallet_id=${encodeURIComponent(walletId)}`);
}
