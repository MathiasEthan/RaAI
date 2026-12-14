"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { Button } from "@/components/ui/button";
import { IconArrowRight, IconArrowLeft, IconAlertTriangle, IconCircleCheck } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { apiClient, handleApiError } from "@/lib/api";

interface Question {
  id: string;
  text: string;
  scale: string;
  facet?: string;
  reverse_score?: boolean;
}

function getFallbackQuestions(): Question[] {
  return [
    { id: "mood",        text: "How are you feeling today?",                         scale: "1 = Very Low, 5 = Very High" },
    { id: "stress",      text: "How stressed did you feel today?",                   scale: "1 = Not at all, 5 = Extremely" },
    { id: "energy",      text: "What's your energy level right now?",                scale: "1 = Very Low, 5 = Very High" },
    { id: "connection",  text: "How connected did you feel to others today?",        scale: "1 = Not at all, 5 = Very Connected" },
    { id: "motivation",  text: "How motivated did you feel today?",                  scale: "1 = Not at all, 5 = Extremely" },
  ];
}

export default function Today() {
  const router = useRouter();
  const redirectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentId, setCurrentId] = useState<number>(0);
  const [responses, setResponses] = useState<Record<string, number>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [alreadyCheckedIn, setAlreadyCheckedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOffline, setIsOffline] = useState(false);

  const loadQuestions = async (skipCheckedInGuard = false) => {
    setIsLoading(true);
    try {
      const lastCheckIn = typeof window !== "undefined" ? localStorage.getItem("lastCheckIn") : null;
      const today = new Date().toDateString();
      if (!skipCheckedInGuard && lastCheckIn === today) {
        setAlreadyCheckedIn(true);
        return;
      }

      setAlreadyCheckedIn(false);
      const data = await apiClient.getCheckInQuestions();
      if (data?.questions?.length) {
        setQuestions(data.questions);
        setIsOffline(Boolean(data?.offline));
      } else {
        setQuestions(getFallbackQuestions());
        setIsOffline(true);
      }
    } catch (err) {
      handleApiError(err, "getCheckInQuestions");
      setQuestions(getFallbackQuestions());
      setIsOffline(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadQuestions();
    return () => {
      if (redirectTimerRef.current) clearTimeout(redirectTimerRef.current);
    };
  }, []);

  const handleCompletion = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setIsComplete(true);

    try {
      const userId = localStorage.getItem("user_id") || `temp-user-${Date.now()}`;
      const checkInData = {
        user_id: userId,
        date: new Date().toISOString().split("T")[0],
        ...responses,
      };

      const result = await apiClient.submitCheckIn(checkInData);
      if (result?.offline) {
        setIsOffline(true);
      }

      // Persist locally for dashboard
      localStorage.setItem("lastCheckIn", new Date().toDateString());
      localStorage.setItem("lastResponses", JSON.stringify(responses));
      localStorage.setItem("dailyScore", result?.mood_index?.toString() || "0");
      localStorage.setItem("user_id", userId);
    } catch (err) {
      handleApiError(err, "submitCheckIn");
      setIsOffline(true);
    } finally {
      setIsSubmitting(false);
      redirectTimerRef.current = setTimeout(() => router.push("/dashboard"), 900);
    }
  };

  const handleNext = () => {
    if (currentId < questions.length - 1) {
      setCurrentId((p) => p + 1);
    } else {
      void handleCompletion();
    }
  };

  const handleBack = () => {
    if (currentId > 0) setCurrentId((p) => p - 1);
  };

  const handleResponse = (value: number) => {
    const q = questions[currentId];
    if (!q) return;
    setResponses((prev) => ({ ...prev, [q.id]: value }));
  };

  if (isLoading) {
    return (
      <div role="status" aria-live="polite" className="flex items-center justify-center min-h-[calc(100dvh-6rem)] px-4">
        <div className="text-xl text-muted-foreground">Loading questions…</div>
      </div>
    );
  }

  if (alreadyCheckedIn) {
    return (
      <main className="flex items-center justify-center min-h-[calc(100dvh-6rem)] px-4 py-8">
        <div className="w-full max-w-lg rounded-xl border border-border bg-card p-8 text-center space-y-4">
          <IconCircleCheck aria-hidden="true" className="h-10 w-10 text-success mx-auto" />
          <h1 className="text-2xl font-bold text-foreground">You&apos;ve already checked in today</h1>
          <p className="text-sm text-muted-foreground">
            Your responses for today are saved. View your trends on the dashboard or update today&apos;s check-in.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button asChild>
              <Link href="/dashboard">Go to Dashboard</Link>
            </Button>
            <Button variant="outline" onClick={() => void loadQuestions(true)}>
              Update Check-in
            </Button>
          </div>
        </div>
      </main>
    );
  }

  const currentQuestion = questions[currentId];
  const isLastQuestion = currentId === questions.length - 1;
  const hasResponse =
    currentQuestion && responses[currentQuestion.id] !== undefined;

  return (
    <main className="flex items-center justify-center min-h-[calc(100dvh-6rem)] px-4 py-8">
      <div className="w-full max-w-2xl rounded-lg text-center">
        <h1 className="sr-only">Daily Check-in</h1>
        {isOffline && (
          <div role="status" aria-live="polite" className="mb-6 p-3 flex items-center justify-center gap-2 bg-warning border border-warning-border text-warning-foreground rounded-lg text-sm">
            <IconAlertTriangle aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>Offline mode: your data will be saved locally.</span>
          </div>
        )}

        {isComplete ? (
          <div role="status" aria-live="polite" className="text-xl font-medium text-success mb-4">
            {isSubmitting ? (
              <>
                <div className="animate-spin motion-reduce:animate-none h-6 w-6 border-2 border-success border-t-transparent rounded-full mx-auto mb-2" />
                Saving your responses…
              </>
            ) : (
              "Thank you for completing your daily check-in! Redirecting…"
            )}
          </div>
        ) : (
          <>
            <div className="mb-4 text-sm text-muted-foreground">
              Question {currentId + 1} of {questions.length}
            </div>

            <TextGenerateEffect key={currentId} words={currentQuestion?.text || ""} />

            <div className="mt-6 mb-4 text-sm text-muted-foreground">
              {currentQuestion?.scale}
            </div>

            <div
              role="radiogroup"
              aria-label={currentQuestion?.text || "Rating"}
              className="flex flex-wrap justify-center mt-12 gap-2 sm:gap-3"
            >
              {[1, 2, 3, 4, 5].map((value) => {
                const selected = Boolean(currentQuestion && responses[currentQuestion.id] === value);
                return (
                  <Button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-label={`Rate ${value} out of 5`}
                    variant={selected ? "default" : "outline"}
                    onClick={() => handleResponse(value)}
                    className="min-w-12 h-12 text-lg"
                  >
                    {value}
                  </Button>
                );
              })}
            </div>

            <div className="flex justify-center pt-12 gap-4">
              <Button variant="ghost" disabled={currentId === 0} onClick={handleBack}>
                <IconArrowLeft aria-hidden="true" className="h-4 w-4 mr-2" />
                Back
              </Button>

              <Button onClick={handleNext} disabled={!hasResponse}>
                {isLastQuestion ? "Finish" : "Next"}
                <IconArrowRight aria-hidden="true" className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
