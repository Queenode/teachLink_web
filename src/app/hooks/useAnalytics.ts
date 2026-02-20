'use client';

import { useCallback, useEffect, useRef } from 'react';
import { useAnalyticsStore, DateRange, AnalyticsView } from '../store/analyticsStore';
import {
  generateLearnerProfiles,
  generateCourseAnalytics,
  generateEngagementEvents,
  generatePerformanceTimeline,
  generatePredictions,
  generateCohorts,
  generateInterventionAlerts,
  generateEducatorPerformance,
  generateLearningPaths,
  generateComplianceReports,
  computeSummaryMetrics,
} from '../services/analyticsService';

export function useAnalytics() {
  const store = useAnalyticsStore();
  const initialLoadDone = useRef(false);

  // Load all analytics data
  const loadAnalyticsData = useCallback(
    async (range: DateRange) => {
      store.setLoading(true);

      // Simulate network latency
      await new Promise((r) => setTimeout(r, 600));

      const learners = generateLearnerProfiles(20);
      const courses = generateCourseAnalytics();
      const events = generateEngagementEvents(50);
      const timeline = generatePerformanceTimeline(range);
      const predictions = generatePredictions();
      const cohorts = generateCohorts();
      const alerts = generateInterventionAlerts();
      const educators = generateEducatorPerformance();
      const paths = generateLearningPaths();
      const compliance = generateComplianceReports();
      const summary = computeSummaryMetrics(learners, courses, events);

      store.setLearnerProfiles(learners);
      store.setCourseAnalytics(courses);
      store.setEngagementEvents(events);
      store.setPerformanceTimeline(timeline);
      store.setPredictions(predictions);
      store.setCohorts(cohorts);
      store.setInterventionAlerts(alerts);
      store.setEducatorPerformance(educators);
      store.setLearningPaths(paths);
      store.setComplianceReports(compliance);
      store.setSummaryMetrics(summary);

      store.setLoading(false);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  // Refresh data (keeps current view)
  const refreshData = useCallback(async () => {
    store.setRefreshing(true);
    await loadAnalyticsData(store.dateRange);
    store.setRefreshing(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [store.dateRange]);

  // Change date range
  const changeDateRange = useCallback(
    (range: DateRange) => {
      store.setDateRange(range);
      loadAnalyticsData(range);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  // Change view
  const changeView = useCallback(
    (view: AnalyticsView) => {
      store.setActiveView(view);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  // Auto-load on first mount
  useEffect(() => {
    if (!initialLoadDone.current) {
      initialLoadDone.current = true;
      loadAnalyticsData(store.dateRange);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Computed helpers
  const unreadAlerts = store.interventionAlerts.filter((a) => !a.isRead && !a.isDismissed);
  const criticalAlerts = store.interventionAlerts.filter((a) => a.severity === 'critical' && !a.isDismissed);
  const atRiskLearners = store.learnerProfiles.filter((l) => l.riskLevel === 'high');
  const topCourses = [...store.courseAnalytics].sort((a, b) => b.enrolled - a.enrolled).slice(0, 5);
  const recentEvents = store.engagementEvents.slice(0, 10);

  return {
    // State
    ...store,
    // Computed
    unreadAlerts,
    criticalAlerts,
    atRiskLearners,
    topCourses,
    recentEvents,
    // Actions
    loadAnalyticsData,
    refreshData,
    changeDateRange,
    changeView,
  };
}
