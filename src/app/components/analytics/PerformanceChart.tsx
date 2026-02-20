'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, Legend,
} from 'recharts';
import { PerformanceDataPoint } from '../../store/analyticsStore';

interface PerformanceChartProps {
    data: PerformanceDataPoint[];
}

type ChartMetric = 'completionRate' | 'averageScore' | 'engagement' | 'activeUsers' | 'newEnrollments' | 'revenue';

const metrics: { key: ChartMetric; label: string; color: string }[] = [
    { key: 'completionRate', label: 'Completion Rate', color: '#6366f1' },
    { key: 'averageScore', label: 'Avg Score', color: '#10b981' },
    { key: 'engagement', label: 'Engagement', color: '#f59e0b' },
    { key: 'activeUsers', label: 'Active Users', color: '#8b5cf6' },
    { key: 'newEnrollments', label: 'New Enrollments', color: '#06b6d4' },
    { key: 'revenue', label: 'Revenue ($)', color: '#ec4899' },
];

export default function PerformanceChart({ data }: PerformanceChartProps) {
    const [activeMetrics, setActiveMetrics] = useState<ChartMetric[]>(['completionRate', 'engagement']);
    const [chartType, setChartType] = useState<'line' | 'area'>('area');

    const toggleMetric = (key: ChartMetric) => {
        setActiveMetrics((prev) =>
            prev.includes(key) ? prev.filter((m) => m !== key) : [...prev, key]
        );
    };

    // Show every Nth label to avoid crowding
    const tickInterval = Math.max(1, Math.floor(data.length / 8));

    const ChartComponent = chartType === 'area' ? AreaChart : LineChart;
    const DataComponent = chartType === 'area' ? Area : Line;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/60 dark:border-gray-800/40 p-6 shadow-lg"
        >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Performance Trends</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Track key metrics over time</p>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        id="chart-type-area"
                        onClick={() => setChartType('area')}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${chartType === 'area'
                                ? 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300'
                                : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`}
                    >
                        Area
                    </button>
                    <button
                        id="chart-type-line"
                        onClick={() => setChartType('line')}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${chartType === 'line'
                                ? 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300'
                                : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`}
                    >
                        Line
                    </button>
                </div>
            </div>

            {/* Metric toggles */}
            <div className="flex flex-wrap gap-2 mb-6">
                {metrics.map((m) => (
                    <button
                        key={m.key}
                        id={`metric-toggle-${m.key}`}
                        onClick={() => toggleMetric(m.key)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full border transition-all duration-200 ${activeMetrics.includes(m.key)
                                ? 'border-transparent text-white shadow-sm'
                                : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600'
                            }`}
                        style={activeMetrics.includes(m.key) ? { backgroundColor: m.color } : {}}
                    >
                        <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: m.color }}
                        />
                        {m.label}
                    </button>
                ))}
            </div>

            {/* Chart */}
            <div className="h-[340px]">
                <ResponsiveContainer width="100%" height="100%">
                    <ChartComponent data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                        <defs>
                            {metrics.map((m) => (
                                <linearGradient key={m.key} id={`gradient-${m.key}`} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={m.color} stopOpacity={0.3} />
                                    <stop offset="95%" stopColor={m.color} stopOpacity={0} />
                                </linearGradient>
                            ))}
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.5} />
                        <XAxis
                            dataKey="date"
                            tick={{ fontSize: 11, fill: '#9ca3af' }}
                            tickLine={false}
                            axisLine={false}
                            interval={tickInterval}
                            tickFormatter={(v) => {
                                const d = new Date(v);
                                return `${d.getMonth() + 1}/${d.getDate()}`;
                            }}
                        />
                        <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'rgba(17,24,39,0.9)',
                                border: 'none',
                                borderRadius: '12px',
                                color: '#fff',
                                fontSize: '12px',
                                padding: '10px 14px',
                            }}
                            labelFormatter={(v) => new Date(v).toLocaleDateString()}
                        />
                        <Legend wrapperStyle={{ fontSize: '12px' }} />
                        {activeMetrics.map((key) => {
                            const m = metrics.find((x) => x.key === key)!;
                            if (chartType === 'area') {
                                return (
                                    <Area
                                        key={key}
                                        type="monotone"
                                        dataKey={key}
                                        name={m.label}
                                        stroke={m.color}
                                        strokeWidth={2}
                                        fill={`url(#gradient-${key})`}
                                        dot={false}
                                        activeDot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
                                    />
                                );
                            }
                            return (
                                <Line
                                    key={key}
                                    type="monotone"
                                    dataKey={key}
                                    name={m.label}
                                    stroke={m.color}
                                    strokeWidth={2}
                                    dot={false}
                                    activeDot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
                                />
                            );
                        })}
                    </ChartComponent>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
}
