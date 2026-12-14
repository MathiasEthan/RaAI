'use client'
import React from 'react'
import { BackgroundBeams } from "@/components/ui/BackgroundBeams";

const pointsData: string[] = [
  "Personalized EQ Assessment: Our platform begins with a comprehensive evaluation of the user's emotional intelligence, identifying strengths and areas for growth.",
  "Daily Emotional Check-ins: Users engage in brief, daily check-ins that capture their emotional states, providing real-time data for analysis.",
  "Interactive Journaling: The platform encourages reflective journaling, helping users articulate their feelings and experiences.",
  "AI-Powered Insights: Advanced algorithms analyze emotional data to identify patterns and provide personalized insights.",
  "Tailored Improvement Plans: Based on the analysis, users receive customized exercises and strategies to enhance their emotional intelligence.",
  "Progress Tracking: Users can monitor their emotional growth over time through visual dashboards and reports."
];

function Learnmore() {
    return (
        <main className="relative min-h-[calc(100dvh-6rem)] w-full flex flex-col items-center justify-center px-4 py-12 antialiased">
            <div className="relative z-10 max-w-4xl mx-auto px-4 w-full">
                <h1 className="text-left text-4xl sm:text-5xl font-bold mb-8 text-foreground">
                    The Ra.AI Solution
                </h1>
                <p className="font-light text-base md:text-lg lg:text-xl text-left text-foreground leading-relaxed">
                    Ra.AI is a personalized emotional intelligence platform designed to empower individuals by helping them understand, track, and improve their emotional well-being. Unlike generic wellness apps, Ra.AI uses a dynamic and adaptive approach to assess a user&apos;s Emotional Quotient (EQ) levels and provide a deeply personalized experience. Through a series of intelligent daily check-ins and interactive journaling, the platform tracks emotional patterns over time, providing users with a visual and data-driven understanding of their emotional triggers and states. Our core innovation lies in a proprietary EQ assessment model that, combined with AI-powered analysis, generates a tailored curriculum of exercises and insights. These aren&apos;t one-size-fits-all suggestions; they are unique, actionable steps designed to improve an individual&apos;s self-awareness, emotional regulation, motivation, and interpersonal skills. Ra.AI is your personal guide to building a more resilient, empathetic, and emotionally intelligent self.
                </p>
                <hr className="my-12 border-border" />
                <h2 className="text-center text-3xl sm:text-4xl font-semibold mb-8 text-foreground">
                    Key Points of Our Solution
                </h2>
                <ul className="space-y-6">
                    {pointsData.map((point, index) => (
                        <li key={index} className="flex items-start">
                            <span className="font-bold text-lg mr-3 text-foreground">{index + 1}.</span>
                            <p className="font-light text-base md:text-lg text-foreground leading-relaxed">
                                {point}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
            <BackgroundBeams className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none" />
        </main>
    );
}

export default Learnmore;
