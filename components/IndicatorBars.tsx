"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from "recharts";
import type { ScoredIndicator } from "@/lib/snapshot/types";

export function IndicatorBars({ indicators }: { indicators: ScoredIndicator[] }) {
  const data = indicators
    .map((i) => ({
      name: i.label.length > 36 ? i.label.slice(0, 33) + "…" : i.label,
      score: i.normalized,
    }))
    .filter((d) => d.score !== null) as { name: string; score: number }[];

  const colorFor = (s: number) => (s >= 70 ? "#16a34a" : s >= 50 ? "#3d4865" : s >= 30 ? "#d97706" : "#dc2626");

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <BarChart data={data} layout="vertical" margin={{ left: 40, right: 16, top: 8, bottom: 8 }}>
          <CartesianGrid stroke="#eef0f4" horizontal={false} />
          <XAxis type="number" domain={[0, 100]} tick={{ fill: "#8893ab", fontSize: 11 }} />
          <YAxis
            dataKey="name"
            type="category"
            width={220}
            tick={{ fill: "#3d4865", fontSize: 11 }}
          />
          <Tooltip
            formatter={(v: number) => [`${v.toFixed(0)}`, "Score"]}
            contentStyle={{ borderRadius: 8, border: "1px solid #d8dde6", fontSize: 12 }}
          />
          <Bar dataKey="score" radius={[0, 4, 4, 0]}>
            {data.map((d, i) => (
              <Cell key={i} fill={colorFor(d.score)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
