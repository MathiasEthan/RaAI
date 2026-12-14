'use client'
import React from 'react'
import Link from 'next/link'
import Card from '@/components/ui/card2'
import { Button } from '@/components/ui/button'

export default function GuidedMeditationPage() {
  return (
    <main className="p-4 min-h-[calc(100dvh-6rem)] flex flex-col items-center justify-center gap-6">
      <h1 className="sr-only">Guided Meditation</h1>
      <Card
        title="Guided Meditation"
        description="Take a few minutes to calm your mind and nurture emotional wellbeing."
        imageUrl="https://images.unsplash.com/photo-1737639441322-8d083c13eb6a?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      />
      <Button asChild>
        <Link href="/exercise">Start a Breathing Exercise</Link>
      </Button>
    </main>
  )
}
