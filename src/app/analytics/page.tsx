'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAnalytics } from '../hooks/useAnalytics';
import { DateRange } from '../store/analyticsStore';
import AnalyticsNav from '../components/analytics/AnalyticsNav';
import MetricCard from '../components/analytics/MetricCard';
import PerformanceChart from '../components/analytics/PerformanceChart';
import LearnerTable from '../components/analytics/LearnerTable';
import CourseAnalyticsPanel from '../components/analytics/CourseAnalyticsPanel';
import EngagementPanel from '../components/analytics/EngagementPanel';
import PredictionsPanel from '../components/analytics/PredictionsPanel';
import CohortsPanel from '../components/analytics/CohortsPanel';
import EducatorsPanel from '../components/analytics/EducatorsPanel';
import CompliancePanel from '../components/analytics/CompliancePanel';
import LearningPathsPanel from '../components/analytics/LearningPathsPanel';

const dateRangeOptions: { value: DateRange; label: string }[] = [
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' },
    { value: '90d', label: '90 Days' },
    { value: '1y', label: '1 Year' },
    { value: 'all', label: 'All Time' },
];

export default function AnalyticsPage() {
    const {
        activeView,
        dateRange,
        isLoading,
        isRefreshing,
        // Summary metrics
        totalLearners,
        activeLearners,
        averagePlatformScore,
        totalRevenue,
        platformEngagementRate,
        courseCompletionRate,
        // Data
        performanceTimeline,
        learnerProfiles,
        courseAnalytics,
        engagementEvents,
        predictions,
        cohorts,
        interventionAlerts,
        educatorPerformance,
        learningPaths,
        complianceReports,
        // Computed
        unreadAlerts,
        atRiskLearners,
        // Actions
        changeDateRange,
        changeView,
        refreshData,
        markAlertRead,
        dismissAlert,
    } = useAnalytics();

    // Loading skeleton
    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4 sm:p-6 lg:p-8">
                <div className="max-w-[1440px] mx-auto space-y-6">
                    {/* Header skeleton */}
                    <div className="animate-pulse">
                        <div className="h-8 w-64 bg-gray-200 dark:bg-gray-800 rounded-lg mb-2" />
                        <div className="h-4 w-96 bg-gray-200 dark:bg-gray-800 rounded-lg" />
                    </div>
                    {/* Metric skeletons */}
                    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <div key={i} className="h-28 bg-gray-200 dark:bg-gray-800 rounded-2xl animate-pulse" />
                        ))}
                    </div>
                    {/* Chart skeleton */}
                    <div className="h-96 bg-gray-200 dark:bg-gray-800 rounded-2xl animate-pulse" />
                </div>
            </div>
        );
    }

    const renderActiveView = () => {
        switch (activeView) {
            case 'overview':
                return (
                    <motion.div
                        key="overview"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-6"
                    >
                        <PerformanceChart data={performanceTimeline} />

                        {/* Quick insights */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* At Risk Learners */}
                            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/60 dark:border-gray-800/40 p-6 shadow-lg">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">⚠️ At-Risk Learners</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{atRiskLearners.length} learners need attention</p>
                                <div className="space-y-3">
                                    {atRiskLearners.slice(0, 5).map((learner) => (
                                        <div key={learner.id} className="flex items-center justify-between p-3 rounded-xl bg-rose-50/80 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs"
                                                    style={{ backgroundColor: learner.avatar }}
                                                >
                                                    {learner.name.split(' ').map((n) => n[0]).join('')}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-gray-900 dark:text-white">{learner.name}</p>
                                                    <p className="text-[10px] text-gray-500">{learner.engagementScore}% engagement</p>
                                                </div>
                                            </div>
                                            <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                                                {learner.predictedCompletion}% predicted
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Top Courses */}
                            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/60 dark:border-gray-800/40 p-6 shadow-lg">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">🏆 Top Courses</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">By enrollment count</p>
                                <div className="space-y-3">
                                    {courseAnalytics
                                        .sort((a, b) => b.enrolled - a.enrolled)
                                        .slice(0, 5)
                                        .map((course, idx) => (
                                            <div key={course.id} className="flex items-center gap-3">
                                                <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-indigo-100 dark:bg-indigo-900/40 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                                                    {idx + 1}
                                                </span>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{course.title}</p>
                                                    <div className="flex items-center gap-3 text-[10px] text-gray-500">
                                                        <span>{course.enrolled} enrolled</span>
                                                        <span>⭐ {course.satisfaction.toFixed(1)}</span>
                                                        <span>${course.revenue.toLocaleString()}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                </div>
                            </div>
                        </div>

                        {/* Recent engagement events */}
                        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/60 dark:border-gray-800/40 p-6 shadow-lg">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">📡 Live Activity Feed</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                {engagementEvents.slice(0, 9).map((event, idx) => {
                                    const typeEmojis: Record<string, string> = {
                                        lesson_complete: '📖', quiz_taken: '📝', video_watched: '🎥',
                                        discussion_post: '💬', assignment_submitted: '📄', login: '🔑', resource_download: '📥',
                                    };
                                    return (
                                        <motion.div
                                            key={event.id}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ duration: 0.3, delay: idx * 0.04 }}
                                            className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/40 hover:bg-gray-100 dark:hover:bg-gray-800/60 transition-colors"
                                        >
                                            <span className="text-lg">{typeEmojis[event.type] || '📌'}</span>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs font-medium text-gray-900 dark:text-white truncate">{event.userName}</p>
                                                <p className="text-[10px] text-gray-500 truncate">{event.courseName}</p>
                                            </div>
                                            <span className="text-[10px] text-gray-400 whitespace-nowrap">
                                                {new Date(event.timestamp).toLocaleDateString()}
                                            </span>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>
                );

            case 'learners':
                return (
                    <motion.div key="learners" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <LearnerTable learners={learnerProfiles} />
                    </motion.div>
                );

            case 'courses':
                return (
                    <motion.div key="courses" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <CourseAnalyticsPanel courses={courseAnalytics} />
                    </motion.div>
                );

            case 'engagement':
                return (
                    <motion.div key="engagement" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <EngagementPanel
                            events={engagementEvents}
                            alerts={interventionAlerts}
                            onMarkRead={markAlertRead}
                            onDismiss={dismissAlert}
                        />
                    </motion.div>
                );

            case 'predictions':
                return (
                    <motion.div key="predictions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <PredictionsPanel predictions={predictions} />
                    </motion.div>
                );

            case 'cohorts':
                return (
                    <motion.div key="cohorts" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <CohortsPanel cohorts={cohorts} />
                    </motion.div>
                );

            case 'educators':
                return (
                    <motion.div key="educators" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <EducatorsPanel educators={educatorPerformance} />
                    </motion.div>
                );

            case 'compliance':
                return (
                    <motion.div key="compliance" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <CompliancePanel reports={complianceReports} />
                    </motion.div>
                );

            case 'paths':
                return (
                    <motion.div key="paths" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <LearningPathsPanel paths={learningPaths} />
                    </motion.div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
            {/* Header */}
            <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200/60 dark:border-gray-800/40">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div>
                            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                                📊 Learning Analytics
                            </h1>
                            <p className="text-xs text-gray-500 dark:text-gray-400 -mt-0.5">Advanced performance tracking & insights</p>
                        </div>

                        <div className="flex items-center gap-3">
                            {/* Date Range Selector */}
                            <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
                                {dateRangeOptions.map((opt) => (
                                    <button
                                        key={opt.value}
                                        id={`date-range-${opt.value}`}
                                        onClick={() => changeDateRange(opt.value)}
                                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 ${dateRange === opt.value
                                                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                                                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                                            }`}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>

                            {/* Refresh Button */}
                            <button
                                id="analytics-refresh"
                                onClick={refreshData}
                                disabled={isRefreshing}
                                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${isRefreshing ? 'opacity-60 cursor-not-allowed' : ''
                                    }`}
                            >
                                <span className={isRefreshing ? 'animate-spin' : ''}>🔄</span>
                                {isRefreshing ? 'Refreshing...' : 'Refresh'}
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Navigation */}
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-4">
                <AnalyticsNav
                    activeView={activeView}
                    onViewChange={changeView}
                    unreadAlertCount={unreadAlerts.length}
                />
            </div>

            {/* Main Content */}
            <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
                {/* Summary Metric Cards - always visible */}
                {activeView === 'overview' && (
                    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
                        <MetricCard
                            title="Total Learners"
                            value={totalLearners.toLocaleString()}
                            change={8.2}
                            icon="👥"
                            color="indigo"
                            subtitle={`${activeLearners} active this week`}
                            delay={0}
                        />
                        <MetricCard
                            title="Active Learners"
                            value={activeLearners.toLocaleString()}
                            change={12.5}
                            icon="🟢"
                            color="emerald"
                            subtitle="Last 7 days"
                            delay={0.05}
                        />
                        <MetricCard
                            title="Avg Score"
                            value={`${averagePlatformScore}%`}
                            change={3.1}
                            icon="🎯"
                            color="violet"
                            subtitle="Across all courses"
                            delay={0.1}
                        />
                        <MetricCard
                            title="Completion Rate"
                            value={`${courseCompletionRate}%`}
                            change={-2.4}
                            icon="📈"
                            color="amber"
                            subtitle="Course completion"
                            delay={0.15}
                        />
                        <MetricCard
                            title="Engagement"
                            value={`${platformEngagementRate}%`}
                            change={5.7}
                            icon="⚡"
                            color="cyan"
                            subtitle="Platform-wide"
                            delay={0.2}
                        />
                        <MetricCard
                            title="Revenue"
                            value={`$${totalRevenue.toLocaleString()}`}
                            change={15.3}
                            icon="💰"
                            color="rose"
                            subtitle="Total earnings"
                            delay={0.25}
                        />
                    </div>
                )}

                {/* Active View Content */}
                <AnimatePresence mode="wait">
                    {renderActiveView()}
                </AnimatePresence>
            </main>
        </div>
    );
}
