import { useQuery } from "@tanstack/react-query";
import { subDays, isAfter, isBefore, parseISO, endOfDay } from "date-fns";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import { DIMENSION_KEYS } from "./constants";
import { getMockClientReport } from "./mockData";
import type {
  ClientReportData,
  CitationPreview,
  CompetitorBenchmark,
  DimensionDriver,
  DrummingActivityRow,
  OnPageRecommendation,
  ScoreHistoryPoint,
  SiteReportSnapshot,
  WeeklyDrummingSeries,
} from "./types";

function mapReportRow(row: Record<string, unknown>): SiteReportSnapshot {
  return {
    id: String(row.id),
    clientId: String(row.client_id),
    overallScore: Number(row.overall_score ?? row.aeo_score ?? 0),
    coverage: Number(row.coverage ?? 0),
    shareOfVoice: Number(row.share_of_voice ?? row.shareOfVoice ?? 0),
    sentiment: Number(row.sentiment ?? 0),
    accuracy: Number(row.accuracy ?? 0),
    scannedAt: String(row.scanned_at ?? row.created_at ?? new Date().toISOString()),
    reportUrl: (row.report_url as string | null) ?? null,
  };
}

function buildDrivers(
  latest: SiteReportSnapshot,
  previous: SiteReportSnapshot | null
): DimensionDriver[] {
  return DIMENSION_KEYS.map((key) => ({
    key,
    current: latest[key],
    previous: previous?.[key] ?? latest[key],
    delta: latest[key] - (previous?.[key] ?? latest[key]),
  }));
}

async function fetchClientReport(clientId: string): Promise<ClientReportData> {
  if (!isSupabaseConfigured || !supabase) {
    return getMockClientReport(clientId);
  }

  try {
    const [
      clientResult,
      reportsResult,
      competitorsResult,
      citationsResult,
      recommendationsResult,
      drummingResult,
    ] = await Promise.all([
      supabase.from("clients").select("id, name").eq("id", clientId).maybeSingle(),
      supabase
        .from("site_reports")
        .select("*")
        .eq("client_id", clientId)
        .order("scanned_at", { ascending: false })
        .limit(24),
      supabase
        .from("report_competitors")
        .select("*")
        .eq("client_id", clientId)
        .order("overall_score", { ascending: false }),
      supabase
        .from("report_citations")
        .select("*")
        .eq("client_id", clientId)
        .order("created_at", { ascending: false })
        .limit(12),
      supabase
        .from("report_recommendations")
        .select("*")
        .eq("client_id", clientId)
        .order("priority", { ascending: true })
        .limit(20),
      supabase
        .from("drumming_activity")
        .select("*")
        .eq("client_id", clientId)
        .order("last_active", { ascending: false })
        .limit(100),
    ]);

    const reports = (reportsResult.data ?? []).map((row) =>
      mapReportRow(row as Record<string, unknown>)
    );

    if (reports.length === 0) {
      return getMockClientReport(clientId);
    }

    const latest = reports[0];
    const previous = reports[1] ?? null;

    const history: ScoreHistoryPoint[] = [...reports]
      .reverse()
      .map((report) => ({
        date: report.scannedAt,
        score: report.overallScore,
        label: new Date(report.scannedAt).toLocaleDateString(undefined, {
          month: "short",
          day: "numeric",
        }),
      }));

    const competitors: CompetitorBenchmark[] = (competitorsResult.data ?? []).map(
      (row: Record<string, unknown>) => ({
        id: String(row.id),
        name: String(row.name ?? "Competitor"),
        overallScore: Number(row.overall_score ?? 0),
        coverage: Number(row.coverage ?? 0),
        shareOfVoice: Number(row.share_of_voice ?? 0),
        sentiment: Number(row.sentiment ?? 0),
        accuracy: Number(row.accuracy ?? 0),
        isClient: Boolean(row.is_client),
      })
    );

    if (competitors.length === 0) {
      return {
        ...getMockClientReport(clientId),
        clientId,
        latest,
        previous,
        history,
        drivers: buildDrivers(latest, previous),
      };
    }

    const citations: CitationPreview[] = (citationsResult.data ?? []).map(
      (row: Record<string, unknown>) => ({
        id: String(row.id),
        question: String(row.question ?? ""),
        answer: String(row.answer ?? ""),
        cited: Boolean(row.cited ?? row.is_cited),
        source: String(row.source ?? "AI"),
        platform: String(row.platform ?? row.source ?? "AI"),
      })
    );

    const recommendations: OnPageRecommendation[] = (
      recommendationsResult.data ?? []
    ).map((row: Record<string, unknown>) => ({
      id: String(row.id),
      title: String(row.title ?? ""),
      description: String(row.description ?? ""),
      priority: (row.priority as OnPageRecommendation["priority"]) ?? "medium",
      status: (row.status as OnPageRecommendation["status"]) ?? "open",
      pageUrl: row.page_url ? String(row.page_url) : undefined,
    }));

    const activities: DrummingActivityRow[] = (drummingResult.data ?? []).map(
      (row: Record<string, unknown>) => ({
        id: String(row.id),
        drummerId: String(row.drummer_id ?? row.user_id ?? row.id),
        drummerName: String(row.drummer_name ?? row.name ?? "Drummer"),
        platform: String(row.platform ?? "forums"),
        type: (row.type as DrummingActivityRow["type"]) ?? "proactive",
        posts: Number(row.posts ?? 0),
        comments: Number(row.comments ?? 0),
        engagements: Number(row.engagements ?? 0),
        lastActive: String(row.last_active ?? row.created_at ?? new Date().toISOString()),
      })
    );

    const weeklyMap = new Map<string, WeeklyDrummingSeries>();
    for (const activity of activities) {
      const week = new Date(activity.lastActive).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      });
      const existing = weeklyMap.get(week) ?? {
        week,
        proactive: 0,
        responsive: 0,
        amplification: 0,
        total: 0,
      };
      existing[activity.type] += activity.posts + activity.comments;
      existing.total = existing.proactive + existing.responsive + existing.amplification;
      weeklyMap.set(week, existing);
    }

    const weeklySeries = Array.from(weeklyMap.values()).slice(-8);
    const platforms = Array.from(new Set(activities.map((a) => a.platform)));

    const mock = getMockClientReport(clientId);

    return {
      clientId,
      clientName: String(clientResult.data?.name ?? mock.clientName),
      latest,
      previous,
      history,
      drivers: buildDrivers(latest, previous),
      competitors,
      citations: citations.length ? citations : mock.citations,
      recommendations: recommendations.length ? recommendations : mock.recommendations,
      drumming: {
        weeklySeries: weeklySeries.length ? weeklySeries : mock.drumming.weeklySeries,
        activities: activities.length ? activities : mock.drumming.activities,
        platforms: platforms.length ? platforms : mock.drumming.platforms,
      },
    };
  } catch {
    return getMockClientReport(clientId);
  }
}

export function filterDrummingActivities(
  activities: DrummingActivityRow[],
  options: {
    timePreset: string;
    customFrom?: string;
    customTo?: string;
    type: string;
    platform: string;
  }
) {
  const now = new Date();
  let from: Date | null = null;

  if (options.timePreset === "7d") from = subDays(now, 7);
  else if (options.timePreset === "30d") from = subDays(now, 30);
  else if (options.timePreset === "90d") from = subDays(now, 90);
  else if (options.timePreset === "custom" && options.customFrom) {
    from = parseISO(options.customFrom);
  }

  const to =
    options.timePreset === "custom" && options.customTo
      ? endOfDay(parseISO(options.customTo))
      : now;

  return activities.filter((activity) => {
    const activeAt = parseISO(activity.lastActive);
    if (from && isBefore(activeAt, from)) return false;
    if (options.timePreset === "custom" && options.customTo && isAfter(activeAt, to)) return false;
    if (options.type !== "all" && activity.type !== options.type) return false;
    if (options.platform !== "all" && activity.platform !== options.platform) return false;
    return true;
  });
}

export function useClientReport(clientId?: string) {
  const resolvedId = clientId ?? "demo-client-001";

  return useQuery({
    queryKey: ["client-report", resolvedId],
    queryFn: () => fetchClientReport(resolvedId),
    enabled: Boolean(resolvedId),
  });
}
