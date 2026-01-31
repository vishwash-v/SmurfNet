import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getWalletScores } from '../api/client'
import type { WalletScore } from '../types'
import { getRiskCategory } from '../types'

function riskColor(score: number): string {
  if (score >= 0.7) return 'text-red-600 font-medium'
  if (score >= 0.4) return 'text-amber-600 font-medium'
  return 'text-green-600'
}

export default function Wallets() {
  const [scores, setScores] = useState<WalletScore[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filterRisk, setFilterRisk] = useState<string>('all')
  const [sortBy, setSortBy] = useState<'score' | 'id'>('score')

  useEffect(() => {
    getWalletScores()
      .then(setScores)
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load'))
      .finally(() => setLoading(false))
  }, [])

  let list = [...scores]
  if (filterRisk !== 'all') {
    if (filterRisk === 'high') list = list.filter((w) => w.risk_score >= 0.7)
    if (filterRisk === 'medium') list = list.filter((w) => w.risk_score >= 0.4 && w.risk_score < 0.7)
    if (filterRisk === 'low') list = list.filter((w) => w.risk_score < 0.4)
  }
  if (sortBy === 'score') list.sort((a, b) => b.risk_score - a.risk_score)
  if (sortBy === 'id') list.sort((a, b) => a.wallet_id.localeCompare(b.wallet_id))

  if (loading) return <p className="text-slate-600">Loading wallets…</p>
  if (error) return <p className="text-red-600">{error}</p>

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Wallet Risk Table</h1>

      <div className="flex flex-wrap gap-4 items-center">
        <label className="flex items-center gap-2">
          <span className="text-sm text-slate-600">Filter:</span>
          <select
            value={filterRisk}
            onChange={(e) => setFilterRisk(e.target.value)}
            className="border border-slate-300 rounded px-2 py-1 text-sm"
          >
            <option value="all">All</option>
            <option value="high">High risk (&gt;0.7)</option>
            <option value="medium">Medium (0.4–0.7)</option>
            <option value="low">Low (&lt;0.4)</option>
          </select>
        </label>
        <label className="flex items-center gap-2">
          <span className="text-sm text-slate-600">Sort:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'score' | 'id')}
            className="border border-slate-300 rounded px-2 py-1 text-sm"
          >
            <option value="score">Risk score</option>
            <option value="id">Wallet ID</option>
          </select>
        </label>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-100 text-slate-600 text-sm">
            <tr>
              <th className="px-4 py-3 font-medium">Wallet ID</th>
              <th className="px-4 py-3 font-medium">Risk Score</th>
              <th className="px-4 py-3 font-medium">Risk Category</th>
              <th className="px-4 py-3 font-medium">Primary Pattern</th>
              <th className="px-4 py-3 font-medium">Chain</th>
              <th className="px-4 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {list.map((w) => (
              <tr key={w.wallet_id} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="px-4 py-2 font-mono text-sm truncate max-w-[180px]" title={w.wallet_id}>
                  {w.wallet_id}
                </td>
                <td className={`px-4 py-2 ${riskColor(w.risk_score)}`}>
                  {(w.risk_score * 100).toFixed(0)}%
                </td>
                <td className="px-4 py-2">
                  <span
                    className={
                      w.risk_score >= 0.7
                        ? 'text-red-600'
                        : w.risk_score >= 0.4
                        ? 'text-amber-600'
                        : 'text-green-600'
                    }
                  >
                    {getRiskCategory(w.risk_score)}
                  </span>
                </td>
                <td className="px-4 py-2 text-slate-700">{w.primary_risk_factor}</td>
                <td className="px-4 py-2 text-slate-600">{w.chain_type}</td>
                <td className="px-4 py-2">
                  <Link
                    to={`/wallet/${encodeURIComponent(w.wallet_id)}`}
                    className="text-slate-800 font-medium text-sm underline hover:no-underline"
                  >
                    View Details
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.length === 0 && (
          <p className="px-4 py-8 text-slate-500 text-center">No wallets match filters. Run analysis from Dashboard.</p>
        )}
      </div>
    </div>
  )
}
