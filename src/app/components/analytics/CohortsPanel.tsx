'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
    ResponsiveContainer, Tooltip,
} from 'recharts';
import { CohortData } from '../../store/analyticsStore';

interface CohortsPanelProps {
    cohorts: CohortData[];
}

const cohortColors = ['#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f43f5e', '#f97316', '#22c55e'];

export default function CohortsPanel({ cohorts }: CohortsPanelProps) {
    // Radar data for comparing cohorts
    const radarData = [
        { metric: 'Progress', ...Object.fromEntries(cohorts.map((c) => [c.name, c.averageProgress])) },
        { metric: 'Score', ...Object.fromEntries(cohorts.map((c) => [c.name, c.averageScore])) },
        { metric: 'Completion', ...Object.fromEntries(cohorts.map((c) => [c.name, c.completionRate])) },
        { metric: 'Engagement', ...Object.fromEntries(cohorts.map((c) => [c.name, c.engagementScore])) },
        { metric: 'Retention', ...Object.fromEntries(cohorts.map((c) => [c.name, c.retentionRate])) },
    ];

    const sorted = [...cohorts].sort((a, b) => b.engagementScore - a.engagementScore);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
        >
            {/* Radar Comparison */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/60 dark:border-gray-800/40 p-6 shadow-lg">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Cohort Comparison</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Multi-dimensional performance radar</p>
                <div className="h-[380px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart data={radarData}>
                            <PolarGrid stroke="#e5e7eb" strokeOpacity={0.6} />
                            <PolarAngleAxis dataKey="metric" tick={{ fontSize: 12, fill: '#9ca3af' }} />
                            <PolarRadiusAxis tick={{ fontSize: 10, fill: '#9ca3af' }} domain={[0, 100]} />
                            {cohorts.slice(0, 4).map((cohort, i) => (
                                <Radar
                                    key={cohort.id}
                                    name={cohort.name}
                                    dataKey={cohort.name}
                                    stroke={cohortColors[i]}
                                    fill={cohortColors[i]}
                                    fillOpacity={0.15}
                                    strokeWidth={2}
                                />
                            ))}
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'rgba(17,24,39,0.9)',
                                    border: 'none',
                                    borderRadius: '12px',
                                    color: '#fff',
                                    fontSize: '12px',
                                }}
                            />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap gap-3 justify-center mt-2">
                    {cohorts.slice(0, 4).map((c, i) => (
                        <div key={c.id} className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400">
                            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: cohortColors[i] }} />
                            {c.name}
                        </div>
                    ))}
                </div>
            </div>

            {/* Cohort Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                {sorted.map((cohort, idx) => (
                    <motion.div
                        key={cohort.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: idx * 0.06 }}
                        className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/60 dark:border-gray-800/40 p-5 shadow-lg hover:shadow-xl transition-shadow"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm"
                                style={{ backgroundColor: cohortColors[idx % cohortColors.length] }}
                            >
                                {cohort.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-gray-900 dark:text-white">{cohort.name}</h4>
                                <p className="text-xs text-gray-500">{cohort.size} members</p>
                            </div>
                        </div>

                        <div className="space-y-3">
                            {[
                                { label: 'Avg Progress', value: cohort.averageProgress, color: 'bg-indigo-500' },
                                { label: 'Completion', value: cohort.completionRate, color: 'bg-emerald-500' },
                                { label: 'Engagement', value: cohort.engagementScore, color: 'bg-violet-500' },
                                { label: 'Retention', value: cohort.retentionRate, color: 'bg-cyan-500' },
                            ].map((stat) => (
                                <div key={stat.label}>
                                    <div className="flex justify-between text-xs mb-1">
                                        <span className="text-gray-500">{stat.label}</span>
                                        <span className="font-medium text-gray-700 dark:text-gray-300">{stat.value.toFixed(1)}%</span>
                                    </div>
                                    <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${stat.value}%` }}
                                            transition={{ duration: 0.8, delay: 0.2 + idx * 0.05 }}
                                            className={`h-full rounded-full ${stat.color}`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800 text-center">
                            <p className="text-xs text-gray-500">Avg Score</p>
                            <p className="text-xl font-bold text-gray-900 dark:text-white">{cohort.averageScore.toFixed(1)}%</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
