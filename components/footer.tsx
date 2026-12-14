import React from 'react'
import Link from 'next/link'

function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t border-border p-8 md:p-12 mt-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <h2 className="text-xl font-semibold mb-2">Ra.AI</h2>
          <p className="text-sm text-muted-foreground max-w-sm">
            Build your emotional intelligence. From self-awareness to social mastery, our platform is your guide to a more connected and resilient you.
          </p>
        </div>
        <div>
          <h3 className="text-md font-medium mb-3">Explore</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/learnmore" className="hover:underline focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 rounded-xs">Our Solution</Link></li>
            <li><Link href="/onboarding" className="hover:underline focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 rounded-xs">EQ Assessment</Link></li>
            <li><Link href="/exercise" className="hover:underline focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 rounded-xs">Guided Exercises</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-md font-medium mb-3">Tools</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/today" className="hover:underline focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 rounded-xs">Daily Check-in</Link></li>
            <li><Link href="/journal" className="hover:underline focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 rounded-xs">Reflection Journal</Link></li>
            <li><Link href="/dashboard" className="hover:underline focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 rounded-xs">Growth Dashboard</Link></li>
          </ul>
        </div>
      </div>
      <div className="text-center text-muted-foreground text-xs mt-10">
        &copy; {new Date().getFullYear()} Ra.AI.
      </div>
    </footer>
  )
}

export default Footer
