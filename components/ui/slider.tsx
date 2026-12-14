"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"
import {
  IconMoodSad,
  IconMoodEmpty,
  IconMoodNeutral,
  IconMoodSmile,
  IconMoodHappy,
} from "@tabler/icons-react"
import { cn } from "@/lib/utils"

const moodStates = [
  { label: "Very low", Icon: IconMoodSad },
  { label: "Low", Icon: IconMoodEmpty },
  { label: "Neutral", Icon: IconMoodNeutral },
  { label: "Good", Icon: IconMoodSmile },
  { label: "Great", Icon: IconMoodHappy },
]

export default function EmojiSlider({ className, ...props }: { className?: string }) {
  const [value, setValue] = React.useState([50]) // middle by default

  const getMoodState = (val: number) => {
    if (val < 20) return moodStates[0]
    if (val < 40) return moodStates[1]
    if (val < 60) return moodStates[2]
    if (val < 80) return moodStates[3]
    return moodStates[4]
  }

  const { label, Icon } = getMoodState(value[0])

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="text-foreground flex items-center gap-2" aria-label={`Selected mood: ${label}`}>
        <Icon aria-hidden="true" className="h-9 w-9" />
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
      </div>

      {/* Slider */}
      <SliderPrimitive.Root
        aria-label="Mood level"
        value={value}
        onValueChange={setValue}
        max={100}
        step={1}
        className={cn("relative flex w-[200px] h-8 items-center touch-none select-none", className)}
        {...props}
      >
        <SliderPrimitive.Track className="relative h-1.5 w-full grow rounded-full bg-muted">
          <SliderPrimitive.Range className="relative h-full rounded-full bg-primary" />
        </SliderPrimitive.Track>
        <SliderPrimitive.Thumb className="block h-6 w-6 rounded-full bg-background border border-border shadow focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 cursor-pointer" />
      </SliderPrimitive.Root>
    </div>
  )
}
