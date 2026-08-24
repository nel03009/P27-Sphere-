import { Link } from "react-router-dom";
import { format, parseISO } from "date-fns";
import { ArrowLeft, ExternalLink, TrendingUp } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { COLORS } from "./constants";
import { DimensionCards } from "./DimensionCards";
import { ScoreOverTimeChart } from "./ScoreOverTimeChart";
import { DriversSection } from "./DriversSection";
import { CompetitorSection } from "./CompetitorSection";
import { CitationQASection } from "./CitationQASection";
import { OnPageRecommendations } from "./OnPageRecommendations";
import { DrummingActivitySection } from "./DrummingActivitySection";
import { useClientReport } from "./useClientReport";

export interface ClientReportPageProps {
  clientId?: string;
  embedded?: boolean;
}

function ScoreRing({ score }: { score: number }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex h-36 w-36 items-center justify-center">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="10"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={COLORS.primary}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700"
        />
      </svg>
      <div className="absolute text-center">
        <div className="text-4xl font-bold tabular-nums" style={{ color: COLORS.primary }}>
          {score}
        </div>
        <div className="text-xs text-muted-foreground">AEO Score</div>
      </div>
    </div>
  );
}

function ReportSkeleton() {
  return (
    <div className="space-y-6 p-6">
      <Skeleton className="h-8 w-64" />
      <Skeleton className="h-40 w-full" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-32" />
        ))}
      </div>
      <Skeleton className="h-72 w-full" />
    </div>
  );
}

export function ClientReportPage({ clientId, embedded = false }: ClientReportPageProps) {
  const { data, isLoading, isError } = useClientReport(clientId);

  if (isLoading) return <ReportSkeleton />;

  if (isError || !data) {
    return (
      <div className="p-6 text-center text-muted-foreground">
        Unable to load client report. Please try again later.
      </div>
    );
  }

  if (!data.hasReportData) {
    return (
      <div className={embedded ? "space-y-4" : "mx-auto max-w-7xl p-6"}>
        <EmptyState
          title="No report data yet"
          description={`${data.clientName} does not have site report scans yet. Reports appear here after the first AEO scan completes.`}
        />
      </div>
    );
  }

  const { latest, previous, history, drivers, competitors, citations, recommendations, drumming } =
    data;
  const overallDelta = previous ? latest.overallScore - previous.overallScore : 0;

  return (
    <div className={embedded ? "space-y-8" : "mx-auto max-w-7xl space-y-8 p-6"}>
      {!embedded && (
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link to={`/clients/${data.clientId}`}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to client
            </Link>
          </Button>
        </div>
      )}

      <section className="rounded-xl border bg-gradient-to-br from-background to-muted/30 p-6 shadow-sm">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight">
                {embedded ? "Your AEO Report" : `${data.clientName} — AEO Report`}
              </h1>
              <Badge variant="outline">Latest scan</Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              Scanned {format(parseISO(latest.scannedAt), "MMMM d, yyyy")}
              {previous && (
                <span className="ml-2 inline-flex items-center gap-1">
                  <TrendingUp className="h-3.5 w-3.5" />
                  {overallDelta >= 0 ? "+" : ""}
                  {overallDelta} vs previous
                </span>
              )}
            </p>
            {latest.reportUrl && (
              <Button variant="outline" size="sm" asChild>
                <a href={latest.reportUrl} target="_blank" rel="noreferrer">
                  View full AEO report
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            )}
          </div>
          <ScoreRing score={latest.overallScore} />
        </div>
      </section>

      <section>
        <DimensionCards scores={latest} />
      </section>

      <section>
        <ScoreOverTimeChart data={history} />
      </section>

      <section>
        <DriversSection drivers={drivers} />
      </section>

      <section>
        <CompetitorSection competitors={competitors} />
      </section>

      <section>
        <CitationQASection citations={citations} />
      </section>

      <section>
        <OnPageRecommendations recommendations={recommendations} />
      </section>

      <section>
        <DrummingActivitySection
          weeklySeries={drumming.weeklySeries}
          activities={drumming.activities}
          platforms={drumming.platforms}
        />
      </section>
    </div>
  );
}

export default ClientReportPage;
