import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DIMENSION_LABELS } from "./constants";
import type { DimensionDriver } from "./types";
import { cn } from "@/lib/utils";

interface DriversSectionProps {
  drivers: DimensionDriver[];
}

function DeltaIcon({ delta }: { delta: number }) {
  if (delta > 0) return <ArrowUpRight className="h-4 w-4 text-emerald-600" />;
  if (delta < 0) return <ArrowDownRight className="h-4 w-4 text-red-600" />;
  return <Minus className="h-4 w-4 text-muted-foreground" />;
}

export function DriversSection({ drivers }: DriversSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Score drivers</CardTitle>
        <p className="text-sm text-muted-foreground">
          Change vs previous scan for each dimension
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 sm:grid-cols-2">
          {drivers.map((driver) => (
            <div
              key={driver.key}
              className="flex items-center justify-between rounded-lg border bg-muted/30 px-4 py-3"
            >
              <div>
                <p className="font-medium">{DIMENSION_LABELS[driver.key]}</p>
                <p className="text-sm text-muted-foreground">
                  {driver.previous} → {driver.current}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <DeltaIcon delta={driver.delta} />
                <Badge
                  variant="outline"
                  className={cn(
                    "tabular-nums",
                    driver.delta > 0 && "border-emerald-200 text-emerald-700",
                    driver.delta < 0 && "border-red-200 text-red-700"
                  )}
                >
                  {driver.delta > 0 ? "+" : ""}
                  {driver.delta}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
