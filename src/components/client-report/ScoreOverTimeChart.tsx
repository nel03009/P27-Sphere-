import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ReportSectionEmpty } from "@/components/ReportSectionEmpty";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { COLORS } from "./constants";
import type { ScoreHistoryPoint } from "./types";

interface ScoreOverTimeChartProps {
  data: ScoreHistoryPoint[];
}

export function ScoreOverTimeChart({ data }: ScoreOverTimeChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">AEO score over time</CardTitle>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <ReportSectionEmpty message="Score history will appear after multiple scans are recorded." />
        ) : (
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 8,
                  border: "1px solid hsl(var(--border))",
                  background: "hsl(var(--card))",
                }}
                formatter={(value: number) => [`${value}`, "AEO Score"]}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke={COLORS.primary}
                strokeWidth={2.5}
                dot={{ r: 3, fill: COLORS.primary }}
                activeDot={{ r: 5, fill: COLORS.accent }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        )}
      </CardContent>
    </Card>
  );
}
