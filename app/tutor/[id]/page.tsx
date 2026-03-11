"use client"

import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/context/auth-context"
import { tutors } from "@/lib/data"
import { TutorAvatar } from "@/components/tutor-avatar"
import {
  MapPin,
  Clock,
  IndianRupee,
  Star,
  ShieldCheck,
  MessageCircle,
  ArrowLeft,
  BookOpen,
  Award,
  Phone,
  Lock,
  Heart,
  Flame,
  Wifi,
  WifiOff,
} from "lucide-react"

const tutorBios: Record<number, string> = {
  1: "Priya Sharma is a passionate Mathematics and Physics educator with 8 years of experience teaching students from Class 9 through competitive exam preparation. She specializes in building strong conceptual foundations and has helped over 200 students achieve top ranks in JEE and board examinations. Her teaching methodology combines visual learning with problem-solving techniques.",
  2: "Rajesh Kumar brings 12 years of expertise in Chemistry and Biology, making complex scientific concepts accessible and engaging. A former research scientist, he has mentored hundreds of NEET aspirants with a proven track record of students securing medical college admissions. His classes emphasize practical applications and real-world connections.",
  3: "Anita Desai is a dedicated language educator with 6 years of experience in English and Hindi instruction. She focuses on comprehensive language development including grammar, literature, and communication skills. Her students consistently score above 90% in board examinations, and she is known for her interactive teaching style.",
  4: "Vikram Singh is a seasoned Mathematics and Computer Science tutor with 10 years of teaching experience. He specializes in competitive exam preparation and coding fundamentals, bridging the gap between theoretical knowledge and practical application. His structured approach has helped students excel in both academics and tech careers.",
  5: "Sunita Patel is an enthusiastic Physics and Chemistry tutor with 7 years of experience. She brings energy and clarity to every session, making even the most challenging topics feel approachable. Her students appreciate her patience and her ability to break down complex problems into manageable steps.",
  6: "Amit Verma is a passionate Biology and Environmental Science educator with 5 years of experience. His classes go beyond textbooks, incorporating field studies and current environmental issues. He inspires students to think critically about the natural world and has a strong track record in NEET Biology preparation.",
}

export default function TutorProfilePage() {
  const params = useParams()
  const router = useRouter()
  const { isLoggedIn, user, toggleSaveTutor, isTutorSaved } = useAuth()
  const tutorId = Number(params.id)
  const tutor = tutors.find((t) => t.id === tutorId)

  if (!tutor) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-background px-4">
        <div className="text-center animate-fade-in">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
            <BookOpen className="h-10 w-10 text-muted-foreground" />
          </div>
          <h1 className="mb-2 text-2xl font-bold text-foreground">Provider Not Found</h1>
          <p className="mb-6 text-muted-foreground">
            {"The provider you're looking for doesn't exist or has been removed."}
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  // Guest users: show login prompt
  if (!isLoggedIn) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-background px-4">
        <div className="mx-auto max-w-md text-center animate-fade-in">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
            <Lock className="h-10 w-10 text-primary" />
          </div>
          <h1 className="mb-2 text-2xl font-bold text-foreground">Login Required</h1>
          <p className="mb-6 text-muted-foreground">
            Please log in or sign up as a client to view full provider profiles and book services.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href={`/login-parent?redirect=${encodeURIComponent(`/tutor/${tutor.id}`)}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98]"
            >
              Log In as Client
            </Link>
            <Link
              href={`/signup-parent?redirect=${encodeURIComponent(`/tutor/${tutor.id}`)}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-6 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-accent active:scale-[0.98]"
            >
              Sign Up as Client
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const isVerified = tutor.isVerified && tutor.verificationStatus === "approved"
  const bio = tutorBios[tutor.id] ?? "This tutor has not added a bio yet."
  const isParent = user?.role === "parent"
  const saved = isParent ? isTutorSaved(tutor.id) : false

  return (
    <div className="bg-background px-4 py-8 md:py-16">
      <div className="mx-auto max-w-4xl">
        {/* Back Button */}
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Providers
        </Link>

        {/* Profile Card */}
        <div className="animate-fade-in-up overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {/* Header Section */}
          <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-start sm:p-8">
            {/* Tutor Image */}
            <div className="relative flex h-48 w-48 shrink-0 items-center justify-center self-center overflow-hidden rounded-2xl bg-muted sm:self-start">
              <TutorAvatar src={tutor.image} name={tutor.name} size={140} />
              {isVerified && (
                <div className="absolute bottom-2 left-2 flex items-center gap-1 rounded-lg bg-primary/90 px-2 py-1 text-xs font-semibold text-primary-foreground backdrop-blur-sm">
                  <ShieldCheck className="h-3 w-3" />
                  Verified
                </div>
              )}
              {isParent && (
                <button
                  type="button"
                  onClick={() => toggleSaveTutor(tutor.id)}
                  className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-card/90 shadow-sm backdrop-blur-sm transition-all hover:scale-110 active:scale-95"
                  aria-label={saved ? `Unsave ${tutor.name}` : `Save ${tutor.name}`}
                >
                  <Heart
                    className={`h-4 w-4 transition-colors ${saved ? "fill-rose-500 text-rose-500" : "text-muted-foreground"}`}
                  />
                </button>
              )}
            </div>

            {/* Tutor Info */}
            <div className="flex flex-1 flex-col gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                    {tutor.name}
                  </h1>
                  {isVerified && (
                    <ShieldCheck className="h-5 w-5 shrink-0 text-primary" />
                  )}
                </div>
                {tutor.isFeatured && (
                  <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    <Award className="h-3 w-3" />
                    Featured Provider
                  </span>
                )}
                {/* Trust Badges */}
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {isVerified && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                      <ShieldCheck className="h-3 w-3" />
                      Verified Provider
                    </span>
                  )}
                  {tutor.topRated && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-yellow-500/10 px-2.5 py-1 text-xs font-semibold text-yellow-600 dark:text-yellow-400">
                      <Award className="h-3 w-3" />
                      Top Rated
                    </span>
                  )}
                  {tutor.isFeatured && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-orange-500/10 px-2.5 py-1 text-xs font-semibold text-orange-600 dark:text-orange-400">
                      <Flame className="h-3 w-3" />
                      Featured
                    </span>
                  )}
                  {tutor.mode && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                      {tutor.mode === "online" ? (
                        <><Wifi className="h-3 w-3 text-green-500" /> Online</>
                      ) : tutor.mode === "offline" ? (
                        <><WifiOff className="h-3 w-3" /> Offline</>
                      ) : (
                        <><Wifi className="h-3 w-3 text-green-500" /> Online / Offline</>
                      )}
                    </span>
                  )}
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 rounded-lg bg-yellow-50 px-3 py-1.5 dark:bg-yellow-900/20">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-bold text-foreground">{tutor.rating}</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {tutor.reviewCount} {tutor.reviewCount === 1 ? "review" : "reviews"}
                </span>
              </div>

              {/* Subject Tags */}
              <div className="flex flex-wrap gap-2">
                {tutor.subjects.map((subject) => (
                  <span
                    key={subject}
                    className="rounded-lg bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary"
                  >
                    {subject}
                  </span>
                ))}
              </div>

              {/* Quick Details */}
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0" />
                  <span>{tutor.experience} experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <IndianRupee className="h-4 w-4 shrink-0" />
                  <span>{tutor.fees}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span>{tutor.city}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-border" />

          {/* About Section */}
          <div className="p-6 sm:p-8">
            <h2 className="mb-3 text-lg font-bold text-foreground">About</h2>
            <p className="leading-relaxed text-muted-foreground">{bio}</p>
          </div>

          {/* Divider */}
          <div className="border-t border-border" />

          {/* Details Grid */}
          <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-3 sm:p-8">
            <div className="flex flex-col gap-1 rounded-xl border border-border bg-muted/40 p-4">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Experience
              </span>
              <span className="text-lg font-bold text-foreground">{tutor.experience}</span>
            </div>
            <div className="flex flex-col gap-1 rounded-xl border border-border bg-muted/40 p-4">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Fee
              </span>
              <span className="text-lg font-bold text-foreground">{"₹"}{tutor.fees}</span>
            </div>
            <div className="flex flex-col gap-1 rounded-xl border border-border bg-muted/40 p-4">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Location
              </span>
              <span className="text-lg font-bold text-foreground">{tutor.city}</span>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-border" />

          {/* Reviews Section */}
          {tutor.reviews && tutor.reviews.length > 0 && (
            <div className="p-6 sm:p-8">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-bold text-foreground">
                  Reviews ({tutor.reviewCount})
                </h2>
                <div className="flex items-center gap-1 rounded-lg bg-yellow-50 px-3 py-1.5 dark:bg-yellow-900/20">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-bold text-foreground">{tutor.rating}</span>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                {tutor.reviews.map((review, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-border bg-muted/30 p-4"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-semibold text-foreground">
                        {review.clientName}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(review.date).toLocaleDateString("en-IN", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <div className="mb-2 flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${
                            i < review.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "fill-muted text-muted"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {review.comment}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Divider */}
          <div className="border-t border-border" />

          {/* Actions */}
          <div className="flex flex-col gap-3 p-6 sm:flex-row sm:p-8">
            <a
              href={`https://wa.me/91?text=Hi ${tutor.name}, I found you on EduNova. I'd like to inquire about your services.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-green-700 active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4" />
              Contact on WhatsApp
            </a>
            {isParent ? (
              <Link
                href={`/book-session/${tutor.id}`}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-primary bg-primary/5 px-5 py-3 text-sm font-semibold text-primary transition-all hover:bg-primary/10 active:scale-[0.98]"
              >
                <Phone className="h-4 w-4" />
                Book a Service
              </Link>
            ) : (
              <div className="flex flex-1 flex-col items-center gap-2 rounded-xl border border-border bg-muted/30 px-5 py-3">
                <span className="text-sm font-medium text-muted-foreground">
                  Only clients can book services
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
