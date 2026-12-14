import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { Button } from "@/components/ui/button";

import Link from "next/link";

export default function Home() {
  const words: string = "decode your emotions, master your life.";

  return (
    <main className="min-h-[calc(100dvh-6rem)] flex flex-col items-center justify-center gap-6 px-4 py-12">
      <h1 className="sr-only">Ra.AI</h1>
      <div className="w-full max-w-4xl">
        <TextHoverEffect text="Ra.AI" />
      </div>
      <div className="flex justify-center w-full text-center">
        <TextGenerateEffect words={words} />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
        <Button
          asChild
          className="bg-accent text-accent-foreground hover:bg-accent/90"
        >
          <Link href="/onboarding">Get started</Link>
        </Button>
        <Button variant="ghost" asChild>
          <Link href="/learnmore">Learn more</Link>
        </Button>
      </div>
    </main>
  );
}
