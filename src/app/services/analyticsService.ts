import {
  LearnerProfile,
  CourseAnalytics,
  EngagementEvent,
  PerformanceDataPoint,
  PredictionData,
  CohortData,
  InterventionAlert,
  EducatorPerformance,
  LearningPathNode,
  ComplianceReport,
  DateRange,
} from '../store/analyticsStore';

// ── Helpers ────────────────────────────────────────────────────────────────

const names = [
  'Alex Johnson', 'Sarah Chen', 'Marcus Williams', 'Priya Patel', 'Jordan Kim',
  'Emily Rodriguez', 'David Okafor', 'Lisa Tanaka', 'Ryan Mitchell', 'Fatima Al-Hassan',
  'Chris Anderson', 'Maria Santos', 'James Wilson', 'Aisha Bakari', 'Tom Nguyen',
  'Rachel Green', 'Omar Hassan', 'Yuki Yamamoto', 'Carlos Rivera', 'Nina Petrov',
];

const courseNames = [
  'Web3 UX Design Principles', 'Smart Contract Security', 'Scaling DApps on Starknet',
  'Introduction to Blockchain', 'DeFi Protocol Design', 'NFT Marketplace Development',
  'Cairo Programming Fundamentals', 'Decentralized Identity Systems', 'Tokenomics & Game Theory',
  'ZK Proofs for Beginners', 'Cross-Chain Interoperability', 'DAO Governance Frameworks',
];

const avatarColors = ['#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f43f5e', '#ef4444', '#f97316', '#eab308', '#22c55e', '#14b8a6', '#06b6d4'];

function rand(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randFloat(min: number, max: number, decimals = 1): number {
  return parseFloat((Math.random() * (max - min) + min).toFixed(decimals));
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

function getDateRangeDays(range: DateRange): number {
  switch (range) {
    case '7d': return 7;
    case '30d': return 30;
    case '90d': return 90;
    case '1y': return 365;
    case 'all': return 730;
    default: return 30;
  }
}

// ── Data Generators ────────────────────────────────────────────────────────

export function generateLearnerProfiles(count = 20): LearnerProfile[] {
  return Array.from({ length: count }, (_, i) => {
    const avgScore = rand(40, 98);
    const engagement = rand(20, 100);
    const riskLevel = engagement < 40 ? 'high' : engagement < 65 ? 'medium' : 'low';
    return {
      id: `learner-${i + 1}`,
      name: names[i % names.length],
      avatar: avatarColors[i % avatarColors.length],
      enrolledCourses: rand(1, 6),
      completedCourses: rand(0, 4),
      averageScore: avgScore,
      engagementScore: engagement,
      totalStudyHours: rand(5, 300),
      streak: rand(0, 45),
      riskLevel,
      lastActive: daysAgo(rand(0, 14)),
      predictedCompletion: rand(30, 100),
    };
  });
}

export function generateCourseAnalytics(): CourseAnalytics[] {
  return courseNames.map((title, i) => {
    const enrolled = rand(50, 500);
    const completed = rand(10, enrolled);
    return {
      id: `course-${i + 1}`,
      title,
      enrolled,
      completed,
      averageScore: randFloat(55, 95),
      averageCompletionTime: rand(8, 60),
      dropoffRate: randFloat(5, 45),
      satisfaction: randFloat(3.2, 5.0),
      engagementRate: randFloat(40, 95),
      revenue: rand(500, 25000),
      trend: pick(['up', 'down', 'stable']) as 'up' | 'down' | 'stable',
    };
  });
}

export function generateEngagementEvents(count = 50): EngagementEvent[] {
  const types: EngagementEvent['type'][] = [
    'lesson_complete', 'quiz_taken', 'video_watched', 'discussion_post',
    'assignment_submitted', 'login', 'resource_download',
  ];
  return Array.from({ length: count }, (_, i) => {
    const type = pick(types);
    return {
      id: `event-${i + 1}`,
      userId: `learner-${rand(1, 20)}`,
      userName: pick(names),
      type,
      courseId: `course-${rand(1, 12)}`,
      courseName: pick(courseNames),
      timestamp: daysAgo(rand(0, 30)),
      duration: type === 'video_watched' ? rand(5, 90) : type === 'quiz_taken' ? rand(10, 60) : undefined,
      score: type === 'quiz_taken' || type === 'assignment_submitted' ? rand(40, 100) : undefined,
    };
  }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export function generatePerformanceTimeline(range: DateRange): PerformanceDataPoint[] {
  const days = getDateRangeDays(range);
  const points: PerformanceDataPoint[] = [];
  let baseCompletion = 55;
  let baseScore = 72;
  let baseEngagement = 65;
  let baseUsers = 150;

  for (let i = days; i >= 0; i--) {
    baseCompletion += randFloat(-2, 3);
    baseScore += randFloat(-1, 2);
    baseEngagement += randFloat(-3, 4);
    baseUsers += rand(-5, 10);

    baseCompletion = Math.max(30, Math.min(95, baseCompletion));
    baseScore = Math.max(50, Math.min(98, baseScore));
    baseEngagement = Math.max(30, Math.min(100, baseEngagement));
    baseUsers = Math.max(80, baseUsers);

    const d = new Date();
    d.setDate(d.getDate() - i);
    points.push({
      date: d.toISOString().split('T')[0],
      completionRate: parseFloat(baseCompletion.toFixed(1)),
      averageScore: parseFloat(baseScore.toFixed(1)),
      engagement: parseFloat(baseEngagement.toFixed(1)),
      activeUsers: baseUsers,
      newEnrollments: rand(2, 20),
      revenue: rand(100, 3000),
    });
  }
  return points;
}

export function generatePredictions(): PredictionData[] {
  const riskFactors = [
    'Low login frequency', 'Declining quiz scores', 'Missed 2+ deadlines',
    'No video engagement', 'Below-average assignment scores', 'Inactive for 7+ days',
    'Low discussion participation', 'Skipping lessons',
  ];
  const actions = [
    'Send personalized encouragement', 'Offer tutoring session', 'Simplify next assignment',
    'Schedule check-in meeting', 'Provide additional resources', 'Adjust learning path',
    'Enable peer mentoring', 'Reduce workload temporarily',
  ];

  return Array.from({ length: 15 }, (_, i) => ({
    userId: `learner-${i + 1}`,
    userName: names[i % names.length],
    courseId: `course-${rand(1, 12)}`,
    courseName: pick(courseNames),
    currentProgress: rand(15, 85),
    predictedCompletion: rand(20, 100),
    confidence: randFloat(60, 98),
    riskFactors: Array.from({ length: rand(1, 3) }, () => pick(riskFactors)),
    recommendedActions: Array.from({ length: rand(1, 3) }, () => pick(actions)),
  }));
}

export function generateCohorts(): CohortData[] {
  const cohortNames = [
    'Spring 2026 Cohort', 'Web3 Beginners', 'Advanced Developers', 'Enterprise Team A',
    'Evening Learners', 'Weekend Warriors', 'Self-paced Group', 'Bootcamp Graduates',
  ];
  return cohortNames.map((name, i) => ({
    id: `cohort-${i + 1}`,
    name,
    size: rand(15, 120),
    averageProgress: randFloat(25, 90),
    averageScore: randFloat(55, 95),
    completionRate: randFloat(20, 85),
    engagementScore: randFloat(35, 98),
    retentionRate: randFloat(50, 98),
  }));
}

export function generateInterventionAlerts(): InterventionAlert[] {
  const types: InterventionAlert['type'][] = ['at_risk', 'declining_engagement', 'missed_deadline', 'low_score', 'inactive'];
  const severities: InterventionAlert['severity'][] = ['low', 'medium', 'high', 'critical'];
  const messages: Record<InterventionAlert['type'], string[]> = {
    at_risk: ['Shows signs of dropping out', 'Performance trending downward significantly'],
    declining_engagement: ['Login frequency dropped by 60%', 'Stopped watching video lessons'],
    missed_deadline: ['Missed assignment deadline by 3 days', 'Second missed quiz this month'],
    low_score: ['Scored below 50% on recent quiz', 'Assignment grade below threshold'],
    inactive: ['No activity for 10 days', 'Last seen 2 weeks ago'],
  };

  return Array.from({ length: 12 }, (_, i) => {
    const type = pick(types);
    return {
      id: `alert-${i + 1}`,
      userId: `learner-${rand(1, 20)}`,
      userName: pick(names),
      type,
      severity: pick(severities),
      message: pick(messages[type]),
      courseId: `course-${rand(1, 12)}`,
      courseName: pick(courseNames),
      timestamp: daysAgo(rand(0, 7)),
      isRead: Math.random() > 0.6,
      isDismissed: false,
    };
  }).sort((a, b) => {
    const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    return severityOrder[a.severity] - severityOrder[b.severity];
  });
}

export function generateEducatorPerformance(): EducatorPerformance[] {
  const educatorNames = [
    'Dr. Elena Fischer', 'Prof. James Wright', 'Dr. Amira Khan',
    'Prof. Michael Chang', 'Dr. Sofia Lopez', 'Prof. David Nakamura',
  ];
  return educatorNames.map((name, i) => ({
    id: `educator-${i + 1}`,
    name,
    avatar: avatarColors[i],
    coursesCreated: rand(2, 8),
    totalStudents: rand(50, 800),
    averageRating: randFloat(3.5, 5.0),
    studentSatisfaction: randFloat(70, 98),
    responseTime: randFloat(0.5, 24),
    contentQualityScore: randFloat(65, 99),
    engagementScore: randFloat(55, 98),
    revenue: rand(2000, 50000),
  }));
}

export function generateLearningPaths(): LearningPathNode[] {
  return [
    { id: 'lp-1', title: 'Blockchain Basics', type: 'course', status: 'completed', score: 92, duration: 12, prerequisiteIds: [] },
    { id: 'lp-2', title: 'Blockchain Quiz', type: 'quiz', status: 'completed', score: 88, duration: 1, prerequisiteIds: ['lp-1'] },
    { id: 'lp-3', title: 'Smart Contract Fundamentals', type: 'course', status: 'completed', score: 85, duration: 18, prerequisiteIds: ['lp-1'] },
    { id: 'lp-4', title: 'Cairo Programming', type: 'course', status: 'in_progress', score: undefined, duration: 24, prerequisiteIds: ['lp-3'] },
    { id: 'lp-5', title: 'DApp Development Project', type: 'project', status: 'recommended', prerequisiteIds: ['lp-4'] },
    { id: 'lp-6', title: 'Advanced Security', type: 'course', status: 'recommended', duration: 20, prerequisiteIds: ['lp-3'] },
    { id: 'lp-7', title: 'Starknet Developer Certification', type: 'certification', status: 'locked', prerequisiteIds: ['lp-5', 'lp-6'] },
    { id: 'lp-8', title: 'ZK Proofs Deep Dive', type: 'course', status: 'locked', duration: 30, prerequisiteIds: ['lp-4'] },
  ];
}

export function generateComplianceReports(): ComplianceReport[] {
  return [
    { id: 'cr-1', title: 'Annual Security Training', type: 'course_completion', status: 'compliant', dueDate: '2026-03-15', completedDate: '2026-02-10', details: '95% of employees completed the annual security training module.' },
    { id: 'cr-2', title: 'Data Privacy Certification', type: 'certification', status: 'pending', dueDate: '2026-04-01', details: '67% certified. 33% have exams scheduled before deadline.' },
    { id: 'cr-3', title: 'Q1 Assessment Completion', type: 'assessment', status: 'compliant', dueDate: '2026-03-31', completedDate: '2026-02-18', details: 'All mandatory Q1 assessments have been completed by staff.' },
    { id: 'cr-4', title: 'Mandatory Workshop Attendance', type: 'attendance', status: 'non_compliant', dueDate: '2026-02-28', details: '12 staff members have not yet attended the required workshop.' },
    { id: 'cr-5', title: 'Ethics Training Module', type: 'course_completion', status: 'pending', dueDate: '2026-05-01', details: 'New module rolled out. 45% completion so far.' },
    { id: 'cr-6', title: 'Instructor Quality Review', type: 'assessment', status: 'compliant', dueDate: '2026-02-15', completedDate: '2026-02-14', details: 'All instructors passed the quality review with minimum score of 80%.' },
  ];
}

// ── Aggregation ────────────────────────────────────────────────────────────

export function computeSummaryMetrics(
  learners: LearnerProfile[],
  courses: CourseAnalytics[],
  events: EngagementEvent[],
) {
  const totalLearners = learners.length;
  const activeLearners = learners.filter(
    (l) => new Date(l.lastActive).getTime() > Date.now() - 7 * 24 * 60 * 60 * 1000
  ).length;
  const averagePlatformScore = parseFloat(
    (learners.reduce((sum, l) => sum + l.averageScore, 0) / totalLearners).toFixed(1)
  );
  const totalRevenue = courses.reduce((sum, c) => sum + c.revenue, 0);
  const platformEngagementRate = parseFloat(
    (learners.reduce((sum, l) => sum + l.engagementScore, 0) / totalLearners).toFixed(1)
  );
  const courseCompletionRate = parseFloat(
    (courses.reduce((sum, c) => sum + (c.completed / c.enrolled) * 100, 0) / courses.length).toFixed(1)
  );

  return {
    totalLearners,
    activeLearners,
    averagePlatformScore,
    totalRevenue,
    platformEngagementRate,
    courseCompletionRate,
  };
}
