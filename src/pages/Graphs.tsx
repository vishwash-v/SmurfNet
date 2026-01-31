import { useEffect, useState } from 'react'
import { getGlobalGraphUrl, getWalletGraphUrl, getWalletScores } from '../api/client'

export default function Graphs() {
  const [selectedWallet, setSelectedWallet] = useState<string>('')
  const [walletOptions, setWalletOptions] = useState<Array<{ wallet_id: string }>>([])

  useEffect(() => {
    getWalletScores()
      .then((s) => setWalletOptions(s.slice(0, 50)))
      .catch(() => setWalletOptions([]))
  }, [])

  const globalUrl = getGlobalGraphUrl()
  const walletUrl = selectedWallet ? getWalletGraphUrl(selectedWallet) : null

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Graph Visualizations</h1>

      <section className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Global Transaction Graph</h2>
        <p className="text-slate-600 text-sm mb-2">
          Highlight: Source (red) → Intermediates (orange) → Destination (purple)
        </p>
        <div className="border border-slate-200 rounded-lg overflow-hidden bg-slate-50 min-h-[400px] flex items-center justify-center">
          <iframe
            title="Global graph"
            src={globalUrl}
            className="w-full h-[500px] border-0"
          />
        </div>
        <p className="text-slate-500 text-xs mt-2">
          Backend can return HTML (pyvis) or image; iframe used for HTML. Use img src for PNG.
        </p>
      </section>

      <section className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Suspicious Subgraph (Wallet)</h2>
        <div className="mb-4">
          <label className="block text-sm font-medium text-slate-600 mb-2">Select wallet</label>
          <select
            value={selectedWallet}
            onChange={(e) => setSelectedWallet(e.target.value)}
            className="border border-slate-300 rounded px-3 py-2 min-w-[280px] font-mono text-sm"
          >
            <option value="">— Select —</option>
            {walletOptions.map((w) => (
              <option key={w.wallet_id} value={w.wallet_id}>
                {w.wallet_id}
              </option>
            ))}
          </select>
        </div>
        {walletUrl && (
          <div className="border border-slate-200 rounded-lg overflow-hidden bg-slate-50 min-h-[320px]">
            <iframe
              title="Wallet subgraph"
              src={walletUrl}
              className="w-full h-[400px] border-0"
            />
          </div>
        )}
      </section>
    </div>
  )
}
