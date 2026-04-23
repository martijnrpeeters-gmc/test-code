"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { SectorScore } from "@/lib/snapshot/types";

export function SectorRadar({ sectors }: { sectors: SectorScore[] }) {
  const data = sectors.map((s) => ({
    sector: s.name.replace(/\s*\(.+\)/, ""),
    score: s.score ?? 0,
  }));
  return (
    <div className="h-80 w-full">
      <ResponsiveContainer>
        <RadarChart data={data} outerRadius="75%">
          <PolarGrid stroke="#d8dde6" />
          <PolarAngleAxis dataKey="sector" tick={{ fill: "#3d4865", fontSize: 12 }} />
          <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: "#8893ab", fontSize: 10 }} />
          <Tooltip
            formatter={(v: number) => [`${v.toFixed(1)}`, "Score"]}
            contentStyle={{ borderRadius: 8, border: "1px solid #d8dde6", fontSize: 12 }}
          />
          <Radar
            name="Indonesia"
            dataKey="score"
            stroke="#c8102e"
            fill="#c8102e"
            fillOpacity={0.25}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
