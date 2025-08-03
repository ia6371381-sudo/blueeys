"use client"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts"
import { ChartContainer, ChartTooltipContent, ChartConfig } from "@/components/ui/chart"

const chartData = [
  { day: "Monday", minutes: 55 },
  { day: "Tuesday", minutes: 70 },
  { day: "Wednesday", minutes: 45 },
  { day: "Thursday", minutes: 90 },
  { day: "Friday", minutes: 60 },
  { day: "Saturday", minutes: 120 },
  { day: "Sunday", minutes: 30 },
];

const chartConfig = {
    minutes: {
        label: "Minutes",
        color: "hsl(var(--primary))",
    },
} satisfies ChartConfig;

export function ProgressChart() {
    return (
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <BarChart accessibilityLayer data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid vertical={false} />
                <XAxis
                    dataKey="day"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    stroke="hsl(var(--muted-foreground))"
                />
                 <YAxis
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    stroke="hsl(var(--muted-foreground))"
                 />
                <Tooltip 
                    cursor={{fill: 'hsl(var(--background))', radius: 8}}
                    content={<ChartTooltipContent />} 
                />
                <Bar dataKey="minutes" fill="var(--color-minutes)" radius={8} />
            </BarChart>
        </ChartContainer>
    )
}
