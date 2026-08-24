import type { DimensionKey } from "./constants";

export interface DimensionScores {
  coverage: number;
  shareOfVoice: number;
  sentiment: number;
  accuracy: number;
}

export interface SiteReportSnapshot extends DimensionScores {
  id: string;
  clientId: string;
  overallScore: number;
  scannedAt: string;
  reportUrl?: string | null;
}

export interface ScoreHistoryPoint {
  date: string;
  score: number;
  label: string;
}

export interface DimensionDriver {
  key: DimensionKey;
  current: number;
  previous: number;
  delta: number;
}

export interface CompetitorBenchmark {
  id: string;
  name: string;
  overallScore: number;
  coverage: number;
  shareOfVoice: number;
  sentiment: number;
  accuracy: number;
  isClient?: boolean;
}

export interface CitationPreview {
  id: string;
  question: string;
  answer: string;
  cited: boolean;
  source: string;
  platform: string;
}

export interface OnPageRecommendation {
  id: string;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  status: "open" | "in_progress" | "done";
  pageUrl?: string;
}

export interface DrummingActivityRow {
  id: string;
  drummerId: string;
  drummerName: string;
  platform: string;
  type: "proactive" | "responsive" | "amplification";
  posts: number;
  comments: number;
  engagements: number;
  lastActive: string;
}

export interface WeeklyDrummingSeries {
  week: string;
  proactive: number;
  responsive: number;
  amplification: number;
  total: number;
}

export interface ClientReportData {
  clientId: string;
  clientName: string;
  hasReportData: boolean;
  latest: SiteReportSnapshot;
  previous: SiteReportSnapshot | null;
  history: ScoreHistoryPoint[];
  drivers: DimensionDriver[];
  competitors: CompetitorBenchmark[];
  citations: CitationPreview[];
  recommendations: OnPageRecommendation[];
  drumming: {
    weeklySeries: WeeklyDrummingSeries[];
    activities: DrummingActivityRow[];
    platforms: string[];
  };
}
