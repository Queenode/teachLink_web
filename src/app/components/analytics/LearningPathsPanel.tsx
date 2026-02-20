'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { LearningPathNode } from '../../store/analyticsStore';

interface LearningPathsPanelProps {
    paths: LearningPathNode[];
}

const statusConfig = {
    completed: {
        bg: 'bg-emerald-100 dark:bg-emerald-900/30',
        border: 'border-emerald-400 dark:border-emerald-600',
        text: 'text-emerald-700 dark:text-emerald-400',
        icon: '✅',
        connectorColor: 'bg-emerald-400',
    },
    in_progress: {
        bg: 'bg-indigo-100 dark:bg-indigo-900/30',
        border: 'border-indigo-400 dark:border-indigo-600',
        text: 'text-indigo-700 dark:text-indigo-400',
        icon: '📖',
        connectorColor: 'bg-indigo-400',
    },
    recommended: {
        bg: 'bg-amber-50 dark:bg-amber-900/20',
        border: 'border-amber-300 dark:border-amber-700',
        text: 'text-amber-700 dark:text-amber-400',
        icon: '💡',
        connectorColor: 'bg-amber-300',
    },
    locked: {
        bg: 'bg-gray-100 dark:bg-gray-800/40',
        border: 'border-gray-300 dark:border-gray-700',
        text: 'text-gray-500 dark:text-gray-500',
        icon: '🔒',
        connectorColor: 'bg-gray-300',
    },
};

const typeIcons: Record<LearningPathNode['type'], string> = {
    course: '📚',
    quiz: '📝',
    project: '🛠️',
    certification: '🏆',
};

export default function LearningPathsPanel({ paths }: LearningPathsPanelProps) {
    const completed = paths.filter((p) => p.status === 'completed').length;
    const progress = paths.length > 0 ? ((completed / paths.length) * 100).toFixed(0) : '0';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
        >
            {/* Header */}
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-6 shadow-lg text-white">
                <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">🗺️</span>
                    <div>
                        <h3 className="text-lg font-bold">Learning Path Optimization</h3>
                        <p className="text-sm text-white/70">Personalized learning journey based on analytics</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex-1">
                        <div className="flex justify-between text-sm mb-2">
                            <span>Overall Progress</span>
                            <span className="font-bold">{progress}%</span>
                        </div>
                        <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 1, delay: 0.3 }}
                                className="h-full bg-white rounded-full"
                            />
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-2xl font-bold">{completed}/{paths.length}</p>
                        <p className="text-xs text-white/70">Completed</p>
                    </div>
                </div>
            </div>

            {/* Path Visualization */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/60 dark:border-gray-800/40 p-6 shadow-lg">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Recommended Path</h3>

                <div className="relative">
                    {/* Vertical connector line */}
                    <div className="absolute left-7 top-6 bottom-6 w-0.5 bg-gray-200 dark:bg-gray-800" />

                    <div className="space-y-4">
                        {paths.map((node, idx) => {
                            const config = statusConfig[node.status];
                            return (
                                <motion.div
                                    key={node.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                                    className="relative flex items-start gap-4"
                                >
                                    {/* Node dot */}
                                    <div className={`relative z-10 w-14 h-14 rounded-2xl border-2 ${config.border} ${config.bg} flex items-center justify-center text-xl shadow-sm`}>
                                        {typeIcons[node.type]}
                                    </div>

                                    {/* Content */}
                                    <div className={`flex-1 rounded-xl border ${config.border} ${config.bg} p-4 transition-all duration-200 hover:shadow-md`}>
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h4 className={`text-sm font-bold ${config.text}`}>{node.title}</h4>
                                                    <span className="text-lg">{config.icon}</span>
                                                </div>
                                                <div className="flex items-center gap-3 text-xs text-gray-500">
                                                    <span className="capitalize">{node.type}</span>
                                                    {node.duration && <span>⏱ {node.duration}h</span>}
                                                    {node.score !== undefined && <span>🎯 Score: {node.score}%</span>}
                                                </div>
                                            </div>
                                            <span className={`px-2.5 py-0.5 text-[10px] font-semibold rounded-full ${config.bg} ${config.text} border ${config.border}`}>
                                                {node.status.replace('_', ' ').toUpperCase()}
                                            </span>
                                        </div>

                                        {/* Prerequisites */}
                                        {node.prerequisiteIds.length > 0 && (
                                            <div className="mt-2 flex items-center gap-1 text-[10px] text-gray-400">
                                                <span>Prerequisites:</span>
                                                {node.prerequisiteIds.map((pid) => {
                                                    const prereq = paths.find((p) => p.id === pid);
                                                    return prereq ? (
                                                        <span key={pid} className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-gray-500">
                                                            {prereq.title}
                                                        </span>
                                                    ) : null;
                                                })}
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
