"use client";

import * as React from "react";
import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface FacetCard {
  label: string;
  score: number;
  delta: string;
  positive: boolean;
  summary: string;
  hint: string;
}

const DEFAULT_CARDS: FacetCard[] = [
  {
    label: "Self-Awareness",
    score: 73,
    delta: "+12.5%",
    positive: true,
    summary: "Trending up this month",
    hint: "Keep it up",
  },
  {
    label: "Self-Regulation",
    score: 64,
    delta: "+8.0%",
    positive: true,
    summary: "Trending up this month",
    hint: "Steady composure",
  },
  {
    label: "Motivation",
    score: 58,
    delta: "-4.0%",
    positive: false,
    summary: "Drive and initiative",
    hint: "Try a short reflection",
  },
  {
    label: "Empathy",
    score: 79,
    delta: "+10.0%",
    positive: true,
    summary: "Understanding others",
    hint: "Strong emotional connection",
  },
  {
    label: "Social Skills",
    score: 68,
    delta: "+4.5%",
    positive: true,
    summary: "Relationship building",
    hint: "Good interpersonal growth",
  },
];

export function SectionCards() {
  const [cards, setCards] = React.useState<FacetCard[]>(DEFAULT_CARDS);

  React.useEffect(() => {
    try {
      const lastResponsesRaw = localStorage.getItem("lastResponses");
      const onboardingScoreRaw = localStorage.getItem("onboardingScore");
      const onboardingFocus = localStorage.getItem("onboardingFocus");
      const exerciseLogsRaw = localStorage.getItem("exerciseLogs");

      const responses = lastResponsesRaw ? JSON.parse(lastResponsesRaw) : null;
      const onboardingScore = onboardingScoreRaw ? Number(onboardingScoreRaw) : null;
      const exerciseLogs = exerciseLogsRaw ? JSON.parse(exerciseLogsRaw) : [];

      if (!responses && onboardingScore === null && !exerciseLogs.length) return;

      const scale5To100 = (val?: number) =>
        typeof val === "number" ? Math.round(((val - 1) / 4) * 100) : null;

      const moodPct = scale5To100(responses?.mood);
      const stressCalmPct =
        typeof responses?.stress === "number"
          ? Math.round(((5 - responses.stress) / 4) * 100)
          : null;
      const motivationPct = scale5To100(responses?.motivation);
      const connectionPct = scale5To100(responses?.connection);
      const energyPct = scale5To100(responses?.energy);
      const onboardingPct =
        onboardingScore !== null && !Number.isNaN(onboardingScore)
          ? Math.min(100, Math.round((onboardingScore / 5.6) * 100))
          : null;

      setCards([
        {
          label: "Self-Awareness",
          score: moodPct ?? onboardingPct ?? 73,
          delta: moodPct !== null ? "Today" : "Baseline",
          positive: (moodPct ?? onboardingPct ?? 73) >= 50,
          summary: onboardingFocus === "Self Awareness" ? "Your chosen focus area" : "Emotional clarity",
          hint: moodPct !== null ? "From today's check-in" : "From your onboarding",
        },
        {
          label: "Self-Regulation",
          score: stressCalmPct ?? 64,
          delta: stressCalmPct !== null ? "Today" : "Baseline",
          positive: (stressCalmPct ?? 64) >= 50,
          summary: `${exerciseLogs.length} exercise${exerciseLogs.length === 1 ? "" : "s"} logged`,
          hint: stressCalmPct !== null ? "Calmness index today" : "Log a breathing session",
        },
        {
          label: "Motivation",
          score: motivationPct ?? energyPct ?? 58,
          delta: motivationPct !== null ? "Today" : "Baseline",
          positive: (motivationPct ?? energyPct ?? 58) >= 50,
          summary: "Drive and initiative",
          hint: motivationPct !== null ? "From today's check-in" : "Build daily momentum",
        },
        {
          label: "Empathy",
          score: connectionPct ?? 79,
          delta: connectionPct !== null ? "Today" : "Baseline",
          positive: (connectionPct ?? 79) >= 50,
          summary: "Understanding others",
          hint: connectionPct !== null ? "Social connection today" : "Strong emotional connection",
        },
        {
          label: "Social Skills",
          score: connectionPct !== null && moodPct !== null ? Math.round((connectionPct + moodPct) / 2) : 68,
          delta: onboardingFocus === "Social Skills" ? "Focus" : "Active",
          positive: true,
          summary: "Relationship building",
          hint: "Try Collab Rewriter",
        },
      ]);
    } catch {
      // Keep default cards if localStorage is malformed
    }
  }, []);

  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-5">
      {cards.map((card) => (
        <Card key={card.label} className="@container/card">
          <CardHeader>
            <CardDescription>{card.label}</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              {card.score}
            </CardTitle>
            <CardAction>
              <Badge variant="outline">
                {card.positive ? <IconTrendingUp /> : <IconTrendingDown />}
                {card.delta}
              </Badge>
            </CardAction>
          </CardHeader>
          <CardFooter className="flex-col items-start gap-1.5 text-sm">
            <div className="line-clamp-1 flex gap-2 font-medium">
              {card.summary} {card.positive ? <IconTrendingUp className="size-4" /> : <IconTrendingDown className="size-4" />}
            </div>
            <div className="text-muted-foreground">
              {card.hint}
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
