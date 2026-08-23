import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DIMENSION_DESCRIPTIONS,
  DIMENSION_KEYS,
  DIMENSION_LABELS,
  COLORS,
} from "./constants";
import type { DimensionScores } from "./types";
import { cn } from "@/lib/utils";

interface DimensionCardsProps {
  scores: DimensionScores;
}

function scoreColor(score: number) {
  if (score >= 75) return "text-emerald-600";
  if (score >= 55) return "text-amber-600";
  return "text-red-600";
}

export function DimensionCards({ scores }: DimensionCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {DIMENSION_KEYS.map((key) => {
        const value = scores[key];
        const pct = Math.min(100, Math.max(0, value));

        return (
          <Card key={key} className="overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">
                {DIMENSION_LABELS[key]}
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                {DIMENSION_DESCRIPTIONS[key]}
              </p>
            </CardHeader>
            <CardContent>
              <div className={cn("text-3xl font-bold tabular-nums", scoreColor(value))}>
                {value}
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${pct}%`,
                    background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.accent})`,
                  }}
                />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
