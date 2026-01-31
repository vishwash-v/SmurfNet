import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Wallets from './pages/Wallets'
import WalletDetail from './pages/WalletDetail'
import Graphs from './pages/Graphs'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/wallets" element={<Wallets />} />
        <Route path="/wallet/:id" element={<WalletDetail />} />
        <Route path="/graphs" element={<Graphs />} />
      </Routes>
    </Layout>
  )
}

export default App
