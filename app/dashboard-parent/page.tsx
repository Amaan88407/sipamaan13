"use client"

import { useAuth } from "@/context/auth-context"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useEffect, useState } from "react"
import {
  Heart,
  Settings,
  LogOut,
  User,
  MapPin,
  Star,
  Clock,
  IndianRupee,
  Crown,
  LayoutDashboard,
  Bell,
  Eye,
  ShieldCheck,
  ArrowRight,
  Search,
  Zap,
  CheckCircle2,
  CalendarDays,
  Monitor,
  BookOpen,
} from "lucide-react"
import { tutors } from "@/lib/data"
import { TutorAvatar } from "@/components/tutor-avatar"
import { PremiumSection } from "@/components/dashboard/premium-section"
import { DashboardParentSkeleton } from "@/components/skeletons/dashboard-parent-skeleton"

interface Booking {
  id: string
  tutorId: number
  tutorName: string
  tutorImage: string
  subjects: string[]
  date: string
  time: string
  mode: "online" | "offline"
  studentName: string
  parentContact: string
  notes: string
  fees: string
  bookedAt: string
}

type TabId = "overview" | "bookings" | "premium" | "notifications"

const tabs: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "bookings", label: "My Bookings", icon: CalendarDays },
  { id: "premium", label: "Premium Plan", icon: Crown },
  { id: "notifications", label: "Notifications", icon: Bell },
]

export default function DashboardParentPage() {
  const { user, isLoggedIn, logout, updateUser, isTutorSaved } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<TabId>("overview")
  const [bookings, setBookings] = useState<Booking[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login-parent")
    }
  }, [isLoggedIn, router])

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("edunova_bookings") || "[]")
      setBookings(stored)
    } catch {
      setBookings([])
    }
  }, [])

  useEffect(() => {
    const id = setTimeout(() => {
      setIsLoading(false)
    }, 500)
    return () => clearTimeout(id)
  }, [])

  if (!isLoggedIn || !user) {
    return null
  }

  if (isLoading) {
    return <DashboardParentSkeleton />
  }

  const realSavedTutors = tutors.filter((t) => isTutorSaved(t.id))
  const unreadCount = user.notifications.filter((n) => !n.read).length

  const markAllRead = () => {
    updateUser({
      notifications: user.notifications.map((n) => ({ ...n, read: true })),
    })
  }

  return (
    <div className="bg-background px-4 py-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-2">
          <h1 className="text-3xl font-bold text-foreground">
            Welcome back, {user.name}
          </h1>
          <p className="text-muted-foreground">
            Manage your bookings, saved tutors, and subscription
          </p>
        </div>

        {/* Quick Stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4 animate-fade-in-up">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <CalendarDays className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{bookings.length}</div>
                <div className="text-xs text-muted-foreground">Bookings</div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Heart className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{realSavedTutors.length}</div>
                <div className="text-xs text-muted-foreground">Saved Tutors</div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Crown className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold capitalize text-foreground">{user.activePlan}</div>
                <div className="text-xs text-muted-foreground">Active Plan</div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <ShieldCheck className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold capitalize text-foreground">
                  {user.verificationStatus === "approved"
                    ? "Yes"
                    : user.verificationStatus === "pending"
                      ? "Pending"
                      : "No"}
                </div>
                <div className="text-xs text-muted-foreground">Verified</div>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Completion */}
        <div className="mb-8 rounded-2xl border border-border bg-card p-5 shadow-sm animate-fade-in-up animation-delay-100">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">Profile Completion</span>
            <span className="text-sm font-semibold text-primary">{user.profileCompletion}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
              style={{ width: `${user.profileCompletion}%` }}
            />
          </div>
          {user.profileCompletion < 100 && (
            <p className="mt-2 text-xs text-muted-foreground">
              Complete your profile to get better tutor recommendations.{" "}
              <Link href="/profile" className="font-medium text-primary hover:underline">
                Complete now
              </Link>
            </p>
          )}
        </div>

        {/* Quick Actions */}
        <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4 animate-fade-in-up animation-delay-200">
          <Link
            href="/#tutors"
            className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-4 text-center shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
          >
            <Search className="h-5 w-5 text-primary" />
            <span className="text-xs font-medium text-foreground">Find Tutors</span>
          </Link>
          <Link
            href="/profile"
            className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-4 text-center shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
          >
            <User className="h-5 w-5 text-primary" />
            <span className="text-xs font-medium text-foreground">My Profile</span>
          </Link>
          <Link
            href="/contact"
            className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-4 text-center shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
          >
            <Zap className="h-5 w-5 text-primary" />
            <span className="text-xs font-medium text-foreground">Support</span>
          </Link>
          <Link
            href="/contact"
            className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-4 text-center shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
          >
            <Settings className="h-5 w-5 text-primary" />
            <span className="text-xs font-medium text-foreground">Get Help</span>
          </Link>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8 flex gap-1 overflow-x-auto scrollbar-hide rounded-2xl border border-border bg-card p-1.5 shadow-sm">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
                {tab.id === "notifications" && unreadCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-primary-foreground">
                    {unreadCount}
                  </span>
                )}
                {tab.id === "bookings" && bookings.length > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20 text-[10px] font-bold text-primary">
                    {bookings.length}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="animate-fade-in">
            {/* Profile Card */}
            <div className="mb-8 rounded-2xl border border-border bg-card p-6 shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 overflow-hidden">
                    {user.profilePhoto ? (
                      <img
                        src={user.profilePhoto}
                        alt={`${user.name} profile`}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <User className="h-7 w-7 text-primary" />
                    )}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-foreground">{user.name}</h2>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                    {user.city && (
                      <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5" />
                        {user.city}
                      </div>
                    )}
                  </div>
                </div>
                <Link
                  href="/profile"
                  className="hidden items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80 sm:inline-flex"
                >
                  View Profile
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Saved Tutors */}
            <div className="mb-8">
              <div className="mb-4 flex items-center gap-2">
                <Heart className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-bold text-foreground">Saved Tutors</h2>
              </div>
              {realSavedTutors.length === 0 ? (
                <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
                  <Heart className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
                  <p className="text-sm font-medium text-foreground">No saved tutors yet</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Tap the heart icon on tutor cards to save them here.
                  </p>
                  <Link
                    href="/"
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90"
                  >
                    <Search className="h-4 w-4" />
                    Browse Tutors
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {realSavedTutors.map((tutor) => (
                    <Link
                      key={tutor.id}
                      href={`/tutor/${tutor.id}`}
                      className="flex gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
                    >
                      <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl bg-muted">
                        <TutorAvatar src={tutor.image} name={tutor.name} size={64} />
                      </div>
                      <div className="flex flex-col gap-1">
                        <h3 className="font-semibold text-foreground">{tutor.name}</h3>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          {tutor.rating}
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {tutor.subjects.map((s) => (
                            <span
                              key={s}
                              className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {tutor.experience}
                          </span>
                          <span className="flex items-center gap-1">
                            <IndianRupee className="h-3 w-3" />
                            {tutor.fees}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Bookings Preview */}
            {bookings.length > 0 && (
              <div className="mb-8">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-5 w-5 text-primary" />
                    <h2 className="text-xl font-bold text-foreground">Recent Bookings</h2>
                  </div>
                  <button
                    onClick={() => setActiveTab("bookings")}
                    className="text-sm font-medium text-primary transition-colors hover:text-primary/80"
                  >
                    View All
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {bookings.slice(-2).reverse().map((booking) => (
                    <div
                      key={booking.id}
                      className="flex gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm"
                    >
                      <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl bg-muted">
                        <TutorAvatar src={booking.tutorImage} name={booking.tutorName} size={48} />
                      </div>
                      <div className="flex flex-1 flex-col gap-1">
                        <h3 className="text-sm font-semibold text-foreground">{booking.tutorName}</h3>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <CalendarDays className="h-3 w-3" />
                            {new Date(booking.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {booking.time}
                          </span>
                          <span className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                            booking.mode === "online"
                              ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                              : "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                          }`}>
                            <Monitor className="h-3 w-3" />
                            {booking.mode === "online" ? "Online" : "Offline"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Logout */}
            <button
              onClick={logout}
              className="inline-flex items-center gap-2 rounded-xl border border-destructive/30 px-6 py-2.5 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === "bookings" && (
          <div className="animate-fade-in">
            <div className="mb-4 flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold text-foreground">My Bookings</h2>
            </div>

            {bookings.length === 0 ? (
              <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
                <CalendarDays className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
                <p className="text-sm font-medium text-foreground">No bookings yet</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Book a session with a tutor to see it here.
                </p>
                <Link
                  href="/"
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90"
                >
                  <Search className="h-4 w-4" />
                  Browse Tutors
                </Link>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {[...bookings].reverse().map((booking) => {
                  const bookingDate = new Date(booking.date)
                  const isPast = bookingDate < new Date()
                  return (
                    <div
                      key={booking.id}
                      className={`rounded-2xl border bg-card p-5 shadow-sm ${
                        isPast ? "border-border opacity-70" : "border-primary/20"
                      }`}
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
                        <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl bg-muted">
                          <TutorAvatar src={booking.tutorImage} name={booking.tutorName} size={56} />
                        </div>
                        <div className="flex flex-1 flex-col gap-2">
                          <div className="flex items-center justify-between">
                            <h3 className="text-base font-bold text-foreground">{booking.tutorName}</h3>
                            <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                              isPast
                                ? "bg-muted text-muted-foreground"
                                : "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                            }`}>
                              {isPast ? "Completed" : "Upcoming"}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {booking.subjects.map((s) => (
                              <span key={s} className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                                {s}
                              </span>
                            ))}
                          </div>
                          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1.5">
                              <CalendarDays className="h-3.5 w-3.5" />
                              {bookingDate.toLocaleDateString("en-IN", {
                                weekday: "short",
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Clock className="h-3.5 w-3.5" />
                              {booking.time}
                            </span>
                            <span className={`flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ${
                              booking.mode === "online"
                                ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                                : "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                            }`}>
                              <Monitor className="h-3 w-3" />
                              {booking.mode === "online" ? "Online" : "Offline"}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              Student: {booking.studentName}
                            </span>
                            <span className="flex items-center gap-1">
                              <IndianRupee className="h-3 w-3" />
                              {booking.fees}
                            </span>
                          </div>
                          {booking.notes && (
                            <p className="text-xs text-muted-foreground/80">
                              Note: {booking.notes}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {/* Premium Tab */}
        {activeTab === "premium" && (
          <div className="animate-fade-in">
            <PremiumSection />
          </div>
        )}

        {/* Notifications Tab */}
        {activeTab === "notifications" && (
          <div className="animate-fade-in">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-foreground">Notifications</h2>
              {unreadCount > 0 && (
                <button
                  onClick={markAllRead}
                  className="text-sm font-medium text-primary transition-colors hover:text-primary/80"
                >
                  Mark all as read
                </button>
              )}
            </div>
            <div className="flex flex-col gap-3">
              {user.notifications.length === 0 ? (
                <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
                  <Bell className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">No notifications yet</p>
                </div>
              ) : (
                user.notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`rounded-2xl border bg-card p-5 shadow-sm transition-all ${
                      notif.read ? "border-border" : "border-primary/30 bg-primary/5"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          notif.type === "success"
                            ? "bg-green-100 dark:bg-green-900/30"
                            : notif.type === "warning"
                              ? "bg-amber-100 dark:bg-amber-900/30"
                              : "bg-primary/10"
                        }`}
                      >
                        {notif.type === "success" ? (
                          <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                        ) : (
                          <Bell className="h-4 w-4 text-primary" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-foreground">{notif.title}</h4>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{notif.message}</p>
                        <p className="mt-1 text-[10px] text-muted-foreground/60">
                          {new Date(notif.date).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                      {!notif.read && (
                        <div className="h-2 w-2 shrink-0 rounded-full bg-primary" />
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
