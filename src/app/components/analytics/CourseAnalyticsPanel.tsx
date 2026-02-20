'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { CourseAnalytics } from '../../store/analyticsStore';

interface CourseAnalyticsPanelProps {
    courses: CourseAnalytics[];
}

export default function CourseAnalyticsPanel({ courses }: CourseAnalyticsPanelProps) {
    const [sortBy, setSortBy] = useState<'enrolled' | 'satisfaction' | 'dropoffRate' | 'revenue'>('enrolled');
    const [selectedCourse, setSelectedCourse] = useState<CourseAnalytics | null>(null);

    const sorted = [...courses].sort((a, b) => {
        if (sortBy === 'dropoffRate') return a.dropoffRate - b.dropoffRate;
        return (b[sortBy] as number) - (a[sortBy] as number);
    });

    const barData = sorted.map((c) => ({
        name: c.title.length > 20 ? c.title.substring(0, 20) + '…' : c.title,
        enrolled: c.enrolled,
        completed: c.completed,
        fullName: c.title,
    }));

    const trendIcon = (trend: string) => {
        if (trend === 'up') return <span className="text-emerald-500">↑</span>;
        if (trend === 'down') return <span className="text-rose-500">↓</span>;
        return <span className="text-gray-400">→</span>;
    };

    const barColors = ['#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f43f5e', '#f97316', '#eab308', '#22c55e', '#14b8a6', '#06b6d4', '#3b82f6'];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
        >
            {/* Enrollment Bar Chart */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/60 dark:border-gray-800/40 p-6 shadow-lg">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Course Enrollment vs Completion</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Comparison across all courses</p>
                <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={barData} margin={{ top: 5, right: 10, left: -10, bottom: 50 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.5} />
                            <XAxis
                                dataKey="name"
                                tick={{ fontSize: 10, fill: '#9ca3af' }}
                                tickLine={false}
                                angle={-35}
                                textAnchor="end"
                                height={70}
                            />
                            <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'rgba(17,24,39,0.9)',
                                    border: 'none',
                                    borderRadius: '12px',
                                    color: '#fff',
                                    fontSize: '12px',
                                }}
                                formatter={(value: number, name: string) => [value, name === 'enrolled' ? 'Enrolled' : 'Completed']}
                                labelFormatter={(_, payload) => payload?.[0]?.payload?.fullName || ''}
                            />
                            <Bar dataKey="enrolled" name="Enrolled" radius={[4, 4, 0, 0]}>
                                {barData.map((_, i) => (
                                    <Cell key={i} fill={barColors[i % barColors.length]} fillOpacity={0.8} />
                                ))}
                            </Bar>
                            <Bar dataKey="completed" name="Completed" fill="#22c55e" radius={[4, 4, 0, 0]} fillOpacity={0.7} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Course Cards Grid */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/60 dark:border-gray-800/40 p-6 shadow-lg">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Course Details</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{courses.length} courses</p>
                    </div>
                    <select
                        id="course-sort"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className="px-3 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                    >
                        <option value="enrolled">Most Enrolled</option>
                        <option value="satisfaction">Highest Rated</option>
                        <option value="revenue">Top Revenue</option>
                        <option value="dropoffRate">Lowest Dropoff</option>
                    </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {sorted.map((course, idx) => (
                        <motion.div
                            key={course.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: idx * 0.05 }}
                            onClick={() => setSelectedCourse(selectedCourse?.id === course.id ? null : course)}
                            className={`rounded-xl border p-4 cursor-pointer transition-all duration-200 hover:shadow-md ${selectedCourse?.id === course.id
                                    ? 'border-indigo-400 dark:border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/20 shadow-md'
                                    : 'border-gray-200/80 dark:border-gray-800/60 hover:border-indigo-200 dark:hover:border-indigo-800'
                                }`}
                        >
                            <div className="flex items-start justify-between mb-3">
                                <h4 className="text-sm font-semibold text-gray-900 dark:text-white flex-1 pr-2">
                                    {course.title}
                                </h4>
                                {trendIcon(course.trend)}
                            </div>

                            <div className="grid grid-cols-3 gap-3 text-center">
                                <div>
                                    <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">{course.enrolled}</p>
                                    <p className="text-[10px] text-gray-500 uppercase tracking-wider">Enrolled</p>
                                </div>
                                <div>
                                    <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                                        ⭐ {course.satisfaction.toFixed(1)}
                                    </p>
                                    <p className="text-[10px] text-gray-500 uppercase tracking-wider">Rating</p>
                                </div>
                                <div>
                                    <p className="text-lg font-bold text-amber-600 dark:text-amber-400">
                                        ${course.revenue.toLocaleString()}
                                    </p>
                                    <p className="text-[10px] text-gray-500 uppercase tracking-wider">Revenue</p>
                                </div>
                            </div>

                            {selectedCourse?.id === course.id && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className="mt-4 pt-4 border-t border-gray-200/60 dark:border-gray-700/40 grid grid-cols-2 gap-3 text-sm"
                                >
                                    <div>
                                        <span className="text-gray-500">Completion Rate</span>
                                        <p className="font-semibold text-gray-900 dark:text-white">
                                            {((course.completed / course.enrolled) * 100).toFixed(1)}%
                                        </p>
                                    </div>
                                    <div>
                                        <span className="text-gray-500">Dropoff Rate</span>
                                        <p className="font-semibold text-rose-600">{course.dropoffRate}%</p>
                                    </div>
                                    <div>
                                        <span className="text-gray-500">Avg Completion Time</span>
                                        <p className="font-semibold text-gray-900 dark:text-white">{course.averageCompletionTime}h</p>
                                    </div>
                                    <div>
                                        <span className="text-gray-500">Engagement Rate</span>
                                        <p className="font-semibold text-indigo-600">{course.engagementRate}%</p>
                                    </div>
                                </motion.div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
