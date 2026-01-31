import { Link, useLocation } from 'react-router-dom'

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const nav = [
    { path: '/', label: 'Dashboard' },
    { path: '/wallets', label: 'Wallets' },
    { path: '/graphs', label: 'Graphs' },
  ]

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-slate-800 text-white shadow">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="text-lg font-semibold">
            GNN AML Dashboard
          </Link>
          <nav className="flex gap-6">
            {nav.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className={
                  location.pathname === path
                    ? 'text-amber-300 font-medium'
                    : 'text-slate-300 hover:text-white'
                }
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-6">{children}</main>
    </div>
  )
}
