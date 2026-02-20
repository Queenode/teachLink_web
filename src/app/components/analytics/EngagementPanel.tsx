'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
} from 'recharts';
import { EngagementEvent, InterventionAlert } from '../../store/analyticsStore';

interface EngagementPanelProps {
    events: EngagementEvent[];
    alerts: InterventionAlert[];
    onMarkRead: (id: string) => void;
    onDismiss: (id: string) => void;
}

const eventTypeLabels: Record<EngagementEvent['type'], string> = {
    lesson_complete: '📖 Lesson Complete',
    quiz_taken: '📝 Quiz Taken',
    video_watched: '🎥 Video Watched',
    discussion_post: '💬 Discussion Post',
    assignment_submitted: '📄 Assignment Submitted',
    login: '🔑 Login',
    resource_download: '📥 Resource Download',
};

const severityStyles: Record<InterventionAlert['severity'], string> = {
    critical: 'border-l-4 border-l-red-500 bg-red-50 dark:bg-red-950/20',
    high: 'border-l-4 border-l-orange-500 bg-orange-50 dark:bg-orange-950/20',
    medium: 'border-l-4 border-l-amber-500 bg-amber-50 dark:bg-amber-950/20',
    low: 'border-l-4 border-l-blue-400 bg-blue-50 dark:bg-blue-950/20',
};

const severityBadge: Record<InterventionAlert['severity'], string> = {
    critical: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400',
    high: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400',
    medium: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
    low: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
};

const alertTypeLabels: Record<InterventionAlert['type'], string> = {
    at_risk: '⚠️ At Risk',
    declining_engagement: '📉 Declining Engagement',
    missed_deadline: '⏰ Missed Deadline',
    low_score: '📊 Low Score',
    inactive: '💤 Inactive',
};

const pieColors = ['#6366f1', '#8b5cf6', '#ec4899', '#f97316', '#22c55e', '#06b6d4', '#eab308'];

export default function EngagementPanel({ events, alerts, onMarkRead, onDismiss }: EngagementPanelProps) {
    // Compute event type distribution for pie chart
    const typeCounts: Record<string, number> = {};
    events.forEach((e) => {
        typeCounts[e.type] = (typeCounts[e.type] || 0) + 1;
    });
    const pieData = Object.entries(typeCounts).map(([type, count]) => ({
        name: eventTypeLabels[type as EngagementEvent['type']] || type,
        value: count,
    }));

    const activeAlerts = alerts.filter((a) => !a.isDismissed);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Event Distribution */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/60 dark:border-gray-800/40 p-6 shadow-lg">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Engagement Distribution</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Activity breakdown by type</p>
                    <div className="h-[260px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={4}
                                    dataKey="value"
                                    animationBegin={0}
                                    animationDuration={800}
                                >
                                    {pieData.map((_, i) => (
                                        <Cell key={i} fill={pieColors[i % pieColors.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'rgba(17,24,39,0.9)',
                                        border: 'none',
                                        borderRadius: '12px',
                                        color: '#fff',
                                        fontSize: '12px',
                                    }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2 justify-center">
                        {pieData.map((d, i) => (
                            <div key={d.name} className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400">
                                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: pieColors[i % pieColors.length] }} />
                                {d.name} ({d.value})
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Activity Feed */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/60 dark:border-gray-800/40 p-6 shadow-lg">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Recent Activity</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Latest engagement events</p>
                    <div className="space-y-3 max-h-[380px] overflow-y-auto pr-2">
                        {events.slice(0, 15).map((event, idx) => (
                            <motion.div
                                key={event.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: idx * 0.03 }}
                                className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/40 hover:bg-gray-100 dark:hover:bg-gray-800/60 transition-colors"
                            >
                                <div className="text-lg mt-0.5">
                                    {eventTypeLabels[event.type]?.split(' ')[0] || '📌'}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                                        {event.userName}
                                    </p>
                                    <p className="text-xs text-gray-500 truncate">
                                        {eventTypeLabels[event.type]?.split(' ').slice(1).join(' ')} • {event.courseName}
                                    </p>
                                    <p className="text-[10px] text-gray-400 mt-0.5">
                                        {new Date(event.timestamp).toLocaleString()}
                                        {event.score !== undefined && ` • Score: ${event.score}%`}
                                        {event.duration !== undefined && ` • ${event.duration} min`}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Intervention Alerts */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/60 dark:border-gray-800/40 p-6 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                            Intervention Alerts
                            {activeAlerts.length > 0 && (
                                <span className="ml-2 inline-flex items-center justify-center w-6 h-6 text-[11px] font-bold bg-red-500 text-white rounded-full">
                                    {activeAlerts.length}
                                </span>
                            )}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Students needing attention</p>
                    </div>
                </div>

                <div className="space-y-3">
                    {activeAlerts.map((alert, idx) => (
                        <motion.div
                            key={alert.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: idx * 0.05 }}
                            className={`rounded-xl p-4 ${severityStyles[alert.severity]} ${!alert.isRead ? 'ring-1 ring-indigo-200 dark:ring-indigo-800' : ''}`}
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className={`px-2 py-0.5 text-[10px] font-semibold rounded-full ${severityBadge[alert.severity]}`}>
                                            {alert.severity.toUpperCase()}
                                        </span>
                                        <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
                                            {alertTypeLabels[alert.type]}
                                        </span>
                                        {!alert.isRead && (
                                            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
                                        )}
                                    </div>
                                    <p className="text-sm font-medium text-gray-900 dark:text-white">{alert.userName}</p>
                                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">{alert.message}</p>
                                    <p className="text-[10px] text-gray-400 mt-1">
                                        {alert.courseName} • {new Date(alert.timestamp).toLocaleDateString()}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    {!alert.isRead && (
                                        <button
                                            onClick={() => onMarkRead(alert.id)}
                                            className="px-2.5 py-1 text-[10px] font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-900/40 rounded-lg hover:bg-indigo-200 dark:hover:bg-indigo-900/60 transition-colors"
                                        >
                                            Mark Read
                                        </button>
                                    )}
                                    <button
                                        onClick={() => onDismiss(alert.id)}
                                        className="px-2.5 py-1 text-[10px] font-medium text-gray-500 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                                    >
                                        Dismiss
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}

                    {activeAlerts.length === 0 && (
                        <div className="text-center py-8">
                            <span className="text-4xl">✅</span>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">No active alerts — all students are on track!</p>
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
