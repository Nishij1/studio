"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart"
import type { ManagedFile } from "@/lib/types"
import { formatBytes } from "@/lib/files"
import type { ChartConfig } from "@/components/ui/chart"

const chartConfig = {
    original: {
        label: "Original Size",
        color: "hsl(var(--accent))",
    },
    compressed: {
        label: "Compressed Size",
        color: "hsl(var(--primary))",
    },
} satisfies ChartConfig

export function AnalyticsChart({ files }: { files: ManagedFile[] }) {
    const chartData = files.map(file => ({
        name: file.name.length > 20 ? `${file.name.substring(0, 17)}...` : file.name,
        original: file.originalSize,
        compressed: file.compressedSize
    })).reverse(); // show oldest first in chart

    return (
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
            <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                    dataKey="name"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    tickFormatter={(value) => value}
                />
                <YAxis
                    tickFormatter={(value) => formatBytes(Number(value))}
                />
                <ChartTooltip 
                    cursor={false} 
                    content={<ChartTooltipContent 
                        formatter={(value) => formatBytes(Number(value))}
                        indicator="dot"
                    />}
                />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="original" fill="var(--color-original)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="compressed" fill="var(--color-compressed)" radius={[4, 4, 0, 0]} />
            </BarChart>
        </ChartContainer>
    )
}
