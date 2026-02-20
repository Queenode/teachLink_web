'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PredictionData } from '../../store/analyticsStore';

interface PredictionsPanelProps {
    predictions: PredictionData[];
}

export default function PredictionsPanel({ predictions }: PredictionsPanelProps) {
    const sorted = [...predictions].sort((a, b) => a.predictedCompletion - b.predictedCompletion);

    const completionColor = (pct: number) => {
        if (pct >= 75) return 'text-emerald-600 dark:text-emerald-400';
        if (pct >= 50) return 'text-amber-600 dark:text-amber-400';
        return 'text-rose-600 dark:text-rose-400';
    };

    const completionBg = (pct: number) => {
        if (pct >= 75) return 'bg-emerald-500';
        if (pct >= 50) return 'bg-amber-500';
        return 'bg-rose-500';
    };

    const confidenceBadge = (conf: number) => {
        if (conf >= 85) return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400';
        if (conf >= 70) return 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400';
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
        >
            {/* Summary */}
            <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl p-6 shadow-lg text-white">
                <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">🔮</span>
                    <div>
                        <h3 className="text-lg font-bold">Predictive Analytics</h3>
                        <p className="text-sm text-white/70">AI-powered course completion predictions</p>
                    </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                        <p className="text-2xl font-bold">
                            {sorted.filter((p) => p.predictedCompletion >= 75).length}
                        </p>
                        <p className="text-xs text-white/70">On Track</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                        <p className="text-2xl font-bold">
                            {sorted.filter((p) => p.predictedCompletion >= 50 && p.predictedCompletion < 75).length}
                        </p>
                        <p className="text-xs text-white/70">At Risk</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                        <p className="text-2xl font-bold">
                            {sorted.filter((p) => p.predictedCompletion < 50).length}
                        </p>
                        <p className="text-xs text-white/70">Critical</p>
                    </div>
                </div>
            </div>

            {/* Prediction Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {sorted.map((pred, idx) => (
                    <motion.div
                        key={`${pred.userId}-${pred.courseId}`}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: idx * 0.04 }}
                        className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/60 dark:border-gray-800/40 p-5 shadow-lg hover:shadow-xl transition-shadow"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <h4 className="text-sm font-bold text-gray-900 dark:text-white">{pred.userName}</h4>
                            <span className={`px-2 py-0.5 text-[10px] font-semibold rounded-full ${confidenceBadge(pred.confidence)}`}>
                                {pred.confidence}% confidence
                            </span>
                        </div>

                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 truncate">{pred.courseName}</p>

                        {/* Progress vs Prediction */}
                        <div className="space-y-3 mb-4">
                            <div>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-gray-500">Current Progress</span>
                                    <span className="font-medium text-gray-700 dark:text-gray-300">{pred.currentProgress}%</span>
                                </div>
                                <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${pred.currentProgress}%` }}
                                        transition={{ duration: 0.8, delay: 0.2 }}
                                        className="h-full bg-indigo-500 rounded-full"
                                    />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-gray-500">Predicted Completion</span>
                                    <span className={`font-medium ${completionColor(pred.predictedCompletion)}`}>
                                        {pred.predictedCompletion}%
                                    </span>
                                </div>
                                <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${pred.predictedCompletion}%` }}
                                        transition={{ duration: 0.8, delay: 0.3 }}
                                        className={`h-full rounded-full ${completionBg(pred.predictedCompletion)}`}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Risk Factors */}
                        {pred.riskFactors.length > 0 && (
                            <div className="mb-3">
                                <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1.5">Risk Factors</p>
                                <div className="flex flex-wrap gap-1">
                                    {pred.riskFactors.map((rf, i) => (
                                        <span key={i} className="px-2 py-0.5 text-[10px] bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 rounded-full">
                                            {rf}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Recommended Actions */}
                        {pred.recommendedActions.length > 0 && (
                            <div>
                                <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1.5">Recommended Actions</p>
                                <div className="flex flex-wrap gap-1">
                                    {pred.recommendedActions.map((ra, i) => (
                                        <span key={i} className="px-2 py-0.5 text-[10px] bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 rounded-full">
                                            {ra}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
