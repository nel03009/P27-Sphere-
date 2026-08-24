import { CheckCircle2, XCircle } from "lucide-react";
import { ReportSectionEmpty } from "@/components/ReportSectionEmpty";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { CitationPreview } from "./types";
import { cn } from "@/lib/utils";

interface CitationQASectionProps {
  citations: CitationPreview[];
}

export function CitationQASection({ citations }: CitationQASectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Citation Q&amp;A</CardTitle>
        <p className="text-sm text-muted-foreground">
          AI answer previews — whether your brand was cited
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {citations.length === 0 ? (
          <ReportSectionEmpty message="No citation previews yet for this client." />
        ) : (
          citations.map((citation) => (
          <div
            key={citation.id}
            className={cn(
              "rounded-lg border p-4",
              citation.cited ? "border-emerald-200/60 bg-emerald-50/40" : "bg-muted/20"
            )}
          >
            <div className="mb-2 flex flex-wrap items-center gap-2">
              {citation.cited ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              ) : (
                <XCircle className="h-4 w-4 text-muted-foreground" />
              )}
              <Badge variant={citation.cited ? "default" : "secondary"}>
                {citation.cited ? "Cited" : "Not cited"}
              </Badge>
              <Badge variant="outline">{citation.platform}</Badge>
              <span className="text-xs text-muted-foreground">{citation.source}</span>
            </div>
            <p className="font-medium">{citation.question}</p>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {citation.answer}
            </p>
          </div>
        ))
        )}
      </CardContent>
    </Card>
  );
}
