import { useMemo, useState } from "react";
import { format, parseISO } from "date-fns";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ArrowDown, ArrowUp, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  COLORS,
  DRUMMING_TYPES,
  TIME_PRESETS,
  type TimePreset,
} from "./constants";
import { filterDrummingActivities } from "./useClientReport";
import type { DrummingActivityRow, WeeklyDrummingSeries } from "./types";
import { cn } from "@/lib/utils";

interface DrummingActivitySectionProps {
  weeklySeries: WeeklyDrummingSeries[];
  activities: DrummingActivityRow[];
  platforms: string[];
}

type SortKey = "drummerName" | "platform" | "type" | "posts" | "comments" | "engagements" | "lastActive";
type SortDir = "asc" | "desc";

export function DrummingActivitySection({
  weeklySeries,
  activities,
  platforms,
}: DrummingActivitySectionProps) {
  const [timePreset, setTimePreset] = useState<TimePreset>("30d");
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [platformFilter, setPlatformFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("engagements");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const filtered = useMemo(() => {
    const base = filterDrummingActivities(activities, {
      timePreset,
      customFrom,
      customTo,
      type: typeFilter,
      platform: platformFilter,
    });

    const q = search.trim().toLowerCase();
    const searched = q
      ? base.filter(
          (row) =>
            row.drummerName.toLowerCase().includes(q) ||
            row.platform.toLowerCase().includes(q) ||
            row.type.toLowerCase().includes(q)
        )
      : base;

    return [...searched].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      let cmp = 0;
      if (typeof aVal === "number" && typeof bVal === "number") {
        cmp = aVal - bVal;
      } else {
        cmp = String(aVal).localeCompare(String(bVal));
      }
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [
    activities,
    timePreset,
    customFrom,
    customTo,
    typeFilter,
    platformFilter,
    search,
    sortKey,
    sortDir,
  ]);

  const chartData = useMemo(() => {
    if (timePreset === "all" || filtered.length === 0) return weeklySeries;
    const weekTotals = new Map<string, WeeklyDrummingSeries>();
    for (const row of filtered) {
      const week = format(parseISO(row.lastActive), "MMM d");
      const existing = weekTotals.get(week) ?? {
        week,
        proactive: 0,
        responsive: 0,
        amplification: 0,
        total: 0,
      };
      existing[row.type] += row.posts + row.comments;
      existing.total = existing.proactive + existing.responsive + existing.amplification;
      weekTotals.set(week, existing);
    }
    const derived = Array.from(weekTotals.values());
    return derived.length ? derived : weeklySeries;
  }, [filtered, timePreset, weeklySeries]);

  const platformOptions = useMemo(() => {
    const fromData = platforms.map((p) => ({
      value: p,
      label: p.charAt(0).toUpperCase() + p.slice(1),
    }));
    return [{ value: "all", label: "All platforms" }, ...fromData];
  }, [platforms]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  }

  function SortableHead({
    label,
    column,
    className,
  }: {
    label: string;
    column: SortKey;
    className?: string;
  }) {
    const active = sortKey === column;
    return (
      <TableHead className={className}>
        <button
          type="button"
          onClick={() => toggleSort(column)}
          className="inline-flex items-center gap-1 font-medium hover:text-foreground"
        >
          {label}
          {active &&
            (sortDir === "asc" ? (
              <ArrowUp className="h-3.5 w-3.5" />
            ) : (
              <ArrowDown className="h-3.5 w-3.5" />
            ))}
        </button>
      </TableHead>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Drumming activity</CardTitle>
        <p className="text-sm text-muted-foreground">
          Community engagement by your drummers across platforms
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col gap-4">
          <Tabs value={timePreset} onValueChange={(v) => setTimePreset(v as TimePreset)}>
            <TabsList className="flex h-auto flex-wrap">
              {TIME_PRESETS.map((preset) => (
                <TabsTrigger key={preset.value} value={preset.value} className="text-xs sm:text-sm">
                  {preset.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {timePreset === "custom" && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="drumming-from">From</Label>
                <Input
                  id="drumming-from"
                  type="date"
                  value={customFrom}
                  onChange={(e) => setCustomFrom(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="drumming-to">To</Label>
                <Input
                  id="drumming-to"
                  type="date"
                  value={customTo}
                  onChange={(e) => setCustomTo(e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Tabs value={typeFilter} onValueChange={setTypeFilter}>
              <TabsList>
                {DRUMMING_TYPES.map((t) => (
                  <TabsTrigger key={t.value} value={t.value} className="text-xs">
                    {t.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            <Select value={platformFilter} onValueChange={setPlatformFilter}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Platform" />
              </SelectTrigger>
              <SelectContent>
                {platformOptions.map((p) => (
                  <SelectItem key={p.value} value={p.value}>
                    {p.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search drummers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 4, right: 16, left: 8, bottom: 4 }}
            >
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis
                type="category"
                dataKey="week"
                width={72}
                tick={{ fontSize: 11 }}
              />
              <Tooltip />
              <Legend />
              <Bar dataKey="proactive" stackId="a" fill={COLORS.primary} name="Proactive" />
              <Bar dataKey="responsive" stackId="a" fill={COLORS.accent} name="Responsive" />
              <Bar
                dataKey="amplification"
                stackId="a"
                fill={COLORS.muted}
                name="Amplification"
                radius={[0, 4, 4, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <SortableHead label="Drummer" column="drummerName" />
                <SortableHead label="Platform" column="platform" />
                <SortableHead label="Type" column="type" />
                <SortableHead label="Posts" column="posts" className="text-right" />
                <SortableHead label="Comments" column="comments" className="text-right" />
                <SortableHead label="Engagements" column="engagements" className="text-right" />
                <SortableHead label="Last active" column="lastActive" className="text-right" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="py-8 text-center text-muted-foreground">
                    No drumming activity matches your filters.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="font-medium">{row.drummerName}</TableCell>
                    <TableCell className="capitalize">{row.platform}</TableCell>
                    <TableCell>
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2 py-0.5 text-xs capitalize",
                          row.type === "proactive" && "bg-primary/10 text-primary",
                          row.type === "responsive" && "bg-accent/20 text-accent-foreground",
                          row.type === "amplification" && "bg-muted text-muted-foreground"
                        )}
                      >
                        {row.type}
                      </span>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">{row.posts}</TableCell>
                    <TableCell className="text-right tabular-nums">{row.comments}</TableCell>
                    <TableCell className="text-right font-medium tabular-nums">
                      {row.engagements}
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {format(parseISO(row.lastActive), "MMM d, yyyy")}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
