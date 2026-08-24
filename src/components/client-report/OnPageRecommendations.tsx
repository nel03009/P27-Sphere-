import { ExternalLink } from "lucide-react";
import { ReportSectionEmpty } from "@/components/ReportSectionEmpty";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { OnPageRecommendation } from "./types";
import { cn } from "@/lib/utils";

interface OnPageRecommendationsProps {
  recommendations: OnPageRecommendation[];
}

const priorityVariant: Record<
  OnPageRecommendation["priority"],
  "destructive" | "default" | "secondary"
> = {
  high: "destructive",
  medium: "default",
  low: "secondary",
};

const statusLabel: Record<OnPageRecommendation["status"], string> = {
  open: "Open",
  in_progress: "In progress",
  done: "Done",
};

export function OnPageRecommendations({ recommendations }: OnPageRecommendationsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">On-page recommendations</CardTitle>
        <p className="text-sm text-muted-foreground">
          Actions to improve AEO performance on your site
        </p>
      </CardHeader>
      <CardContent className="space-y-3">
        {recommendations.length === 0 ? (
          <ReportSectionEmpty message="No on-page recommendations yet for this client." />
        ) : (
          recommendations.map((rec) => (
          <div
            key={rec.id}
            className="flex flex-col gap-2 rounded-lg border p-4 sm:flex-row sm:items-start sm:justify-between"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-medium">{rec.title}</h4>
                <Badge variant={priorityVariant[rec.priority]}>{rec.priority}</Badge>
                <Badge
                  variant="outline"
                  className={cn(rec.status === "done" && "border-emerald-300 text-emerald-700")}
                >
                  {statusLabel[rec.status]}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{rec.description}</p>
              {rec.pageUrl && (
                <a
                  href={rec.pageUrl}
                  className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  View page
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        ))
        )}
      </CardContent>
    </Card>
  );
}
