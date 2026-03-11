"use client"

import Link from "next/link"
import { Search, BookOpen, ShieldCheck, MapPin, CheckCircle2 } from "lucide-react"
import { useStats } from "./use-stats"
import { AnimatedCounter } from "@/components/ui/animated-counter"

export function HeroSection() {
  const { stats } = useStats()

  return (
    <section className="relative overflow-hidden bg-primary px-4 py-16 md:py-28">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-primary-foreground/20" />
        <div className="absolute -bottom-16 -right-16 h-96 w-96 rounded-full bg-primary-foreground/10" />
      </div>

      <div className="relative mx-auto max-w-6xl text-center">
        <div className="animate-fade-in-up">
          <h1 className="text-balance text-3xl font-extrabold tracking-tight text-primary-foreground sm:text-4xl md:text-5xl lg:text-6xl">
            Find Trusted Tutors &
            <br />
            Skilled Providers Near You
          </h1>
        </div>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-primary-foreground/80 md:mt-6 md:text-lg animate-fade-in-up animation-delay-100">
          Connect with vetted tutors, trainers and skilled professionals for lessons, gigs and coaching.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4 md:mt-10 animate-fade-in-up animation-delay-200">
          <Link
            href="/#tutors"
            className="inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-xl bg-card px-6 py-3.5 text-sm font-semibold text-foreground shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98] sm:w-auto"
          >
            <Search className="h-4 w-4" />
            Search Tutors
          </Link>
          <Link
            href="/signup-teacher"
            className="inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-xl border-2 border-primary-foreground/30 px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary-foreground/10 hover:-translate-y-0.5 active:scale-[0.98] sm:w-auto"
          >
            <BookOpen className="h-4 w-4" />
            Become a Tutor / Provider
          </Link>
        </div>

        {/* Trust Row - Dynamic Stats */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:mt-10 animate-fade-in animation-delay-300">
          <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-foreground/10">
              <ShieldCheck className="h-4 w-4 text-primary-foreground" />
            </div>
            <div className="flex flex-col items-start">
              <span className="font-bold text-primary-foreground">
                <AnimatedCounter value={stats?.verifiedTutors ?? 0} />
              </span>
              <span className="text-xs text-primary-foreground/60">Verified Tutors</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-foreground/10">
              <MapPin className="h-4 w-4 text-primary-foreground" />
            </div>
            <div className="flex flex-col items-start">
              <span className="font-bold text-primary-foreground">
                <AnimatedCounter value={stats?.citiesCovered ?? 0} />
              </span>
              <span className="text-xs text-primary-foreground/60">Cities Covered</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-foreground/10">
              <CheckCircle2 className="h-4 w-4 text-primary-foreground" />
            </div>
            <div className="flex flex-col items-start">
              <span className="font-bold text-primary-foreground">
                <AnimatedCounter value={stats?.bookingsCompleted ?? 0} />
              </span>
              <span className="text-xs text-primary-foreground/60">Bookings Completed</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
