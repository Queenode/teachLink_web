'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LearnerProfile } from '../../store/analyticsStore';

interface LearnerTableProps {
    learners: LearnerProfile[];
}

type SortKey = 'name' | 'averageScore' | 'engagementScore' | 'streak' | 'riskLevel';

export default function LearnerTable({ learners }: LearnerTableProps) {
    const [sortKey, setSortKey] = useState<SortKey>('riskLevel');
    const [sortAsc, setSortAsc] = useState(true);
    const [filter, setFilter] = useState<'all' | 'low' | 'medium' | 'high'>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedLearner, setSelectedLearner] = useState<LearnerProfile | null>(null);

    const handleSort = (key: SortKey) => {
        if (sortKey === key) setSortAsc(!sortAsc);
        else { setSortKey(key); setSortAsc(true); }
    };

    const filtered = learners
        .filter((l) => filter === 'all' || l.riskLevel === filter)
        .filter((l) => l.name.toLowerCase().includes(searchQuery.toLowerCase()))
        .sort((a, b) => {
            let cmp = 0;
            if (sortKey === 'name') cmp = a.name.localeCompare(b.name);
            else if (sortKey === 'riskLevel') {
                const order = { high: 0, medium: 1, low: 2 };
                cmp = order[a.riskLevel] - order[b.riskLevel];
            } else cmp = (a[sortKey] as number) - (b[sortKey] as number);
            return sortAsc ? cmp : -cmp;
        });

    const riskBadge = (risk: string) => {
        const styles: Record<string, string> = {
            low: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
            medium: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
            high: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-400',
        };
        return (
            <span className={`px-2.5 py-1 text-[11px] font-semibold rounded-full ${styles[risk]}`}>
                {risk.charAt(0).toUpperCase() + risk.slice(1)} Risk
            </span>
        );
    };

    const ScoreBar = ({ value, color }: { value: number; color: string }) => (
        <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className={`h-full rounded-full ${color}`}
                />
            </div>
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400 w-8 text-right">{value}%</span>
        </div>
    );

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/60 dark:border-gray-800/40 shadow-lg overflow-hidden"
        >
            {/* Header */}
            <div className="p-6 border-b border-gray-100 dark:border-gray-800">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Learner Performance</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{filtered.length} learners</p>
                    </div>
                    <div className="flex items-center gap-3">
                        {/* Search */}
                        <div className="relative">
                            <input
                                id="learner-search"
                                type="text"
                                placeholder="Search learners..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-48 pl-8 pr-3 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                            />
                            <span className="absolute left-2.5 top-2.5 text-gray-400 text-sm">🔍</span>
                        </div>
                        {/* Filter */}
                        <select
                            id="learner-risk-filter"
                            value={filter}
                            onChange={(e) => setFilter(e.target.value as any)}
                            className="px-3 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                        >
                            <option value="all">All Risks</option>
                            <option value="high">High Risk</option>
                            <option value="medium">Medium Risk</option>
                            <option value="low">Low Risk</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                            {[
                                { key: 'name' as SortKey, label: 'Learner' },
                                { key: 'averageScore' as SortKey, label: 'Avg Score' },
                                { key: 'engagementScore' as SortKey, label: 'Engagement' },
                                { key: 'streak' as SortKey, label: 'Streak' },
                                { key: 'riskLevel' as SortKey, label: 'Risk' },
                            ].map((col) => (
                                <th
                                    key={col.key}
                                    className="px-6 py-4 cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                                    onClick={() => handleSort(col.key)}
                                >
                                    <span className="flex items-center gap-1">
                                        {col.label}
                                        {sortKey === col.key && <span>{sortAsc ? '↑' : '↓'}</span>}
                                    </span>
                                </th>
                            ))}
                            <th className="px-6 py-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                        {filtered.map((learner, idx) => (
                            <motion.tr
                                key={learner.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: idx * 0.03 }}
                                className="hover:bg-gray-50/80 dark:hover:bg-gray-800/40 transition-colors"
                            >
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm"
                                            style={{ backgroundColor: learner.avatar }}
                                        >
                                            {learner.name.split(' ').map((n) => n[0]).join('')}
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-900 dark:text-white">{learner.name}</p>
                                            <p className="text-xs text-gray-500">{learner.enrolledCourses} courses • {learner.totalStudyHours}h studied</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 w-40">
                                    <ScoreBar value={learner.averageScore} color="bg-indigo-500" />
                                </td>
                                <td className="px-6 py-4 w-40">
                                    <ScoreBar
                                        value={learner.engagementScore}
                                        color={
                                            learner.engagementScore >= 70
                                                ? 'bg-emerald-500'
                                                : learner.engagementScore >= 40
                                                    ? 'bg-amber-500'
                                                    : 'bg-rose-500'
                                        }
                                    />
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-1.5">
                                        <span className="text-lg">🔥</span>
                                        <span className="text-sm font-semibold text-gray-900 dark:text-white">{learner.streak}</span>
                                        <span className="text-xs text-gray-400">days</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">{riskBadge(learner.riskLevel)}</td>
                                <td className="px-6 py-4">
                                    <button
                                        onClick={() => setSelectedLearner(selectedLearner?.id === learner.id ? null : learner)}
                                        className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                                    >
                                        Details
                                    </button>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Selected Learner Detail Panel */}
            <AnimatePresence>
                {selectedLearner && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="border-t border-gray-100 dark:border-gray-800 overflow-hidden"
                    >
                        <div className="p-6 bg-gradient-to-r from-indigo-50/50 to-violet-50/50 dark:from-indigo-950/20 dark:to-violet-950/20">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                                        style={{ backgroundColor: selectedLearner.avatar }}
                                    >
                                        {selectedLearner.name.split(' ').map((n) => n[0]).join('')}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 dark:text-white">{selectedLearner.name}</h4>
                                        <p className="text-sm text-gray-500">Last active: {new Date(selectedLearner.lastActive).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedLearner(null)}
                                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                                >
                                    ✕
                                </button>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                <div className="bg-white/80 dark:bg-gray-900/60 rounded-xl p-3 text-center">
                                    <p className="text-2xl font-bold text-indigo-600">{selectedLearner.enrolledCourses}</p>
                                    <p className="text-xs text-gray-500">Enrolled</p>
                                </div>
                                <div className="bg-white/80 dark:bg-gray-900/60 rounded-xl p-3 text-center">
                                    <p className="text-2xl font-bold text-emerald-600">{selectedLearner.completedCourses}</p>
                                    <p className="text-xs text-gray-500">Completed</p>
                                </div>
                                <div className="bg-white/80 dark:bg-gray-900/60 rounded-xl p-3 text-center">
                                    <p className="text-2xl font-bold text-amber-600">{selectedLearner.totalStudyHours}h</p>
                                    <p className="text-xs text-gray-500">Study Hours</p>
                                </div>
                                <div className="bg-white/80 dark:bg-gray-900/60 rounded-xl p-3 text-center">
                                    <p className="text-2xl font-bold text-violet-600">{selectedLearner.predictedCompletion}%</p>
                                    <p className="text-xs text-gray-500">Predicted Completion</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
