"use client"

import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { useState } from "react"
import { useAuth } from "@/context/auth-context"
import { tutors } from "@/lib/data"
import { TutorAvatar } from "@/components/tutor-avatar"
import {
  ArrowLeft,
  BookOpen,
  MapPin,
  Clock,
  IndianRupee,
  Star,
  ShieldCheck,
  Calendar,
  User,
  Phone,
  FileText,
  Monitor,
  CheckCircle2,
  Lock,
  AlertTriangle,
  Loader2,
} from "lucide-react"

const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
]

export default function BookSessionPage() {
  const params = useParams()
  const router = useRouter()
  const { isLoggedIn, user } = useAuth()
  const tutorId = Number(params.id)
  const tutor = tutors.find((t) => t.id === tutorId)

  // All hooks must be called before any conditional returns
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [sessionMode, setSessionMode] = useState<"online" | "offline">("online")
  const [studentName, setStudentName] = useState("")
  const [parentContact, setParentContact] = useState("")
  const [notes, setNotes] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isBooked, setIsBooked] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Guest: redirect to login with return URL
  if (!isLoggedIn) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-background px-4">
        <div className="mx-auto max-w-md text-center animate-fade-in">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
            <Lock className="h-10 w-10 text-primary" />
          </div>
          <h1 className="mb-2 text-2xl font-bold text-foreground">Login Required</h1>
          <p className="mb-6 text-muted-foreground">
            Please sign up as a client to book services with providers.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href={`/login-parent?redirect=${encodeURIComponent(`/book-session/${tutorId}`)}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98]"
            >
              Log In as Client
            </Link>
            <Link
              href={`/signup-parent?redirect=${encodeURIComponent(`/book-session/${tutorId}`)}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-6 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-accent active:scale-[0.98]"
            >
              Sign Up as Client
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // Teacher or non-parent: show access denied
  if (user?.role !== "parent") {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-background px-4">
        <div className="mx-auto max-w-md text-center animate-fade-in">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/30">
            <AlertTriangle className="h-10 w-10 text-amber-600 dark:text-amber-400" />
          </div>
          <h1 className="mb-2 text-2xl font-bold text-foreground">Client Access Only</h1>
          <p className="mb-6 text-muted-foreground">
            Please sign up as a client to book services.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  if (!tutor) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-background px-4">
        <div className="text-center animate-fade-in">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
            <BookOpen className="h-10 w-10 text-muted-foreground" />
          </div>
          <h1 className="mb-2 text-2xl font-bold text-foreground">Provider Not Found</h1>
          <p className="mb-6 text-muted-foreground">
            {"The provider you're trying to book doesn't exist or has been removed."}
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

  const isVerified = tutor.isVerified && tutor.verificationStatus === "approved"

  // Get min date (today)
  const today = new Date()
  const minDate = today.toISOString().split("T")[0]
  // Max date: 30 days from now
  const maxDate = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0]

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!selectedDate) newErrors.date = "Please select a date"
    if (!selectedTime) newErrors.time = "Please select a time slot"
    if (!studentName.trim()) newErrors.studentName = "Student name is required"
    if (!parentContact.trim()) newErrors.parentContact = "Contact number is required"
    else if (!/^[6-9]\d{9}$/.test(parentContact.trim()))
      newErrors.parentContact = "Enter a valid 10-digit mobile number"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleBooking = async () => {
    if (isSubmitting) return
    if (!validate()) return

    setIsSubmitting(true)

    const booking = {
      id: Date.now().toString(),
      tutorId: tutor.id,
      tutorName: tutor.name,
      tutorImage: tutor.image,
      subjects: tutor.subjects,
      date: selectedDate,
      time: selectedTime,
      mode: sessionMode,
      studentName: studentName.trim(),
      parentContact: parentContact.trim(),
      notes: notes.trim(),
      fees: tutor.fees,
      bookedAt: new Date().toISOString(),
    }

    try {
      const existing = JSON.parse(localStorage.getItem("edunova_bookings") || "[]")
      existing.push(booking)
      localStorage.setItem("edunova_bookings", JSON.stringify(existing))
    } catch {
      localStorage.setItem("edunova_bookings", JSON.stringify([booking]))
    }

    // Notify server about completed booking (non-blocking)
    fetch("/api/events/booking-completed", {
      method: "POST",
    }).catch(() => {
      // Ignore failures; stats are non-critical for the user
    })

    await new Promise((resolve) => setTimeout(resolve, 600))

    setIsSubmitting(false)
    setIsBooked(true)
  }

  // Success state
  if (isBooked) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-background px-4">
        <div className="mx-auto max-w-md text-center animate-scale-in">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
            <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-400" />
          </div>
          <h1 className="mb-2 text-2xl font-bold text-foreground">Service Booked Successfully</h1>
          <p className="mb-2 text-muted-foreground">
            Your service with <span className="font-semibold text-foreground">{tutor.name}</span> has been booked.
          </p>
          <div className="mx-auto mb-6 max-w-xs rounded-xl border border-border bg-card p-4 text-left shadow-sm">
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Date</span>
                <span className="font-medium text-foreground">
                  {new Date(selectedDate).toLocaleDateString("en-IN", {
                    weekday: "short",
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Time</span>
                <span className="font-medium text-foreground">{selectedTime}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Mode</span>
                <span className="font-medium capitalize text-foreground">{sessionMode}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98]"
            >
              Back to Home
            </Link>
            <Link
              href="/dashboard-parent"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-6 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-accent active:scale-[0.98]"
            >
              Go to Dashboard
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-background px-4 py-8 md:py-12">
      <div className="mx-auto max-w-5xl">
        {/* Back Button */}
        <Link
          href={`/tutor/${tutor.id}`}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Profile
        </Link>

        <h1 className="mb-8 text-2xl font-bold text-foreground md:text-3xl animate-fade-in-up">
          Book a Service
        </h1>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left: Tutor Info + Form */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            {/* Tutor Info Card */}
            <div className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm animate-fade-in-up">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-muted">
                <TutorAvatar src={tutor.image} name={tutor.name} size={80} />
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-foreground">{tutor.name}</h2>
                  {isVerified && (
                    <ShieldCheck className="h-4 w-4 text-primary" />
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {tutor.subjects.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {tutor.experience}
                  </span>
                  <span className="flex items-center gap-1">
                    <IndianRupee className="h-3 w-3" />
                    {tutor.fees}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {tutor.city}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    {tutor.rating}
                  </span>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm animate-fade-in-up animation-delay-100">
              <h3 className="mb-5 text-lg font-bold text-foreground">Session Details</h3>

              <div className="flex flex-col gap-5">
                {/* Date Selection */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="session-date"
                    className="flex items-center gap-2 text-sm font-medium text-foreground"
                  >
                    <Calendar className="h-4 w-4 text-primary" />
                    Select Date
                  </label>
                  <input
                    id="session-date"
                    type="date"
                    min={minDate}
                    max={maxDate}
                    value={selectedDate}
                    onChange={(e) => {
                      setSelectedDate(e.target.value)
                      setErrors((prev) => ({ ...prev, date: "" }))
                    }}
                    className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/20"
                  />
                  {errors.date && (
                    <p className="text-xs text-destructive">{errors.date}</p>
                  )}
                </div>

                {/* Time Slots */}
                <div className="flex flex-col gap-1.5">
                  <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Clock className="h-4 w-4 text-primary" />
                    Select Time Slot
                  </label>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => {
                          setSelectedTime(slot)
                          setErrors((prev) => ({ ...prev, time: "" }))
                        }}
                        className={`rounded-xl border px-3 py-2 text-xs font-medium transition-all active:scale-95 ${
                          selectedTime === slot
                            ? "border-primary bg-primary text-primary-foreground shadow-sm"
                            : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:bg-accent"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                  {errors.time && (
                    <p className="text-xs text-destructive">{errors.time}</p>
                  )}
                </div>

                {/* Session Mode */}
                <div className="flex flex-col gap-1.5">
                  <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Monitor className="h-4 w-4 text-primary" />
                    Session Mode
                  </label>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setSessionMode("online")}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all active:scale-95 ${
                        sessionMode === "online"
                          ? "border-primary bg-primary text-primary-foreground shadow-sm"
                          : "border-border bg-background text-muted-foreground hover:border-primary/50"
                      }`}
                    >
                      Online
                    </button>
                    <button
                      type="button"
                      onClick={() => setSessionMode("offline")}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all active:scale-95 ${
                        sessionMode === "offline"
                          ? "border-primary bg-primary text-primary-foreground shadow-sm"
                          : "border-border bg-background text-muted-foreground hover:border-primary/50"
                      }`}
                    >
                      Offline
                    </button>
                  </div>
                </div>

                {/* Student Name */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="student-name"
                    className="flex items-center gap-2 text-sm font-medium text-foreground"
                  >
                    <User className="h-4 w-4 text-primary" />
                    Student Name
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    placeholder="Enter student's full name"
                    value={studentName}
                    onChange={(e) => {
                      setStudentName(e.target.value)
                      setErrors((prev) => ({ ...prev, studentName: "" }))
                    }}
                    className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/20"
                  />
                  {errors.studentName && (
                    <p className="text-xs text-destructive">{errors.studentName}</p>
                  )}
                </div>

                {/* Parent Contact */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="parent-contact"
                    className="flex items-center gap-2 text-sm font-medium text-foreground"
                  >
                    <Phone className="h-4 w-4 text-primary" />
                    Parent Contact Number
                  </label>
                  <input
                    id="parent-contact"
                    type="tel"
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    value={parentContact}
                    onChange={(e) => {
                      setParentContact(e.target.value.replace(/\D/g, ""))
                      setErrors((prev) => ({ ...prev, parentContact: "" }))
                    }}
                    className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/20"
                  />
                  {errors.parentContact && (
                    <p className="text-xs text-destructive">{errors.parentContact}</p>
                  )}
                </div>

                {/* Notes */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-notes"
                    className="flex items-center gap-2 text-sm font-medium text-foreground"
                  >
                    <FileText className="h-4 w-4 text-primary" />
                    Additional Notes
                    <span className="text-xs text-muted-foreground">(Optional)</span>
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    placeholder="Any specific topics or requirements..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/20"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Booking Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl border border-border bg-card p-6 shadow-sm animate-fade-in-up animation-delay-200">
              <h3 className="mb-5 text-lg font-bold text-foreground">Booking Summary</h3>

              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-muted">
                    <TutorAvatar src={tutor.image} name={tutor.name} size={48} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{tutor.name}</p>
                    <p className="text-xs text-muted-foreground">{tutor.subjects.join(", ")}</p>
                  </div>
                </div>

                <div className="border-t border-border" />

                <div className="flex flex-col gap-2.5 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Date</span>
                    <span className="font-medium text-foreground">
                      {selectedDate
                        ? new Date(selectedDate).toLocaleDateString("en-IN", {
                            weekday: "short",
                            day: "numeric",
                            month: "short",
                          })
                        : "Not selected"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Time</span>
                    <span className="font-medium text-foreground">
                      {selectedTime || "Not selected"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Mode</span>
                    <span className="font-medium capitalize text-foreground">
                      {sessionMode}
                    </span>
                  </div>
                </div>

                <div className="border-t border-border" />

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">Session Fee</span>
                  <span className="text-lg font-bold text-primary">
                    {"₹"}{tutor.fees}
                  </span>
                </div>

                <button
                  onClick={handleBooking}
                  disabled={isSubmitting}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Booking...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      Confirm Booking
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-muted-foreground">
                  You can contact the tutor via WhatsApp after booking.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
