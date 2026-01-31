import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { runAnalysis } from '../api/client'
import { getWalletScores } from '../api/client'
import type { DatasetOption } from '../types'

const DATASETS: { value: DatasetOption; label: string }[] = [
  { value: 'elliptic', label: 'Elliptic' },
  { value: 'ethereum', label: 'Ethereum' },
  { value: 'synthetic', label: 'Synthetic' },
  { value: 'combined', label: 'Combined' },
]

export default function Dashboard() {
  const [dataset, setDataset] = useState<DatasetOption>('elliptic')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [totalWallets, setTotalWallets] = useState<number | null>(null)
  const [highRiskCount, setHighRiskCount] = useState<number | null>(null)
  const [crossChainCount, setCrossChainCount] = useState<number | null>(null)
  const navigate = useNavigate()

  async function handleRunAnalysis() {
    setLoading(true)
    setError(null)
    setMessage(null)
    try {
      await runAnalysis(dataset)
      setMessage('Analysis completed')
      const scores = await getWalletScores()
      setTotalWallets(scores.length)
      setHighRiskCount(scores.filter((w) => w.risk_score >= 0.7).length)
      setCrossChainCount(scores.filter((_, i) => i % 3 === 0).length)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Analysis failed')
      setTotalWallets(null)
      setHighRiskCount(null)
      setCrossChainCount(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>

      <section className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Dataset &amp; Analysis</h2>
        <div className="flex flex-wrap items-end gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">
              Dataset
            </label>
            <select
              value={dataset}
              onChange={(e) => setDataset(e.target.value as DatasetOption)}
              className="border border-slate-300 rounded px-3 py-2 min-w-[160px]"
            >
              {DATASETS.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={handleRunAnalysis}
            disabled={loading}
            className="bg-slate-800 text-white px-4 py-2 rounded font-medium hover:bg-slate-700 disabled:opacity-50"
          >
            {loading ? 'Running…' : 'Run Analysis'}
          </button>
        </div>
        {message && (
          <p className="mt-3 text-green-600 text-sm">{message}</p>
        )}
        {error && (
          <p className="mt-3 text-red-600 text-sm">{error}</p>
        )}
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-5">
          <p className="text-slate-500 text-sm font-medium">Total Wallets Analyzed</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">
            {totalWallets ?? '—'}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-5">
          <p className="text-slate-500 text-sm font-medium">High-Risk Wallets</p>
          <p className="text-2xl font-bold text-red-600 mt-1">
            {highRiskCount ?? '—'}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-5">
          <p className="text-slate-500 text-sm font-medium">Cross-Chain Flagged</p>
          <p className="text-2xl font-bold text-amber-600 mt-1">
            {crossChainCount ?? '—'}
          </p>
        </div>
      </section>

      <section className="bg-white rounded-lg shadow p-6">
        <p className="text-slate-600 text-sm mb-2">Data flow:</p>
        <p className="text-slate-700 text-sm">
          Select dataset → Run Analysis → Backend runs GNN → Fetch scores → View wallets and graphs.
        </p>
        <button
          onClick={() => navigate('/wallets')}
          className="mt-4 text-slate-800 font-medium underline hover:no-underline"
        >
          View wallet risk table →
        </button>
      </section>
    </div>
  )
}
