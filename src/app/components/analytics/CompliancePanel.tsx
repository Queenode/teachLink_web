'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ComplianceReport } from '../../store/analyticsStore';

interface CompliancePanelProps {
    reports: ComplianceReport[];
}

const statusConfig = {
    compliant: {
        bg: 'bg-emerald-50 dark:bg-emerald-950/20',
        border: 'border-emerald-200 dark:border-emerald-800',
        badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
        icon: '✅',
        label: 'Compliant',
    },
    non_compliant: {
        bg: 'bg-rose-50 dark:bg-rose-950/20',
        border: 'border-rose-200 dark:border-rose-800',
        badge: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-400',
        icon: '❌',
        label: 'Non-Compliant',
    },
    pending: {
        bg: 'bg-amber-50 dark:bg-amber-950/20',
        border: 'border-amber-200 dark:border-amber-800',
        badge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
        icon: '⏳',
        label: 'Pending',
    },
};

const typeLabels: Record<ComplianceReport['type'], string> = {
    course_completion: '📖 Course Completion',
    certification: '🏆 Certification',
    assessment: '📝 Assessment',
    attendance: '📋 Attendance',
};

export default function CompliancePanel({ reports }: CompliancePanelProps) {
    const compliant = reports.filter((r) => r.status === 'compliant').length;
    const nonCompliant = reports.filter((r) => r.status === 'non_compliant').length;
    const pending = reports.filter((r) => r.status === 'pending').length;
    const complianceRate = reports.length > 0 ? ((compliant / reports.length) * 100).toFixed(1) : '0';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
        >
            {/* Summary Header */}
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-6 shadow-lg text-white">
                <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">📋</span>
                    <div>
                        <h3 className="text-lg font-bold">Compliance Reporting</h3>
                        <p className="text-sm text-white/70">Institutional compliance and regulatory tracking</p>
                    </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="bg-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                        <p className="text-2xl font-bold">{complianceRate}%</p>
                        <p className="text-xs text-white/70">Compliance Rate</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                        <p className="text-2xl font-bold text-emerald-300">{compliant}</p>
                        <p className="text-xs text-white/70">Compliant</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                        <p className="text-2xl font-bold text-amber-300">{pending}</p>
                        <p className="text-xs text-white/70">Pending</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                        <p className="text-2xl font-bold text-rose-300">{nonCompliant}</p>
                        <p className="text-xs text-white/70">Non-Compliant</p>
                    </div>
                </div>
            </div>

            {/* Report Cards */}
            <div className="space-y-4">
                {reports.map((report, idx) => {
                    const config = statusConfig[report.status];
                    return (
                        <motion.div
                            key={report.id}
                            initial={{ opacity: 0, x: -15 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: idx * 0.06 }}
                            className={`rounded-2xl border ${config.border} ${config.bg} p-5 shadow-sm hover:shadow-md transition-shadow`}
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-lg">{config.icon}</span>
                                        <h4 className="font-bold text-gray-900 dark:text-white">{report.title}</h4>
                                    </div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className={`px-2.5 py-0.5 text-[10px] font-semibold rounded-full ${config.badge}`}>
                                            {config.label}
                                        </span>
                                        <span className="text-xs text-gray-500">{typeLabels[report.type]}</span>
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">{report.details}</p>
                                    <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                                        <span>📅 Due: {new Date(report.dueDate).toLocaleDateString()}</span>
                                        {report.completedDate && (
                                            <span>✅ Completed: {new Date(report.completedDate).toLocaleDateString()}</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </motion.div>
    );
}
