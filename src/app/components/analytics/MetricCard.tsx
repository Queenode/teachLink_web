'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface MetricCardProps {
    title: string;
    value: string | number;
    change?: number; // percentage change
    icon: string;
    color: 'indigo' | 'emerald' | 'amber' | 'rose' | 'violet' | 'cyan';
    subtitle?: string;
    delay?: number;
}

const colorMap = {
    indigo: {
        bg: 'bg-indigo-50 dark:bg-indigo-950/40',
        iconBg: 'bg-indigo-100 dark:bg-indigo-900/60',
        text: 'text-indigo-600 dark:text-indigo-400',
        border: 'border-indigo-200/60 dark:border-indigo-800/40',
        glow: 'shadow-indigo-500/10',
    },
    emerald: {
        bg: 'bg-emerald-50 dark:bg-emerald-950/40',
        iconBg: 'bg-emerald-100 dark:bg-emerald-900/60',
        text: 'text-emerald-600 dark:text-emerald-400',
        border: 'border-emerald-200/60 dark:border-emerald-800/40',
        glow: 'shadow-emerald-500/10',
    },
    amber: {
        bg: 'bg-amber-50 dark:bg-amber-950/40',
        iconBg: 'bg-amber-100 dark:bg-amber-900/60',
        text: 'text-amber-600 dark:text-amber-400',
        border: 'border-amber-200/60 dark:border-amber-800/40',
        glow: 'shadow-amber-500/10',
    },
    rose: {
        bg: 'bg-rose-50 dark:bg-rose-950/40',
        iconBg: 'bg-rose-100 dark:bg-rose-900/60',
        text: 'text-rose-600 dark:text-rose-400',
        border: 'border-rose-200/60 dark:border-rose-800/40',
        glow: 'shadow-rose-500/10',
    },
    violet: {
        bg: 'bg-violet-50 dark:bg-violet-950/40',
        iconBg: 'bg-violet-100 dark:bg-violet-900/60',
        text: 'text-violet-600 dark:text-violet-400',
        border: 'border-violet-200/60 dark:border-violet-800/40',
        glow: 'shadow-violet-500/10',
    },
    cyan: {
        bg: 'bg-cyan-50 dark:bg-cyan-950/40',
        iconBg: 'bg-cyan-100 dark:bg-cyan-900/60',
        text: 'text-cyan-600 dark:text-cyan-400',
        border: 'border-cyan-200/60 dark:border-cyan-800/40',
        glow: 'shadow-cyan-500/10',
    },
};

export default function MetricCard({ title, value, change, icon, color, subtitle, delay = 0 }: MetricCardProps) {
    const c = colorMap[color];
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay }}
            className={`relative overflow-hidden rounded-2xl border ${c.border} ${c.bg} p-5 shadow-lg ${c.glow} hover:shadow-xl transition-shadow duration-300`}
        >
            {/* Decorative gradient blob */}
            <div className={`absolute -top-8 -right-8 w-24 h-24 rounded-full ${c.iconBg} opacity-60 blur-2xl`} />

            <div className="flex items-start justify-between relative z-10">
                <div className="flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">
                        {title}
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
                    {subtitle && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>
                    )}
                    {change !== undefined && (
                        <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${change >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                            <span>{change >= 0 ? '↑' : '↓'}</span>
                            <span>{Math.abs(change)}%</span>
                            <span className="text-gray-400 dark:text-gray-500 ml-1">vs last period</span>
                        </div>
                    )}
                </div>
                <div className={`flex items-center justify-center w-11 h-11 rounded-xl ${c.iconBg} text-xl`}>
                    {icon}
                </div>
            </div>
        </motion.div>
    );
}
