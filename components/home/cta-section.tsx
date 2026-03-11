import Link from "next/link"
import { Search, BookOpen, ArrowRight } from "lucide-react"

export function CtaSection() {
  return (
    <section className="bg-primary px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* For Parents */}
          <div className="flex flex-col gap-5 rounded-2xl bg-primary-foreground/10 p-8 backdrop-blur-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-foreground/20">
              <Search className="h-6 w-6 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-primary-foreground">
              Explore Skills Now
            </h3>
            <p className="text-sm leading-relaxed text-primary-foreground/80">
              Browse hundreds of verified providers across India. Filter by skill,
              category, city, and mode to find the perfect match.
            </p>
            <Link
              href="/#tutors"
              className="mt-auto inline-flex w-fit items-center gap-2 rounded-xl bg-card px-6 py-3 text-sm font-semibold text-foreground shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98]"
            >
              Explore Skills
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* For Teachers */}
          <div className="flex flex-col gap-5 rounded-2xl bg-primary-foreground/10 p-8 backdrop-blur-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-foreground/20">
              <BookOpen className="h-6 w-6 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-primary-foreground">
              Become a Provider
            </h3>
            <p className="text-sm leading-relaxed text-primary-foreground/80">
              Offer your skills — teach, perform, or provide services. Set your
              price, availability and location. Get verified and start earning.
            </p>
            <Link
              href="/signup-teacher"
              className="mt-auto inline-flex w-fit items-center gap-2 rounded-xl border-2 border-primary-foreground/40 px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary-foreground/10 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              Register Now
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
