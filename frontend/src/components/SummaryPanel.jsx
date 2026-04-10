import React from 'react';
import { DownloadCloud, BellOff, Megaphone, FileText, Zap } from 'lucide-react';

const SummaryPanel = ({ products }) => {
    const totalUsers = products.reduce((sum, p) => sum + p.current_count, 0);
    const topProduct = products.length > 0 ? products[0].product_id : 'None';
    const activeAlerts = products.filter(p => p.z_score > 3.0).length;

    return (
        <div className="rounded-2xl border border-slate-700/60 bg-gradient-to-b from-slate-900/80 to-slate-950/80 p-6 backdrop-blur-xl shadow-lg flex flex-col h-full relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="flex items-center justify-between mb-6 z-10">
                <div className="flex items-center">
                    <div className="p-2 rounded-lg bg-emerald-500/20 border border-emerald-500/30 mr-3 shadow-inner">
                        <FileText className="h-5 w-5 text-emerald-400" />
                    </div>
                    <div>
                        <h3 className="text-xl font-display font-bold text-white tracking-wide">System Summary</h3>
                        <p className="text-xs text-slate-400 font-medium">Real-time status overview</p>
                    </div>
                </div>
                {activeAlerts > 0 && (
                    <div className="flex items-center px-3 py-1 rounded-full bg-rose-500/20 border border-rose-500/40 animate-pulse">
                        <Zap className="h-4 w-4 text-rose-400 mr-1.5" />
                        <span className="text-xs font-bold text-rose-300">{activeAlerts} Active Surge</span>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8 z-10">
                <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800">
                    <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">Total Active Traffic</p>
                    <p className="text-3xl font-display font-bold text-white">{totalUsers.toLocaleString()}</p>
                </div>
                <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800">
                    <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">Top Trending</p>
                    <p className="text-3xl font-display font-bold text-cyan-400">#{topProduct}</p>
                </div>
            </div>

            <div className="mt-auto z-10">
                <p className="text-sm font-semibold text-slate-300 mb-3 border-b border-slate-800 pb-2">Quick Actions</p>
                <div className="flex flex-col space-y-3">
                    <button className="flex items-center justify-center w-full py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-xl text-sm font-semibold text-slate-200 transition-all hover:border-slate-500 active:scale-95 group">
                        <DownloadCloud className="h-4 w-4 mr-2 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                        Generate Intelligence Report
                    </button>

                    <div className="flex space-x-3">
                        <button className="flex-1 flex items-center justify-center py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-[0_4px_15px_-3px_rgba(16,185,129,0.3)] rounded-xl text-sm font-bold text-white transition-all active:scale-95 group">
                            <Megaphone className="h-4 w-4 mr-2 text-emerald-200" />
                            Launch Promo
                        </button>

                        <button className="flex-[0.7] flex items-center justify-center py-2.5 bg-slate-800/80 hover:bg-rose-900/40 border border-slate-700 hover:border-rose-500/50 rounded-xl text-sm font-semibold text-slate-400 hover:text-rose-300 transition-all active:scale-95">
                            <BellOff className="h-4 w-4 mr-2" />
                            Mute
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SummaryPanel;
