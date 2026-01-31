import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getWalletExplanation, getWalletGraphUrl } from '../api/client'
import type { WalletExplanation } from '../types'
import { getRiskCategory } from '../types'

export default function WalletDetail() {
  const { id } = useParams<{ id: string }>()
  const [data, setData] = useState<WalletExplanation | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    getWalletExplanation(id)
      .then(setData)
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load'))
      .finally(() => setLoading(false))
  }, [id])

  if (!id) return <p className="text-red-600">Missing wallet ID</p>
  if (loading) return <p className="text-slate-600">Loading…</p>
  if (error) return <p className="text-red-600">{error}</p>
  if (!data) return <p className="text-slate-600">No data</p>

  const category = getRiskCategory(data.risk_score)
  const gaugePct = Math.round(data.risk_score * 100)

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/wallets" className="text-slate-600 hover:text-slate-800 text-sm">
          ← Wallets
        </Link>
        <h1 className="text-2xl font-bold text-slate-800">Wallet Details</h1>
      </div>

      <section className="bg-white rounded-lg shadow p-6">
        <p className="font-mono text-sm text-slate-600 break-all mb-4">{data.wallet_id}</p>

        <div className="mb-6">
          <p className="text-sm font-medium text-slate-600 mb-2">Risk Score</p>
          <div className="flex items-center gap-4">
            <div className="w-48 h-3 bg-slate-200 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  data.risk_score >= 0.7 ? 'bg-red-500' : data.risk_score >= 0.4 ? 'bg-amber-500' : 'bg-green-500'
                }`}
                style={{ width: `${gaugePct}%` }}
              />
            </div>
            <span className="font-semibold">{gaugePct}%</span>
            <span
              className={
                data.risk_score >= 0.7 ? 'text-red-600' : data.risk_score >= 0.4 ? 'text-amber-600' : 'text-green-600'
              }
            >
              {category}
            </span>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-sm font-medium text-slate-600 mb-2">Explanation</p>
          <p className="text-slate-700">{data.explanation_text}</p>
        </div>

        <div className="mb-6">
          <p className="text-sm font-medium text-slate-600 mb-2">Detected Patterns</p>
          <div className="flex flex-wrap gap-2">
            {data.detected_patterns.map((p) => (
              <span
                key={p}
                className="px-3 py-1 bg-slate-100 text-slate-700 rounded text-sm"
              >
                {p.replace(/_/g, ' ')}
              </span>
            ))}
          </div>
        </div>

        {data.cross_chain_flag && (
          <p className="text-amber-600 font-medium text-sm">Cross-chain activity flagged</p>
        )}
      </section>

      <section className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Subgraph (Scenario Replay)</h2>
        <p className="text-slate-600 text-sm mb-2">
          Source (red) → Intermediates (orange) → Destination (purple)
        </p>
        <div className="border border-slate-200 rounded-lg overflow-hidden bg-slate-50 min-h-[320px] flex items-center justify-center">
          <iframe
            title="Wallet subgraph"
            src={getWalletGraphUrl(id)}
            className="w-full h-[400px] border-0"
          />
        </div>
      </section>
    </div>
  )
}
