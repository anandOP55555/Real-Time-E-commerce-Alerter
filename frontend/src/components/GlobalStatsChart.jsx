import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell
} from 'recharts';
import { BarChart3 } from 'lucide-react';

const GlobalStatsChart = ({ products }) => {
    // Take top 5 for cleaner display
    const data = products.slice(0, 5).map(p => ({
        name: `Prod ${p.product_id}`,
        users: p.current_count
    }));

    // Beautiful gradient colors for the bars
    const COLORS = ['#38bdf8', '#818cf8', '#c084fc', '#f472b6', '#fb7185'];

    if (!data.length) return null;

    return (
        <div className="rounded-2xl border border-slate-700/60 bg-slate-900/60 p-6 backdrop-blur-xl hover:shadow-[0_10px_40px_-20px_rgba(34,211,238,0.2)] transition-shadow duration-300 flex flex-col h-full">
            <div className="flex items-center mb-6">
                <div className="p-2 rounded-lg bg-indigo-500/20 border border-indigo-500/30 mr-3 shadow-inner">
                    <BarChart3 className="h-5 w-5 text-indigo-400" />
                </div>
                <div>
                    <h3 className="text-xl font-display font-bold text-white tracking-wide">User Distribution</h3>
                    <p className="text-xs text-slate-400 font-medium">Top active products comparison</p>
                </div>
            </div>

            <div className="flex-grow w-full h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                            {COLORS.map((color, index) => (
                                <linearGradient key={`grad-${index}`} id={`colorUv-${index}`} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor={color} stopOpacity={0.9} />
                                    <stop offset="100%" stopColor={color} stopOpacity={0.3} />
                                </linearGradient>
                            ))}
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.4} />
                        <XAxis
                            dataKey="name"
                            stroke="#94a3b8"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            dy={10}
                        />
                        <YAxis
                            stroke="#94a3b8"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', color: '#f8fafc', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)' }}
                            cursor={{ fill: '#334155', opacity: 0.2 }}
                        />
                        <Bar dataKey="users" radius={[6, 6, 0, 0]} maxBarSize={50}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={`url(#colorUv-${index % COLORS.length})`} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default GlobalStatsChart;
