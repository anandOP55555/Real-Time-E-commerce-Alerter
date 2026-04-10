import React from 'react';
import { TrendingUp, Activity, Users, Flame } from 'lucide-react';
import VelocityChart from './VelocityChart';
import AreaHistoryChart from './AreaHistoryChart';

const TrendingGrid = ({ products }) => {
    if (!products || products.length === 0) {
        return (
            <div className="flex h-64 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/50">
                <div className="flex flex-col items-center text-slate-500">
                    <Activity className="h-12 w-12 mb-4 animate-pulse opacity-50" />
                    <p>Waiting for herd behavior signals...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {products.map((product, index) => (
                <div
                    key={product.product_id}
                    className="group relative overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900/60 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(34,211,238,0.3)] hover:border-cyan-500/30"
                >
                    {/* Rank Badge */}
                    <div className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-800/80 border border-slate-600/50 text-sm font-bold text-slate-200 shadow-inner">
                        #{index + 1}
                    </div>

                    <div className="flex items-start space-x-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white shadow-[0_0_15px_rgba(34,211,238,0.4)] group-hover:scale-110 transition-transform duration-300">
                            <TrendingUp className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-display font-bold text-white tracking-wide drop-shadow-md">Product <span className="text-cyan-400">{product.product_id}</span></h3>
                            <p className="text-sm text-cyan-100 font-semibold tracking-wider uppercase mt-1 flex items-center drop-shadow-sm">
                                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse mr-2 shadow-[0_0_8px_rgba(34,211,238,0.8)]"></span>
                                Trending Now
                            </p>
                        </div>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-4 relative z-10">
                        <div className="rounded-xl bg-slate-950/60 p-4 border border-slate-700/50 shadow-inner backdrop-blur-md group-hover:bg-slate-900/80 transition-colors">
                            <div className="flex items-center text-slate-300 mb-1">
                                <Users className="h-4 w-4 mr-2 text-blue-400" />
                                <span className="text-xs uppercase tracking-wider font-bold text-slate-200">Active Users</span>
                            </div>
                            <p className="text-3xl font-display font-extrabold text-white tracking-tight drop-shadow-sm">
                                {product.current_count}
                            </p>
                        </div>

                        <div className="rounded-xl bg-slate-950/60 p-4 border border-slate-700/50 shadow-inner backdrop-blur-md group-hover:bg-slate-900/80 transition-colors">
                            <div className="flex items-center text-slate-300 mb-1">
                                <Activity className="h-4 w-4 mr-2 text-emerald-400" />
                                <span className="text-xs uppercase tracking-wider font-bold text-slate-200">Velocity (Z)</span>
                            </div>
                            <p className={`text-3xl font-display font-extrabold tracking-tight drop-shadow-sm ${product.z_score > 3.0 ? 'text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400 animate-pulse' : 'text-emerald-400'}`}>
                                {product.z_score}
                            </p>
                        </div>
                    </div>

                    <div className="relative z-0 mt-2 opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                        <VelocityChart zScore={product.z_score} />
                    </div>

                    <div className="relative z-0 mt-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                        <AreaHistoryChart baseCount={product.current_count} />
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-700/50 flex space-x-3 relative z-10">
                        <button className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-lg py-2 text-sm font-bold tracking-wide transition-all shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 active:scale-95 border border-transparent">
                            Analyze Trend
                        </button>
                        <button className="flex-1 bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-600/50 rounded-lg py-2 text-sm font-semibold tracking-wide transition-all hover:border-slate-500 active:scale-95">
                            View Metrics
                        </button>
                    </div>

                    {product.z_score > 3.0 && (
                        <>
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-500 via-orange-500 to-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.8)] animate-pulse"></div>
                            <div className="absolute -inset-1 bg-rose-500/10 blur-xl z-[-1] rounded-2xl opacity-50"></div>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
};

export default TrendingGrid;
