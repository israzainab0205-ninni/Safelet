import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { useAuth } from "@/hooks/useAuth";
import { mockDataService } from "@/services/mockData";
import { toast } from "@/hooks/use-toast";
import { BarChart, Bar, CartesianGrid, XAxis, YAxis, PieChart, Pie, Cell } from "recharts";

interface MonthlySummary {
  monthKey: string; // e.g. "2025-01"
  label: string; // e.g. "Jan 2025"
  incoming: number;
  outgoing: number;
  net: number;
}

const monthFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
});

export function MonthlyInsightsPage() {
  const { user } = useAuth();
  const [range, setRange] = useState("6"); // last 6 months by default
  const [summaries, setSummaries] = useState<MonthlySummary[]>([]);
  const [expenditureData, setExpenditureData] = useState<{name: string, value: number}[]>([]);

  useEffect(() => {
    if (!user) return;

    try {
      const allTx = mockDataService.getTransactionsByUserId(user.id);
      if (!allTx || allTx.length === 0) {
        setSummaries([]);
        return;
      }

      const now = new Date();
      const monthsBack = range === "all" ? 60 : parseInt(range, 10); // cap at 5 years

      const map = new Map<string, MonthlySummary>();
      const expMap = new Map<string, number>();

      for (const tx of allTx) {
        const d = new Date(tx.created_at);
        const diffMonths =
          (now.getFullYear() - d.getFullYear()) * 12 +
          (now.getMonth() - d.getMonth());
        if (diffMonths < 0 || diffMonths >= monthsBack) continue;

        const monthKey = `${d.getFullYear()}-${String(
          d.getMonth() + 1
        ).padStart(2, "0")}`;

        if (!map.has(monthKey)) {
          map.set(monthKey, {
            monthKey,
            label: monthFormatter.format(d),
            incoming: 0,
            outgoing: 0,
            net: 0,
          });
        }

        const summary = map.get(monthKey)!;

        if (tx.to_user === user.id) {
          summary.incoming += tx.amount;
        }
        if (tx.from_user === user.id) {
          summary.outgoing += tx.amount;
          const currentExp = expMap.get(tx.type) || 0;
          expMap.set(tx.type, currentExp + tx.amount);
        }
      }

      const list = Array.from(map.values()).sort((a, b) =>
        a.monthKey.localeCompare(b.monthKey)
      );

      for (const s of list) {
        s.net = s.incoming - s.outgoing;
      }

      const expList = Array.from(expMap.entries()).map(([name, value]) => ({
        name: name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        value
      }));

      setSummaries(list);
      setExpenditureData(expList);
    } catch (error) {
      console.error("Error building monthly insights", error);
      toast({
        title: "Error",
        description: "Failed to load monthly insights",
        variant: "destructive",
      });
    }
  }, [user, range]);

  const chartConfig = useMemo(
    () => ({
      incoming: {
        label: "Money In",
        // Bright green
        color: "#22c55e",
      },
      outgoing: {
        label: "Money Out",
        // Bright red
        color: "#ef4444",
      },
    }),
    []
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Monthly Insights
          </h1>
          <p className="text-muted-foreground mt-2">
            See where money is coming in and going out each month.
          </p>
        </div>
        <Select value={range} onValueChange={setRange}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Last 6 months" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="3">Last 3 months</SelectItem>
            <SelectItem value="6">Last 6 months</SelectItem>
            <SelectItem value="12">Last 12 months</SelectItem>
            <SelectItem value="all">All time</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Money In vs Out (per month)</CardTitle>
        </CardHeader>
        <CardContent>
          {summaries.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              No transactions yet. Once you start using allowances, goals, and
              requests, your monthly insights will appear here.
            </p>
          ) : (
            <ChartContainer config={chartConfig} className="w-full aspect-[16/9]">
              <BarChart
                data={summaries}
                margin={{ left: 12, right: 12, top: 10, bottom: 0 }}
              >
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="label" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar
                  dataKey="incoming"
                  fill="var(--color-incoming)"
                  radius={[4, 4, 0, 0]}
                  name="Money In"
                />
                <Bar
                  dataKey="outgoing"
                  fill="var(--color-outgoing)"
                  radius={[4, 4, 0, 0]}
                  name="Money Out"
                />
              </BarChart>
            </ChartContainer>
          )}
        </CardContent>
      </Card>

      {/* Expenditure Breakdown Pie Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Expenditure Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          {expenditureData.length === 0 ? (
            <p className="text-muted-foreground text-sm">No expenditure data available.</p>
          ) : (
            <div className="w-full flex justify-center h-[300px]">
              <ChartContainer config={{}} className="w-full h-full">
                <PieChart>
                  <Pie
                    data={expenditureData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {expenditureData.map((entry, index) => {
                      const COLORS = ['#22c55e', '#3b82f6', '#ef4444', '#f59e0b', '#8b5cf6'];
                      return <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />;
                    })}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ChartContainer>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          {summaries.length === 0 ? (
            <p className="text-muted-foreground text-sm">No data available.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Month</TableHead>
                  <TableHead className="text-right">Money In</TableHead>
                  <TableHead className="text-right">Money Out</TableHead>
                  <TableHead className="text-right">Net</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {summaries.map((s) => (
                  <TableRow key={s.monthKey}>
                    <TableCell>{s.label}</TableCell>
                    <TableCell className="text-right">
                      ₹{s.incoming.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-right">
                      ₹{s.outgoing.toFixed(2)}
                    </TableCell>
                    <TableCell
                      className={`text-right ${
                        s.net >= 0 ? "text-success" : "text-destructive"
                      }`}
                    >
                      {s.net >= 0 ? "+" : "-"}₹{Math.abs(s.net).toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
