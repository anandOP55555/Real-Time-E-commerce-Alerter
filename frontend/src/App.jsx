import React, { useState, useEffect } from 'react';
import TrendingGrid from './components/TrendingGrid';
import GlobalStatsChart from './components/GlobalStatsChart';
import SharePieChart from './components/SharePieChart';
import SummaryPanel from './components/SummaryPanel';
import ProductSummary from './components/ProductSummary';
import { Radio, LayoutDashboard } from 'lucide-react';

function App() {
  const [trendingProducts, setTrendingProducts] = useState([
    { product_id: '1092', current_count: 542, z_score: 4.8 },
    { product_id: '401', current_count: 320, z_score: 3.5 },
    { product_id: '88', current_count: 140, z_score: 2.1 }
  ]);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Determine WebSocket URL based on host
    const wsUrl = import.meta.env.VITE_WS_URL || 'ws://localhost:8000/ws/trending';
    let socket;

    const connectWebSocket = () => {
      socket = new WebSocket(wsUrl);

      socket.onopen = () => {
        setIsConnected(true);
        console.log('Connected to WebSocket');
      };

      socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (Array.isArray(data)) {
            setTrendingProducts(data);
          }
        } catch (err) {
          console.error('Error parsing websocket data', err);
        }
      };

      socket.onclose = () => {
        setIsConnected(false);
        console.log('WebSocket disconnected. Reconnecting in 3s...');
        setTimeout(connectWebSocket, 3000);
      };
    };

    connectWebSocket();

    return () => {
      if (socket) {
        socket.close();
      }
    };
  }, []);

  return (
    <div
      className="min-h-screen pb-20 bg-cover bg-center bg-no-repeat bg-fixed relative"
      style={{ backgroundImage: `url('/bg-main.png')` }}
    >
      {/* Dark overlay for readability and premium feel */}
      <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-[2px] z-0"></div>

      <div className="relative z-10">
        {/* Header */}
        <header className="sticky top-0 z-50 border-b border-slate-800/60 bg-slate-950/60 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-400 to-blue-600 shadow-[0_0_20px_rgba(34,211,238,0.4)]">
                  <Radio className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-2xl font-display font-extrabold tracking-tight text-white drop-shadow-sm">
                  Herd Behavior <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Alerter</span>
                </h1>
              </div>

              <div className="flex items-center space-x-4">
                <button className="px-4 py-2 rounded-lg bg-slate-800 border border-slate-700/80 hover:bg-slate-700 hover:border-slate-600 transition-all text-sm font-medium text-slate-200 active:scale-95 shadow-sm">
                  Settings
                </button>
                <div className="flex items-center space-x-2 bg-slate-900/50 px-3 py-1.5 rounded-full border border-slate-800">
                  <span className="relative flex h-3 w-3">
                    {isConnected ? (
                      <>
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.8)]"></span>
                      </>
                    ) : (
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
                    )}
                  </span>
                  <span className="text-sm font-medium text-slate-300">
                    {isConnected ? 'Stream Active' : 'Connecting...'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
          <div className="mb-10 flex justify-between items-end border-b border-slate-800 pb-6">
            <div>
              <div className="flex items-center space-x-3 mb-3">
                <LayoutDashboard className="h-8 w-8 text-cyan-400" />
                <h2 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight text-white drop-shadow-lg">
                  Herd Behavior <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Overview</span>
                </h2>
              </div>
              <p className="text-lg md:text-xl text-slate-200 max-w-2xl font-medium drop-shadow-sm ml-11">
                Monitoring high-throughput Kafka events in real-time to detect anomalous viral surges using Z-Score moving average anomaly detection.
              </p>
            </div>

            <div className="hidden md:flex space-x-2 bg-slate-900/60 p-1 rounded-xl border border-slate-700/50 backdrop-blur-md">
              <button className="px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/40 rounded-lg text-cyan-400 text-sm font-bold shadow-[inset_0_0_10px_rgba(34,211,238,0.2)] transition-all hover:bg-cyan-500/30 active:scale-95">Live View</button>
              <button className="px-4 py-2 rounded-lg text-slate-400 text-sm font-medium hover:text-slate-200 transition-all hover:bg-slate-800/50 active:scale-95">Historical</button>
            </div>
          </div>

          {/* Overarching Metrics Section */}
          <div className="mb-12 mt-6">
            <h3 className="text-2xl font-display font-bold text-slate-200 mb-6 flex items-center">
              <span className="w-1.5 h-6 bg-cyan-500 rounded-full mr-3 shadow-[0_0_8px_rgba(34,211,238,0.8)]"></span>
              Global Overview
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-auto lg:h-[400px]">
              <div className="lg:col-span-1">
                <SummaryPanel products={trendingProducts} />
              </div>
              <div className="lg:col-span-1">
                <GlobalStatsChart products={trendingProducts} />
              </div>
              <div className="lg:col-span-1">
                <SharePieChart products={trendingProducts} />
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-display font-bold text-slate-200 mb-6 flex items-center">
            <span className="w-1.5 h-6 bg-blue-500 rounded-full mr-3 shadow-[0_0_8px_rgba(59,130,246,0.8)]"></span>
            Individual Activity Signatures
          </h3>
          <TrendingGrid products={trendingProducts.slice(0, 6)} />

          <ProductSummary products={trendingProducts} />
        </main>
      </div>
    </div>
  );
}

export default App;
