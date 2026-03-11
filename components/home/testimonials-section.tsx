"use client"

import { useState } from "react"
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react"

const testimonials = [
  {
    name: "Meena Kapoor",
    role: "Parent, Delhi",
    quote:
      "EduNova helped us find the perfect Math tutor for our daughter. Her grades improved from B to A+ in just three months.",
    rating: 5,
  },
  {
    name: "Suresh Nair",
    role: "Parent, Bangalore",
    quote:
      "The quality of tutors on this platform is exceptional. We found a Science tutor who made learning fun and engaging for our son.",
    rating: 5,
  },
  {
    name: "Pooja Mehta",
    role: "Parent, Mumbai",
    quote:
      "Reliable, verified tutors and a seamless experience. I recommend EduNova to every parent looking for quality home tuition.",
    rating: 5,
  },
  {
    name: "Kavitha Rao",
    role: "Parent, Hyderabad",
    quote:
      "My son was struggling with Physics until we found an amazing tutor on EduNova. Now he actually looks forward to studying!",
    rating: 5,
  },
  {
    name: "Deepak Joshi",
    role: "Parent, Pune",
    quote:
      "The verification process gave us so much confidence. We knew the tutor was qualified and trustworthy before the first session.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  // Show 3 cards at a time on desktop, 1 on mobile
  const visibleCount = 3
  const maxIndex = testimonials.length - 1

  const goNext = () => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }

  const goPrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }

  // Get visible testimonials (wrapping around)
  const getVisible = () => {
    const items = []
    for (let i = 0; i < visibleCount; i++) {
      items.push(testimonials[(activeIndex + i) % testimonials.length])
    }
    return items
  }

  const visible = getVisible()

  return (
    <section id="testimonials" className="bg-card px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl animate-fade-in-up">
            Trusted by Thousands of Clients
          </h2>
          <p className="mt-3 text-muted-foreground animate-fade-in-up animation-delay-100">
            See what clients across India are saying about EduNova
          </p>
        </div>

        {/* Carousel Controls */}
        <div className="mb-6 flex items-center justify-end gap-2">
          <button
            onClick={goPrev}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground shadow-sm transition-all hover:bg-accent hover:text-foreground active:scale-95"
            aria-label="Previous testimonials"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={goNext}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground shadow-sm transition-all hover:bg-accent hover:text-foreground active:scale-95"
            aria-label="Next testimonials"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Desktop: 3 cards */}
        <div className="hidden gap-6 md:grid md:grid-cols-3">
          {visible.map((t) => (
            <TestimonialCard key={t.name} testimonial={t} />
          ))}
        </div>

        {/* Mobile: Single card with swipe dots */}
        <div className="md:hidden">
          <TestimonialCard testimonial={testimonials[activeIndex]} />
          <div className="mt-6 flex items-center justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === activeIndex
                    ? "w-6 bg-primary"
                    : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Dot Indicators (Desktop) */}
        <div className="mt-8 hidden items-center justify-center gap-2 md:flex">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`h-2 rounded-full transition-all ${
                i === activeIndex
                  ? "w-6 bg-primary"
                  : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
              }`}
              aria-label={`Go to testimonial group starting at ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[number]
}) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-background p-6 shadow-sm transition-all hover:shadow-md">
      <Quote className="h-8 w-8 text-primary/20" />
      <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
        {`"${testimonial.quote}"`}
      </p>
      <div className="flex items-center gap-1">
        {Array.from({ length: testimonial.rating }).map((_, j) => (
          <Star
            key={j}
            className="h-4 w-4 fill-yellow-400 text-yellow-400"
          />
        ))}
      </div>
      <div className="border-t border-border pt-4">
        <p className="text-sm font-semibold text-foreground">
          {testimonial.name}
        </p>
        <p className="text-xs text-muted-foreground">{testimonial.role}</p>
      </div>
    </div>
  )
}
