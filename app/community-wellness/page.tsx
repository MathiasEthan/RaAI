'use client';

import React, { useEffect, useState } from 'react';
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";
import { Button } from "@/components/ui/button";
import { twMerge } from 'tailwind-merge';
import { BackgroundBeams } from "@/components/ui/BackgroundBeams";
import { IconFlame } from "@tabler/icons-react";

// Define the shape of our data
interface Challenge {
    id: string;
    title: string;
    description: string;
    reward: string;
}

interface UserChallenge {
    challengeId: string;
    currentStreak: number;
    lastCompletedDate: string;
}

const cn = (...classNames: (string | boolean | undefined | null)[]) => 
    twMerge(...classNames.filter((className): className is string => typeof className === 'string' && className.length > 0));
const mockChallenges: Challenge[] = [
    { id: '1', title: 'Daily Gratitude', description: 'Write down three things you are grateful for each day.', reward: 'A sense of calm' },
    { id: '2', title: 'Mindful Breathing', description: 'Practice 5 minutes of focused breathing.', reward: 'Reduced stress' },
    { id: '3', title: 'Positive Affirmations', description: 'Repeat a positive affirmation to yourself.', reward: 'Increased confidence' },
    { id: '4', title: 'Random Acts of Kindness', description: 'Perform a kind act for someone else.', reward: 'Boosted mood' },
    { id: '5', title: 'Digital Detox', description: 'Spend one hour without any digital devices.', reward: 'Mental clarity' },
    { id: '6', title: 'Nature Walk', description: 'Take a 20-minute walk outside.', reward: 'Improved focus' },
];

const STORAGE_KEY = 'communityChallengesProgress';
const getLocalToday = () => new Date().toLocaleDateString('en-CA');

const Challenges = () => {
    const [challenges] = useState<Challenge[]>(mockChallenges);
    const [userChallenges, setUserChallenges] = useState<{ [key: string]: UserChallenge }>({});

    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) setUserChallenges(JSON.parse(saved));
        } catch {
            // Ignore malformed localStorage
        }
    }, []);

    const persistChallenges = (next: { [key: string]: UserChallenge }) => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
            // Ignore quota errors
        }
    };

    const handleJoinChallenge = (challengeId: string) => {
        setUserChallenges(prev => {
            const next = {
                ...prev,
                [challengeId]: { challengeId, currentStreak: 0, lastCompletedDate: '' }
            };
            persistChallenges(next);
            return next;
        });
    };

    const handleCompleteDay = (challengeId: string) => {
        const today = getLocalToday();
        setUserChallenges(prev => {
            const currentData = prev[challengeId];
            if (!currentData || currentData.lastCompletedDate === today) {
                return prev;
            }
            const next = {
                ...prev,
                [challengeId]: {
                    ...currentData,
                    currentStreak: currentData.currentStreak + 1,
                    lastCompletedDate: today
                }
            };
            persistChallenges(next);
            return next;
        });
    };

    const today = getLocalToday();

    return (
        <main className="relative w-full min-h-[calc(100dvh-6rem)] py-12 flex flex-col items-center">
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4">
                <h1 className="text-center text-3xl sm:text-5xl font-bold mb-4 text-foreground">
                    Community Challenges
                </h1>
                <p className="text-center text-base sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                    Join a daily challenge and build your emotional wellness streak.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {challenges.map(challenge => {
                        const userHasJoined = !!userChallenges[challenge.id];
                        const userStreak = userHasJoined ? userChallenges[challenge.id].currentStreak : 0;
                        const canCompleteToday = userHasJoined && userChallenges[challenge.id].lastCompletedDate !== today;

                        return (
                            <CardContainer 
                                key={challenge.id} 
                                containerClassName="w-full flex justify-center items-stretch" 
                                className="w-full h-full max-w-sm"
                            >
                                <CardBody 
                                    className="bg-card text-card-foreground relative group/card flex flex-col w-full h-full rounded-xl p-6 border border-border shadow-xs hover:shadow-md transition-shadow duration-300 motion-reduce:transition-none"
                                >
                                    <CardItem
                                        translateZ="50"
                                        className="text-xl font-bold text-card-foreground mb-2"
                                    >
                                        {challenge.title}
                                    </CardItem>
                                    <CardItem
                                        as="p"
                                        translateZ="60"
                                        className="text-muted-foreground text-sm mt-2 mb-4"
                                    >
                                        {challenge.description}
                                    </CardItem>
                                    <CardItem translateZ="40" className="w-full mt-2">
                                        <div className="text-base font-semibold">
                                            Reward: <span className="text-primary">{challenge.reward}</span>
                                        </div>
                                    </CardItem>
                                    <CardItem translateZ="30" className="w-full mt-2 mb-6">
                                        <div className="flex items-center text-base">
                                            Your Streak: <span className="ml-2 font-bold text-chart-4">{userStreak}</span>
                                            <IconFlame aria-hidden="true" className="ml-1 h-5 w-5 text-chart-4" />
                                        </div>
                                    </CardItem>
                                    <CardItem
                                        translateZ={20}
                                        as="div"
                                        className="w-full mt-auto"
                                    >
                                        {!userHasJoined ? (
                                            <Button
                                                onClick={() => handleJoinChallenge(challenge.id)}
                                                className="w-full"
                                            >
                                                Join Challenge
                                            </Button>
                                        ) : (
                                            <Button
                                                onClick={() => handleCompleteDay(challenge.id)}
                                                disabled={!canCompleteToday}
                                                className={cn("w-full font-bold")}
                                                variant={canCompleteToday ? "default" : "secondary"}
                                            >
                                                {canCompleteToday ? "Complete Today" : "Completed!"}
                                            </Button>
                                        )}
                                    </CardItem>
                                </CardBody>
                            </CardContainer>
                        );
                    })}
                </div>

            </div>
            <BackgroundBeams className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none" />
        </main>
    );
};
export default Challenges;
