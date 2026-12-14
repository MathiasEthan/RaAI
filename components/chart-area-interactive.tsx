"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import { useIsMobile } from "@/hooks/use-mobile"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group"

export const description = "An interactive area chart"

const chartData = [
  { date: "2024-03-15", predict: 105, annotate: 160, review: 120, train: 75, analyze: 55 },
  { date: "2024-03-22", predict: 112, annotate: 168, review: 128, train: 78, analyze: 58 },
  { date: "2024-03-29", predict: 118, annotate: 174, review: 132, train: 82, analyze: 62 },
  { date: "2024-04-05", predict: 122, annotate: 180, review: 138, train: 85, analyze: 64 },
  { date: "2024-04-12", predict: 128, annotate: 185, review: 142, train: 90, analyze: 68 },
  { date: "2024-04-19", predict: 135, annotate: 178, review: 148, train: 94, analyze: 72 },
  { date: "2024-04-26", predict: 142, annotate: 192, review: 150, train: 98, analyze: 75 },
  { date: "2024-05-03", predict: 148, annotate: 195, review: 145, train: 102, analyze: 78 },
  { date: "2024-05-10", predict: 155, annotate: 200, review: 152, train: 106, analyze: 80 },
  { date: "2024-05-17", predict: 160, annotate: 205, review: 158, train: 110, analyze: 84 },
  { date: "2024-05-24", predict: 152, annotate: 198, review: 162, train: 115, analyze: 88 },
  { date: "2024-06-01", predict: 120, annotate: 200, review: 150, train: 80, analyze: 60 },
  { date: "2024-06-02", predict: 140, annotate: 180, review: 170, train: 90, analyze: 70 },
  { date: "2024-06-03", predict: 160, annotate: 210, review: 130, train: 100, analyze: 80 },
  { date: "2024-06-04", predict: 180, annotate: 190, review: 120, train: 110, analyze: 90 },
  { date: "2024-06-05", predict: 200, annotate: 220, review: 140, train: 120, analyze: 100 },
  { date: "2024-06-06", predict: 170, annotate: 210, review: 160, train: 130, analyze: 110 },
  { date: "2024-06-07", predict: 150, annotate: 230, review: 180, train: 140, analyze: 120 },
  { date: "2024-06-08", predict: 130, annotate: 200, review: 170, train: 150, analyze: 130 },
  { date: "2024-06-09", predict: 110, annotate: 180, review: 160, train: 160, analyze: 140 },
  { date: "2024-06-10", predict: 100, annotate: 170, review: 150, train: 170, analyze: 150 },
]

// Chart config with card titles
const chartConfig = {
  predict: { label: "Self Awareness", color: "var(--chart-1)" },
  annotate: { label: "Self Regulation", color: "var(--chart-2)" },
  review: { label: "Motivation", color: "var(--chart-3)" },
  train: { label: "Empathy", color: "var(--chart-4)" },
  analyze: { label: "Social Skills", color: "var(--chart-5)" },
} satisfies ChartConfig

export function ChartAreaInteractive() {
  const isMobile = useIsMobile()
  const [timeRange, setTimeRange] = React.useState("90d")

  React.useEffect(() => {
    if (isMobile) {
      setTimeRange("7d")
    }
  }, [isMobile])

  const filteredData = React.useMemo(() => {
    const referenceDate = new Date("2024-06-10")
    let daysToSubtract = 90
    if (timeRange === "30d") {
      daysToSubtract = 30
    } else if (timeRange === "7d") {
      daysToSubtract = 7
    }
    const startDate = new Date(referenceDate)
    startDate.setDate(startDate.getDate() - daysToSubtract)
    return chartData.filter((item) => new Date(item.date) >= startDate)
  }, [timeRange])

  const rangeLabel =
    timeRange === "7d"
      ? "last 7 days"
      : timeRange === "30d"
        ? "last 30 days"
        : "last 3 months"

  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle>Your Growth</CardTitle>
        <CardDescription>
          <span className="hidden @[540px]/card:block">
            Trends for the {rangeLabel}
          </span>
          <span className="@[540px]/card:hidden capitalize">{rangeLabel}</span>
        </CardDescription>
        <CardAction>
          <ToggleGroup
            type="single"
            value={timeRange}
            onValueChange={(value) => {
              if (value) setTimeRange(value)
            }}
            variant="outline"
            className="hidden *:data-[slot=toggle-group-item]:!px-4 @[767px]/card:flex"
          >
            <ToggleGroupItem value="90d">Last 3 months</ToggleGroupItem>
            <ToggleGroupItem value="30d">Last 30 days</ToggleGroupItem>
            <ToggleGroupItem value="7d">Last 7 days</ToggleGroupItem>
          </ToggleGroup>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger
              className="flex w-40 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate @[767px]/card:hidden"
              size="sm"
              aria-label="Select a value"
            >
              <SelectValue placeholder="Last 3 months" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="90d" className="rounded-lg">
                Last 3 months
              </SelectItem>
              <SelectItem value="30d" className="rounded-lg">
                Last 30 days
              </SelectItem>
              <SelectItem value="7d" className="rounded-lg">
                Last 7 days
              </SelectItem>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="fillPredict" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillAnnotate" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillReview" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--chart-3)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="var(--chart-3)" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillTrain" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--chart-4)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="var(--chart-4)" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillAnalyze" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--chart-5)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="var(--chart-5)" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })
                  }}
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="predict"
              type="natural"
              fill="url(#fillPredict)"
              stroke="var(--chart-1)"
              stackId="a"
            />
            <Area
              dataKey="annotate"
              type="natural"
              fill="url(#fillAnnotate)"
              stroke="var(--chart-2)"
              stackId="a"
            />
            <Area
              dataKey="review"
              type="natural"
              fill="url(#fillReview)"
              stroke="var(--chart-3)"
              stackId="a"
            />
            <Area
              dataKey="train"
              type="natural"
              fill="url(#fillTrain)"
              stroke="var(--chart-4)"
              stackId="a"
            />
            <Area
              dataKey="analyze"
              type="natural"
              fill="url(#fillAnalyze)"
              stroke="var(--chart-5)"
              stackId="a"
            />
            <ChartLegend
              content={<ChartLegendContent className="flex-wrap gap-y-2" />}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
