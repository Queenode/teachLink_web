'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { EducatorPerformance } from '../../store/analyticsStore';

interface EducatorsPanelProps {
    educators: EducatorPerformance[];
}

export default function EducatorsPanel({ educators }: EducatorsPanelProps) {
    const sorted = [...educators].sort((a, b) => b.averageRating - a.averageRating);

    const StarRating = ({ rating }: { rating: number }) => {
        const full = Math.floor(rating);
        const hasHalf = rating - full >= 0.5;
        return (
            <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }, (_, i) => (
                    <span key={i} className={`text-sm ${i < full ? 'text-amber-400' : i === full && hasHalf ? 'text-amber-300' : 'text-gray-300 dark:text-gray-700'}`}>
                        ★
                    </span>
                ))}
                <span className="ml-1 text-xs font-medium text-gray-600 dark:text-gray-400">{rating.toFixed(1)}</span>
            </div>
        );
    };

    const StatBar = ({ label, value, max, color }: { label: string; value: number; max: number; color: string }) => (
        <div>
            <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-500">{label}</span>
                <span className="font-medium text-gray-700 dark:text-gray-300">
                    {label === 'Response Time' ? `${value}h` : `${value}%`}
                </span>
            </div>
            <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min((value / max) * 100, 100)}%` }}
                    transition={{ duration: 0.8 }}
                    className={`h-full rounded-full ${color}`}
                />
            </div>
        </div>
    );

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
        >
            {/* Header */}
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-6 shadow-lg text-white">
                <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">🎓</span>
                    <div>
                        <h3 className="text-lg font-bold">Educator Performance Insights</h3>
                        <p className="text-sm text-white/70">Track instructor effectiveness and student satisfaction</p>
                    </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="bg-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                        <p className="text-2xl font-bold">{educators.length}</p>
                        <p className="text-xs text-white/70">Educators</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                        <p className="text-2xl font-bold">{educators.reduce((s, e) => s + e.totalStudents, 0).toLocaleString()}</p>
                        <p className="text-xs text-white/70">Total Students</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                        <p className="text-2xl font-bold">
                            {(educators.reduce((s, e) => s + e.averageRating, 0) / educators.length).toFixed(1)}
                        </p>
                        <p className="text-xs text-white/70">Avg Rating</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                        <p className="text-2xl font-bold">${educators.reduce((s, e) => s + e.revenue, 0).toLocaleString()}</p>
                        <p className="text-xs text-white/70">Total Revenue</p>
                    </div>
                </div>
            </div>

            {/* Educator Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {sorted.map((edu, idx) => (
                    <motion.div
                        key={edu.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: idx * 0.06 }}
                        className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/60 dark:border-gray-800/40 p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                        <div className="flex items-center gap-4 mb-5">
                            <div
                                className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg"
                                style={{ backgroundColor: edu.avatar }}
                            >
                                {edu.name.split(' ').slice(-1)[0][0]}{edu.name.split(' ')[0][0]}
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 dark:text-white">{edu.name}</h4>
                                <p className="text-xs text-gray-500">{edu.coursesCreated} courses • {edu.totalStudents} students</p>
                                <StarRating rating={edu.averageRating} />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <StatBar label="Student Satisfaction" value={edu.studentSatisfaction} max={100} color="bg-emerald-500" />
                            <StatBar label="Content Quality" value={edu.contentQualityScore} max={100} color="bg-indigo-500" />
                            <StatBar label="Engagement Score" value={edu.engagementScore} max={100} color="bg-violet-500" />
                            <StatBar label="Response Time" value={edu.responseTime} max={24} color="bg-amber-500" />
                        </div>

                        <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                            <div>
                                <p className="text-xs text-gray-500">Revenue</p>
                                <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">${edu.revenue.toLocaleString()}</p>
                            </div>
                            <button className="px-3 py-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors">
                                View Profile
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
