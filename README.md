# GNN AML Dashboard (Frontend)

Hackathon-ready web dashboard for a Graph Neural Network (GNN)–based blockchain AML system. Connects to your existing backend that runs GNN inference and returns wallet risk scores and graph visualizations.

## Tech stack

- **React** + **TypeScript** + **Vite**
- **Tailwind CSS** for styling
- **React Router** for navigation
- Graph display via **iframe** (backend HTML/pyvis) or **img** (PNG)

No authentication. Simple, explainable, demo-friendly UI.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Dashboard: dataset selection, Run Analysis, summary cards (total wallets, high-risk, cross-chain) |
| `/wallets` | Wallet risk table with filter/sort and View Details |
| `/wallet/:id` | Wallet detail: risk gauge, explanation, pattern tags, subgraph iframe |
| `/graphs` | Global transaction graph + wallet subgraph viewer |

## API integration

The frontend expects the backend at `http://localhost:5000`. Vite proxies `/api` to the backend in dev.

- `POST /api/run-analysis` — body: `{ "dataset": "elliptic" | "ethereum" | "synthetic" | "combined" }`
- `GET /api/wallet-scores` — list of wallet risk scores
- `GET /api/wallet/:wallet_id/explanation` — explanation + patterns
- `GET /api/graph/global` — global graph (HTML or PNG)
- `GET /api/graph/wallet/:wallet_id` — wallet subgraph
- `GET /api/cross-chain-summary` — optional; used for wallet detail if needed

## Run locally

1. Install dependencies (requires Node.js and npm):

   ```bash
   cd aml-dashboard
   npm install
   ```

2. Start your Flask/backend on port 5000 (or change the proxy in `vite.config.ts`).

3. Start the frontend:

   ```bash
   npm run dev
   ```

4. Open the URL shown (e.g. `http://localhost:5173`).

## Build

```bash
npm run build
```

Output is in `dist/`. For production, serve the backend so `/api` is available, or point the frontend to your API base URL.
