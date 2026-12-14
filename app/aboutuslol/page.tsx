import React from 'react'
import mox from "@/public/mox.jpg"
import adi from "@/public/adi.jpg"
import ethan from "@/public/ethan.jpg"
import muaaz from "@/public/muaaz.jpg"
import arnav from "@/public/arnav.jpg"
import { AnimatedTestimonials } from '@/components/ui/animated-testimonials'

function AboutUs() {
    const weAre = [ 
        {
            quote: "Designing thoughtful, accessible experiences that make emotional self-reflection feel calm and approachable.",
            name: "Moksh Shah",
            designation: "Product & Experience Design",
            src: mox.src,
        },
        {
      quote:
        "Building responsive interfaces and interactive tools that help people track their emotional growth day by day.",
      name: "Aditya Parameswar",
      designation: "Frontend Engineering",
      src: adi.src,
    },
    {
      quote:
        "Connecting adaptive AI coaching with practical daily habits so insights turn into real progress.",
      name: "Muaaz Shaikh",
      designation: "AI & Backend Systems",
      src: muaaz.src,
    },
    {
      quote:
        "Focused on clarity, empathy, and reliable systems so every check-in feels effortless.",
      name: "Ethan Mathias",
      designation: "Full-Stack Engineering",
      src: ethan.src,
    },
    {
      quote:
        "Crafting research-informed emotional intelligence workflows that support sustainable well-being.",
      name: "Arnav",
      designation: "Engineering & Research",
      src: arnav.src,
    },
  ];

  return (
    <main className="py-12 px-4">
        <h1 className="text-center text-3xl sm:text-4xl font-bold text-foreground mb-4">
          Meet the Team
        </h1>
        <AnimatedTestimonials testimonials={weAre}/>
    </main>
  )
}

export default AboutUs
