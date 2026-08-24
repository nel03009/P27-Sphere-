import { ReportSectionEmpty } from "@/components/ReportSectionEmpty";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DIMENSION_LABELS } from "./constants";
import type { CompetitorBenchmark } from "./types";
import { cn } from "@/lib/utils";

interface CompetitorSectionProps {
  competitors: CompetitorBenchmark[];
}

export function CompetitorSection({ competitors }: CompetitorSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Competitor benchmark</CardTitle>
        <p className="text-sm text-muted-foreground">
          How you compare across AEO dimensions
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {competitors.length === 0 ? (
          <ReportSectionEmpty message="No competitor benchmarks yet for this client." />
        ) : (
          <>
        <div className="grid gap-3 md:hidden">
          {competitors.map((competitor) => (
            <div
              key={competitor.id}
              className={cn(
                "rounded-lg border p-4",
                competitor.isClient && "border-primary/40 bg-primary/5"
              )}
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="font-medium">{competitor.name}</span>
                {competitor.isClient && <Badge>You</Badge>}
              </div>
              <div className="text-2xl font-bold tabular-nums">
                {competitor.overallScore}
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                <span>Coverage: {competitor.coverage}</span>
                <span>SoV: {competitor.shareOfVoice}</span>
                <span>Sentiment: {competitor.sentiment}</span>
                <span>Accuracy: {competitor.accuracy}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Brand</TableHead>
                <TableHead className="text-right">Overall</TableHead>
                <TableHead className="text-right">{DIMENSION_LABELS.coverage}</TableHead>
                <TableHead className="text-right">
                  {DIMENSION_LABELS.shareOfVoice}
                </TableHead>
                <TableHead className="text-right">{DIMENSION_LABELS.sentiment}</TableHead>
                <TableHead className="text-right">{DIMENSION_LABELS.accuracy}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {competitors.map((competitor) => (
                <TableRow
                  key={competitor.id}
                  className={cn(competitor.isClient && "bg-primary/5")}
                >
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      {competitor.name}
                      {competitor.isClient && <Badge variant="secondary">You</Badge>}
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-semibold tabular-nums">
                    {competitor.overallScore}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {competitor.coverage}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {competitor.shareOfVoice}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {competitor.sentiment}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {competitor.accuracy}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
