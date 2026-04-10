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
 * A simple line chart to visualize velocity over time.
 * In a real application, we would store historical z-scores to show a trend line.
 * For this demo, we'll just show a gauge-like representation using the single data point context
 * or a static mock trend for the visual if history isn't sent by backend.
 */
const VelocityChart = ({ zScore }) => {
    // To make it visually engaging since we only have the current z-score, 
    // let's simulate a trend line that leads up to the current z-score.
    const data = Array.from({ length: 10 }).map((_, i) => ({
        time: i,
        velocity: i === 9 ? zScore : Math.max(0, zScore - (9 - i) * 0.5 + (Math.random() * 0.2))
    }));

    return (
        <div className="h-48 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis dataKey="time" hide />
                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc' }}
                        itemStyle={{ color: '#38bdf8' }}
                        labelStyle={{ display: 'none' }}
                    />
                    <Area
                        type="monotone"
                        dataKey="velocity"
                        stroke="#0ea5e9"
                        strokeWidth={3}
                        fillOpacity={0.4}
                        fill="#38bdf8"
                        activeDot={{ r: 6, fill: '#0ea5e9', stroke: '#0f172a', strokeWidth: 2 }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default VelocityChart;
