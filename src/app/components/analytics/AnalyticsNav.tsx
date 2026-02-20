'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AnalyticsView } from '../../store/analyticsStore';

interface AnalyticsNavProps {
    activeView: AnalyticsView;
    onViewChange: (view: AnalyticsView) => void;
    unreadAlertCount: number;
}

const navItems: { key: AnalyticsView; label: string; icon: string }[] = [
    { key: 'overview', label: 'Overview', icon: '📊' },
    { key: 'learners', label: 'Learners', icon: '👥' },
    { key: 'courses', label: 'Courses', icon: '📚' },
    { key: 'engagement', label: 'Engagement', icon: '⚡' },
    { key: 'predictions', label: 'Predictions', icon: '🔮' },
    { key: 'cohorts', label: 'Cohorts', icon: '🏷️' },
    { key: 'educators', label: 'Educators', icon: '🎓' },
    { key: 'compliance', label: 'Compliance', icon: '📋' },
    { key: 'paths', label: 'Learning Paths', icon: '🗺️' },
];

export default function AnalyticsNav({ activeView, onViewChange, unreadAlertCount }: AnalyticsNavProps) {
    return (
        <nav className="flex items-center gap-1 overflow-x-auto pb-2 scrollbar-hide" id="analytics-nav">
            {navItems.map((item) => {
                const isActive = activeView === item.key;
                return (
                    <button
                        key={item.key}
                        id={`analytics-nav-${item.key}`}
                        onClick={() => onViewChange(item.key)}
                        className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 ${isActive
                                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/60'
                            }`}
                    >
                        {isActive && (
                            <motion.div
                                layoutId="activeTab"
                                className="absolute inset-0 bg-indigo-600 rounded-xl"
                                style={{ zIndex: -1 }}
                                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                            />
                        )}
                        <span>{item.icon}</span>
                        <span>{item.label}</span>
                        {item.key === 'engagement' && unreadAlertCount > 0 && (
                            <span className="ml-1 flex items-center justify-center w-5 h-5 text-[10px] font-bold bg-red-500 text-white rounded-full">
                                {unreadAlertCount > 9 ? '9+' : unreadAlertCount}
                            </span>
                        )}
                    </button>
                );
            })}
        </nav>
    );
}
