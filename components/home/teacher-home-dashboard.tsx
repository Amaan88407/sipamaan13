"use client"

import Link from "next/link"
import { useAuth } from "@/context/auth-context"
import {
  Eye,
  Crown,
  ShieldCheck,
  Users,
  TrendingUp,
  MessageSquare,
  User,
  Zap,
  Settings,
  ArrowRight,
  AlertTriangle,
  BarChart3,
  Calendar,
} from "lucide-react"

const dummyEnquiries = [
  {
    id: 1,
    name: "Rahul M.",
    subject: "Mathematics",
    date: "2 hours ago",
    message: "Looking for JEE coaching for my son in Class 11.",
  },
  {
    id: 2,
    name: "Priya K.",
    subject: "Physics",
    date: "5 hours ago",
    message: "Need help with board exam preparation for Class 12.",
  },
  {
    id: 3,
    name: "Amit S.",
    subject: "Chemistry",
    date: "1 day ago",
    message: "Interested in NEET coaching. Can we schedule a demo?",
  },
  {
    id: 4,
    name: "Sneha R.",
    subject: "Mathematics",
    date: "2 days ago",
    message: "My daughter needs help with Calculus. Available on weekends?",
  },
]

const dummyWeeklyViews = [
  { day: "Mon", views: 12 },
  { day: "Tue", views: 18 },
  { day: "Wed", views: 8 },
  { day: "Thu", views: 22 },
  { day: "Fri", views: 15 },
  { day: "Sat", views: 28 },
  { day: "Sun", views: 20 },
]

export function TeacherHomeDashboard() {
  const { user } = useAuth()

  if (!user) return null

  const isVerified = user.verificationStatus === "approved"
  const maxViews = Math.max(...dummyWeeklyViews.map((d) => d.views))

  return (
    <div className="bg-background px-4 py-10">
      <div className="mx-auto max-w-6xl">
        {/* Welcome Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground">
            Welcome back, {user.name.split(" ")[0]}
          </h1>
          <p className="mt-1 text-muted-foreground">
            {"Here's an overview of your teaching profile and activity."}
          </p>
        </div>

        {/* Verification Warning */}
        {!isVerified && (
          <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between dark:border-amber-500/30 dark:bg-amber-950/20 animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-900/40">
                <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">
                  Your profile is not verified yet
                </p>
                <p className="text-xs text-amber-700/80 dark:text-amber-400/70">
                  Verified teachers get 3x more student inquiries and higher visibility.
                </p>
              </div>
            </div>
            <Link
              href="/teacher/get-verified"
              className="inline-flex w-fit items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <ShieldCheck className="h-4 w-4" />
              Get Verified
            </Link>
          </div>
        )}

        {/* Stats Cards */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4 animate-fade-in-up">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Eye className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{user.totalViews || 124}</div>
                <div className="text-xs text-muted-foreground">Profile Views</div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <MessageSquare className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">12</div>
                <div className="text-xs text-muted-foreground">Enquiries</div>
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
                  {isVerified ? "Verified" : user.verificationStatus === "pending" ? "Pending" : "No"}
                </div>
                <div className="text-xs text-muted-foreground">Verification</div>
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
                <div className="text-xs text-muted-foreground">Current Plan</div>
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
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
              style={{ width: `${user.profileCompletion}%` }}
            />
          </div>
          {user.profileCompletion < 100 && (
            <p className="mt-2 text-xs text-muted-foreground">
              Complete your profile to attract more students.{" "}
              <Link href="/profile" className="font-medium text-primary hover:underline">
                Complete now
              </Link>
            </p>
          )}
        </div>

        {/* Quick Actions */}
        <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4 animate-fade-in-up animation-delay-200">
          <Link
            href="/profile"
            className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-4 text-center shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
          >
            <User className="h-5 w-5 text-primary" />
            <span className="text-xs font-medium text-foreground">Edit Profile</span>
          </Link>
          <Link
            href="/teacher/get-verified"
            className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-4 text-center shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
          >
            <ShieldCheck className="h-5 w-5 text-primary" />
            <span className="text-xs font-medium text-foreground">Get Verified</span>
          </Link>
          <Link
            href="/pricing"
            className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-4 text-center shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
          >
            <Zap className="h-5 w-5 text-primary" />
            <span className="text-xs font-medium text-foreground">Upgrade Plan</span>
          </Link>
          <Link
            href="/tutor/1"
            className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-4 text-center shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
          >
            <Eye className="h-5 w-5 text-primary" />
            <span className="text-xs font-medium text-foreground">View Public Profile</span>
          </Link>
        </div>

        {/* Two Column Layout: Analytics + Enquiries */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Weekly Profile Views Chart */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm animate-fade-in-up animation-delay-300">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                <h2 className="text-lg font-bold text-foreground">Profile Views</h2>
              </div>
              <span className="rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                This Week
              </span>
            </div>
            <div className="flex items-end gap-2">
              {dummyWeeklyViews.map((item) => (
                <div key={item.day} className="flex flex-1 flex-col items-center gap-1.5">
                  <span className="text-[10px] font-medium text-muted-foreground">{item.views}</span>
                  <div
                    className="w-full rounded-t-lg bg-primary/20 transition-all hover:bg-primary/40"
                    style={{ height: `${(item.views / maxViews) * 120}px` }}
                  />
                  <span className="text-[10px] font-medium text-muted-foreground">{item.day}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-muted/50 p-3">
              <TrendingUp className="h-4 w-4 text-primary" />
              <span className="text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">+18%</span> more views than last week
              </span>
            </div>
          </div>

          {/* Recent Student Enquiries */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm animate-fade-in-up animation-delay-300">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <h2 className="text-lg font-bold text-foreground">Student Enquiries</h2>
              </div>
              <Link
                href="/dashboard-teacher"
                className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                View all
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              {dummyEnquiries.map((enquiry) => (
                <div
                  key={enquiry.id}
                  className="flex items-start gap-3 rounded-xl border border-border bg-muted/30 p-3.5 transition-colors hover:bg-muted/50"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <User className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-foreground">{enquiry.name}</span>
                      <span className="shrink-0 text-[10px] text-muted-foreground">{enquiry.date}</span>
                    </div>
                    <span className="mt-0.5 inline-block rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                      {enquiry.subject}
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground truncate">
                      {enquiry.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upgrade CTA for free plan */}
        {user.activePlan === "free" && (
          <div className="mt-8 rounded-2xl border border-primary/20 bg-primary/5 p-6 text-center shadow-sm animate-fade-in-up animation-delay-400">
            <Crown className="mx-auto mb-3 h-8 w-8 text-primary" />
            <h3 className="mb-1 text-lg font-bold text-foreground">Upgrade Your Listing</h3>
            <p className="mb-4 text-sm text-muted-foreground">
              Get featured on the homepage, rank higher in search results, and attract more students.
            </p>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98]"
            >
              <Zap className="h-4 w-4" />
              View Plans
            </Link>
          </div>
        )}

        {/* Upcoming Sessions (dummy) */}
        <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-sm animate-fade-in-up animation-delay-400">
          <div className="mb-4 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-bold text-foreground">Upcoming Sessions</h2>
          </div>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Calendar className="mb-3 h-10 w-10 text-muted-foreground/40" />
            <p className="text-sm font-medium text-muted-foreground">No upcoming sessions</p>
            <p className="mt-1 text-xs text-muted-foreground/70">
              Sessions booked by parents will appear here.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
