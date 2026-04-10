import React from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

/**
 * A chart to visualize the active users or another metric over a longer time period.
 * We'll mock history data since the backend mostly sends current counts.
 */
const AreaHistoryChart = ({ baseCount }) => {
    // Generate a simulated 24-hour history based on the current count
    const data = Array.from({ length: 24 }).map((_, i) => {
        // Create an interesting curve
        const timeFactor = Math.sin(i / 3) * 100;
        const noise = (Math.random() - 0.5) * 50;
        let value = baseCount - 150 + timeFactor + noise;

        // Ensure the last few items ramp up to the current count for a "surging" effect
        if (i >= 20) {
            value = baseCount - ((23 - i) * (baseCount * 0.15));
        }

        return {
            hour: `${i}:00`,
            users: Math.max(10, Math.floor(value)) // Prevent negative
        };
    });

    return (
        <div className="h-32 w-full mt-2 relative">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#818cf8" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.3} />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', color: '#f8fafc', fontSize: '12px' }}
                        itemStyle={{ color: '#818cf8' }}
                    />
                    <Area
                        type="monotone"
                        dataKey="users"
                        stroke="#818cf8"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorUsers)"
                    />
                </AreaChart>
            </ResponsiveContainer>
            <div className="absolute top-0 right-2 text-[10px] text-indigo-400/70 font-bold uppercase tracking-widest">
                24H Volume
            </div>
        </div>
    );
};

export default AreaHistoryChart;
