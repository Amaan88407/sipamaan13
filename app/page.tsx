"use client"

import { useAuth } from "@/context/auth-context"
import { HeroSection } from "@/components/home/hero-section"
import { TutorGrid } from "@/components/home/tutor-grid"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { FaqSection } from "@/components/home/faq-section"
import { CtaSection } from "@/components/home/cta-section"
import { TeacherHomeDashboard } from "@/components/home/teacher-home-dashboard"
import { GuestLanding } from "@/components/home/guest-landing"

export default function HomePage() {
  const { user, isLoggedIn } = useAuth()

  // Guest users see the public landing page
  if (!isLoggedIn) {
    return <GuestLanding />
  }

  // Teachers see a dashboard-style homepage
  if (user?.role === "teacher") {
    return <TeacherHomeDashboard />
  }

  // Parents see the full tutor marketplace
  return (
    <>
      <HeroSection />
      <TutorGrid />
      <CtaSection />
      <TestimonialsSection />
      <FaqSection />
    </>
  )
}
