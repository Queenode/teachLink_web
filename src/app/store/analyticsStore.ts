'use client';

import { create } from 'zustand';

// ── Types ──────────────────────────────────────────────────────────────────

export interface LearnerProfile {
  id: string;
  name: string;
  avatar: string;
  enrolledCourses: number;
  completedCourses: number;
  averageScore: number;
  engagementScore: number;
  totalStudyHours: number;
  streak: number;
  riskLevel: 'low' | 'medium' | 'high';
  lastActive: string;
  predictedCompletion: number; // percentage
}

export interface CourseAnalytics {
  id: string;
  title: string;
  enrolled: number;
  completed: number;
  averageScore: number;
  averageCompletionTime: number; // hours
  dropoffRate: number;
  satisfaction: number;
  engagementRate: number;
  revenue: number;
  trend: 'up' | 'down' | 'stable';
}

export interface EngagementEvent {
  id: string;
  userId: string;
  userName: string;
  type: 'lesson_complete' | 'quiz_taken' | 'video_watched' | 'discussion_post' | 'assignment_submitted' | 'login' | 'resource_download';
  courseId: string;
  courseName: string;
  timestamp: string;
  duration?: number;
  score?: number;
}

export interface PerformanceDataPoint {
  date: string;
  completionRate: number;
  averageScore: number;
  engagement: number;
  activeUsers: number;
  newEnrollments: number;
  revenue: number;
}

export interface PredictionData {
  userId: string;
  userName: string;
  courseId: string;
  courseName: string;
  currentProgress: number;
  predictedCompletion: number;
  confidence: number;
  riskFactors: string[];
  recommendedActions: string[];
}

export interface CohortData {
  id: string;
  name: string;
  size: number;
  averageProgress: number;
  averageScore: number;
  completionRate: number;
  engagementScore: number;
  retentionRate: number;
}

export interface InterventionAlert {
  id: string;
  userId: string;
  userName: string;
  type: 'at_risk' | 'declining_engagement' | 'missed_deadline' | 'low_score' | 'inactive';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  courseId: string;
  courseName: string;
  timestamp: string;
  isRead: boolean;
  isDismissed: boolean;
}

export interface EducatorPerformance {
  id: string;
  name: string;
  avatar: string;
  coursesCreated: number;
  totalStudents: number;
  averageRating: number;
  studentSatisfaction: number;
  responseTime: number; // hours
  contentQualityScore: number;
  engagementScore: number;
  revenue: number;
}

export interface LearningPathNode {
  id: string;
  title: string;
  type: 'course' | 'quiz' | 'project' | 'certification';
  status: 'completed' | 'in_progress' | 'recommended' | 'locked';
  score?: number;
  duration?: number;
  prerequisiteIds: string[];
}

export interface ComplianceReport {
  id: string;
  title: string;
  type: 'course_completion' | 'certification' | 'assessment' | 'attendance';
  status: 'compliant' | 'non_compliant' | 'pending';
  dueDate: string;
  completedDate?: string;
  details: string;
}

export type DateRange = '7d' | '30d' | '90d' | '1y' | 'all';
export type AnalyticsView = 'overview' | 'learners' | 'courses' | 'engagement' | 'predictions' | 'cohorts' | 'educators' | 'compliance' | 'paths';

// ── Store ──────────────────────────────────────────────────────────────────

interface AnalyticsState {
  // View state
  activeView: AnalyticsView;
  dateRange: DateRange;
  isLoading: boolean;
  isRefreshing: boolean;

  // Data
  performanceTimeline: PerformanceDataPoint[];
  learnerProfiles: LearnerProfile[];
  courseAnalytics: CourseAnalytics[];
  engagementEvents: EngagementEvent[];
  predictions: PredictionData[];
  cohorts: CohortData[];
  interventionAlerts: InterventionAlert[];
  educatorPerformance: EducatorPerformance[];
  learningPaths: LearningPathNode[];
  complianceReports: ComplianceReport[];

  // Summary metrics
  totalLearners: number;
  activeLearners: number;
  averagePlatformScore: number;
  totalRevenue: number;
  platformEngagementRate: number;
  courseCompletionRate: number;

  // Actions
  setActiveView: (view: AnalyticsView) => void;
  setDateRange: (range: DateRange) => void;
  setLoading: (loading: boolean) => void;
  setRefreshing: (refreshing: boolean) => void;
  setPerformanceTimeline: (data: PerformanceDataPoint[]) => void;
  setLearnerProfiles: (profiles: LearnerProfile[]) => void;
  setCourseAnalytics: (analytics: CourseAnalytics[]) => void;
  setEngagementEvents: (events: EngagementEvent[]) => void;
  setPredictions: (predictions: PredictionData[]) => void;
  setCohorts: (cohorts: CohortData[]) => void;
  setInterventionAlerts: (alerts: InterventionAlert[]) => void;
  setEducatorPerformance: (educators: EducatorPerformance[]) => void;
  setLearningPaths: (paths: LearningPathNode[]) => void;
  setComplianceReports: (reports: ComplianceReport[]) => void;
  setSummaryMetrics: (metrics: Partial<Pick<AnalyticsState, 'totalLearners' | 'activeLearners' | 'averagePlatformScore' | 'totalRevenue' | 'platformEngagementRate' | 'courseCompletionRate'>>) => void;
  markAlertRead: (alertId: string) => void;
  dismissAlert: (alertId: string) => void;
}

export const useAnalyticsStore = create<AnalyticsState>((set) => ({
  // View state
  activeView: 'overview',
  dateRange: '30d',
  isLoading: true,
  isRefreshing: false,

  // Data
  performanceTimeline: [],
  learnerProfiles: [],
  courseAnalytics: [],
  engagementEvents: [],
  predictions: [],
  cohorts: [],
  interventionAlerts: [],
  educatorPerformance: [],
  learningPaths: [],
  complianceReports: [],

  // Summary metrics
  totalLearners: 0,
  activeLearners: 0,
  averagePlatformScore: 0,
  totalRevenue: 0,
  platformEngagementRate: 0,
  courseCompletionRate: 0,

  // Actions
  setActiveView: (view) => set({ activeView: view }),
  setDateRange: (range) => set({ dateRange: range }),
  setLoading: (loading) => set({ isLoading: loading }),
  setRefreshing: (refreshing) => set({ isRefreshing: refreshing }),
  setPerformanceTimeline: (data) => set({ performanceTimeline: data }),
  setLearnerProfiles: (profiles) => set({ learnerProfiles: profiles }),
  setCourseAnalytics: (analytics) => set({ courseAnalytics: analytics }),
  setEngagementEvents: (events) => set({ engagementEvents: events }),
  setPredictions: (predictions) => set({ predictions: predictions }),
  setCohorts: (cohorts) => set({ cohorts: cohorts }),
  setInterventionAlerts: (alerts) => set({ interventionAlerts: alerts }),
  setEducatorPerformance: (educators) => set({ educatorPerformance: educators }),
  setLearningPaths: (paths) => set({ learningPaths: paths }),
  setComplianceReports: (reports) => set({ complianceReports: reports }),
  setSummaryMetrics: (metrics) => set((state) => ({ ...state, ...metrics })),
  markAlertRead: (alertId) =>
    set((state) => ({
      interventionAlerts: state.interventionAlerts.map((a) =>
        a.id === alertId ? { ...a, isRead: true } : a
      ),
    })),
  dismissAlert: (alertId) =>
    set((state) => ({
      interventionAlerts: state.interventionAlerts.map((a) =>
        a.id === alertId ? { ...a, isDismissed: true } : a
      ),
    })),
}));
