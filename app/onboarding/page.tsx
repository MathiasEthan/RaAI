'use client'
import React, { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { Button } from '@/components/ui/button';
import { IconArrowRight, IconArrowLeft } from '@tabler/icons-react';

function Onboarding() {
    const router = useRouter();
    const redirectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const sentences = [
        { id: 0, text: "How often do you take time to reflect on your emotions and understand why you feel a certain way?" },
        { id: 1, text: "How often do you recognize and understand the feelings of others in different situations?" },
        { id: 2, text: "How often are you able to stay calm and manage your emotions during stressful or challenging situations?" },
        { id: 3, text: "How often do you communicate your feelings clearly and respectfully to others?" },
        { id: 4, text: "How often do you stay motivated and positive, even when faced with setbacks?" },
        { id: 5, text: "How often do you bounce back quickly after experiencing disappointment or failure?" },
        { id: 6, text: "Finally, What area do you want to focus on first?" }
    ];
    const [currentId, setCurrentId] = useState<number>(0);
    const [selections, setSelections] = useState<number[]>(Array(sentences.length).fill(-1));
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        return () => {
            if (redirectTimerRef.current) clearTimeout(redirectTimerRef.current);
        };
    }, []);

    const frequencyOptions = [
        { id: 0, text: "Rarely", score: 0 },
        { id: 1, text: "Sometimes", score: 0.2 },
        { id: 2, text: "Often", score: 0.4 },
        { id: 3, text: "Very Often", score: 0.6 },
        { id: 4, text: "Always", score: 0.8 },
    ];

    const focusOptions = [
        { id: 0, text: "Self Awareness", score: 0 },
        { id: 1, text: "Self Regulation", score: 0.2 },
        { id: 2, text: "Motivation", score: 0.4 },
        { id: 3, text: "Empathy", score: 0.6 },
        { id: 4, text: "Social Skills", score: 0.8 },
    ];

    const optionsBySentence = [
        frequencyOptions,
        frequencyOptions,
        frequencyOptions,
        frequencyOptions,
        frequencyOptions,
        frequencyOptions,
        focusOptions,
    ];

    const isLastQuestion = currentId === sentences.length - 1;
    const options = optionsBySentence[currentId] || [];

    const handleNext = () => {
        if (isSubmitting) return;
        if (!isLastQuestion) {
            setCurrentId(prev => prev + 1);
        } else {
            setIsSubmitting(true);
            const score = selections.reduce((acc, sel, idx) => {
                if (sel === -1) return acc;
                return acc + (optionsBySentence[idx][sel]?.score || 0);
            }, 0);

            const focusSelection = selections[sentences.length - 1];
            const focusArea = focusOptions[focusSelection]?.text ?? "Self Awareness";

            localStorage.setItem('onboardingScore', score.toString());
            localStorage.setItem('onboardingFocus', focusArea);

            redirectTimerRef.current = setTimeout(() => {
                router.push('/dashboard');
            }, 900);
        }
    };

    const handleBack = () => {
        if (currentId > 0 && !isSubmitting) {
            setCurrentId(prev => prev - 1);
        }
    };

    return (
        <main className="flex items-center justify-center min-h-[calc(100dvh-6rem)] px-4 py-8">
            <div className="w-full max-w-2xl rounded-lg text-center">
                <h1 className="sr-only">Emotional Intelligence Onboarding</h1>
                <div className="mb-4 text-sm text-muted-foreground">
                    Question {currentId + 1} of {sentences.length}
                </div>
                <TextGenerateEffect
                    key={currentId}
                    words={sentences.find(s => s.id === currentId)?.text ?? ''}
                />
                <div
                    role="radiogroup"
                    aria-label={sentences[currentId]?.text || "Generated options"}
                    className="flex flex-wrap justify-center mt-12 gap-2 sm:gap-3"
                >
                    {options.map((opt, i) => {
                        const isSelected = selections[currentId] === i;
                        return (
                            <Button
                                key={`${currentId}-${opt.id}`}
                                type="button"
                                role="radio"
                                aria-checked={isSelected}
                                variant={isSelected ? "default" : "outline"}
                                disabled={isSubmitting}
                                onClick={() => {
                                    const newSelections = [...selections];
                                    newSelections[currentId] = i;
                                    setSelections(newSelections);
                                }}>
                                {opt.text}
                            </Button>
                        );
                    })}
                </div>
                {isSubmitting && (
                    <p role="status" aria-live="polite" className="mt-6 text-sm text-success">
                        Assessment saved. Redirecting to your dashboard…
                    </p>
                )}
                <div className="flex justify-center pt-12 gap-4">
                    <Button variant="ghost" disabled={currentId === 0 || isSubmitting} onClick={handleBack}>
                        <IconArrowLeft aria-hidden="true" /> Back
                    </Button>
                    <Button onClick={handleNext} disabled={selections[currentId] === -1 || isSubmitting}>
                        {isSubmitting ? "Saving…" : isLastQuestion ? "Finish" : "Next"} <IconArrowRight aria-hidden="true" />
                    </Button>
                </div>
            </div>
        </main>
    )
}

export default Onboarding;
