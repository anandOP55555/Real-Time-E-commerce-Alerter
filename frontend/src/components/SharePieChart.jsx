import React, { useState } from 'react';
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    Sector
} from 'recharts';
import { PieChart as PieIcon } from 'lucide-react';

// Custom active shape for the donut chart (glow effect on hover)
const renderActiveShape = (props) => {
    const RADIAN = Math.PI / 180;
    const { cx, cy, midAngle, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent, value } = props;
    const sin = Math.sin(-RADIAN * midAngle);
    const cos = Math.cos(-RADIAN * midAngle);
    const sx = cx + (outerRadius + 10) * cos;
    const sy = cy + (outerRadius + 10) * sin;
    const mx = cx + (outerRadius + 30) * cos;
    const my = cy + (outerRadius + 30) * sin;
    const ex = mx + (cos >= 0 ? 1 : -1) * 22;
    const ey = my;
    const textAnchor = cos >= 0 ? 'start' : 'end';

    return (
        <g>
            <text x={cx} y={cy} dy={-8} textAnchor="middle" fill="#fff" className="font-display font-bold text-xl drop-shadow-md">
                {payload.name}
            </text>
            <text x={cx} y={cy} dy={20} textAnchor="middle" fill="#94a3b8" className="text-sm font-medium">
                {`${(percent * 100).toFixed(1)}% Share`}
            </text>
            <Sector
                cx={cx}
                cy={cy}
                innerRadius={innerRadius}
                outerRadius={outerRadius + 8}
                startAngle={startAngle}
                endAngle={endAngle}
                fill={fill}
                className="drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]"
            />
            <Sector
                cx={cx}
                cy={cy}
                startAngle={startAngle}
                endAngle={endAngle}
                innerRadius={outerRadius + 12}
                outerRadius={outerRadius + 14}
                fill={fill}
            />
        </g>
    );
};

const SharePieChart = ({ products }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    // Grouping smaller products into "Other"
    let data = [];
    if (products.length > 0) {
        const top3 = products.slice(0, 3).map(p => ({
            name: `Prod ${p.product_id}`,
            value: p.current_count
        }));

        const otherSum = products.slice(3).reduce((sum, p) => sum + p.current_count, 0);

        data = [...top3];
        if (otherSum > 0) {
            data.push({ name: 'Other', value: otherSum });
        }
    }

    const COLORS = ['#0ea5e9', '#6366f1', '#a855f7', '#64748b'];

    const onPieEnter = (_, index) => {
        setActiveIndex(index);
    };

    if (!data.length) return null;

    return (
        <div className="rounded-2xl border border-slate-700/60 bg-slate-900/60 p-6 backdrop-blur-xl hover:shadow-[0_10px_40px_-20px_rgba(34,211,238,0.2)] transition-shadow duration-300 flex flex-col h-full">
            <div className="flex items-center mb-2">
                <div className="p-2 rounded-lg bg-cyan-500/20 border border-cyan-500/30 mr-3 shadow-inner">
                    <PieIcon className="h-5 w-5 text-cyan-400" />
                </div>
                <div>
                    <h3 className="text-xl font-display font-bold text-white tracking-wide">Market Attention</h3>
                    <p className="text-xs text-slate-400 font-medium">Relative traffic share across platform</p>
                </div>
            </div>

            <div className="flex-grow w-full h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            activeIndex={activeIndex}
                            activeShape={renderActiveShape}
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={70}
                            outerRadius={95}
                            paddingAngle={4}
                            dataKey="value"
                            onMouseEnter={onPieEnter}
                            stroke="none"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip content={() => null} /> {/* Custom shape handles tooltip display */}
                    </PieChart>
                </ResponsiveContainer>
            </div>

            {/* Legend underneath */}
            <div className="flex justify-center flex-wrap gap-3 mt-4">
                {data.map((entry, index) => (
                    <div key={`legend-${index}`} className="flex items-center bg-slate-950/50 px-3 py-1.5 rounded-full border border-slate-800">
                        <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                        <span className="text-xs font-semibold text-slate-300">{entry.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SharePieChart;
