import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { SectionCards } from "@/components/section-cards"

export default function Page() {
  return (
    <main className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 py-6 md:gap-6 md:py-8">
          <div className="px-4 lg:px-6">
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Growth Dashboard
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Track your emotional intelligence facets, daily check-ins, and reflection trends.
            </p>
          </div>
          <SectionCards />
          <div className="px-4 lg:px-6">
            <ChartAreaInteractive />
          </div>
        </div>
      </div>
    </main>
  )
}
