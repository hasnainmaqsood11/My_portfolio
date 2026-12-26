"use client";
import { Bar } from "@/components/charts/bar";
import { BarChart } from "@/components/charts/bar-chart";
import { BarYAxis } from "@/components/charts/bar-y-axis";
import { ChartTooltip } from "@/components/charts/tooltip";

export default function SkillsChart({ data }) {
  return (
    <BarChart
      data={data}
      xDataKey="skill"
      orientation="horizontal"
      aspectRatio="auto"
      className="bars-chart"
      margin={{ top: 4, right: 34, bottom: 4, left: 104 }}
      barGap={0.42}
      accessibility={{ label: "Projects by technology", names: { count: "Projects" } }}
    >
      <defs>
        <linearGradient id="bar-fill" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#2f6bff" />
          <stop offset="1" stopColor="#8b62ff" />
        </linearGradient>
      </defs>
      <Bar dataKey="count" fill="url(#bar-fill)" lineCap="round" showValue />
      <BarYAxis />
      <ChartTooltip rows={(point) => [{ color: "var(--chart-1)", label: "Projects", value: point.count }]} />
    </BarChart>
  );
}
