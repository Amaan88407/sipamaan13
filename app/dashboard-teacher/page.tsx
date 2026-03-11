"use client"

import { useAuth } from "@/context/auth-context"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useEffect, useState } from "react"
import {
  User,
  MapPin,
  Clock,
  IndianRupee,
  CheckCircle2,
  LogOut,
  BookOpen,
  GraduationCap,
  Monitor,
  FileText,
  Save,
  Sparkles,
  ShieldCheck,
  LayoutDashboard,
  AlertTriangle,
  Bell,
  Eye,
  Crown,
  Search,
  ArrowRight,
  Zap,
  Settings,
} from "lucide-react"
import { FeaturedPlans } from "@/components/dashboard/featured-plans"
import { VerificationSection } from "@/components/dashboard/verification-section"

type TabId = "profile" | "featured" | "verification" | "notifications"

const tabs: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: "profile", label: "Profile", icon: LayoutDashboard },
  { id: "featured", label: "Featured Plans", icon: Sparkles },
  { id: "verification", label: "Get Verified", icon: ShieldCheck },
  { id: "notifications", label: "Notifications", icon: Bell },
]

export default function DashboardTeacherPage() {
  const { user, isLoggedIn, logout, updateUser } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<TabId>("profile")

  const [subjects, setSubjects] = useState(user?.teacherSubjects?.join(", ") || "Mathematics, Physics")
  const [classesInput, setClassesInput] = useState(user?.teacherClasses?.join(", ") || "Class 9-10, Class 11-12")
  const [teachingMode, setTeachingMode] = useState(user?.teachingMode || "both")
  const [experience, setExperience] = useState(user?.teacherExperience || "5")
  const [fees, setFees] = useState(user?.teacherFees || "800")
  const [description, setDescription] = useState(
    user?.teacherDescription ||
    "Experienced educator passionate about making complex concepts simple and accessible. Specializing in board exam preparation and competitive test coaching."
  )
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login-teacher")
    }
  }, [isLoggedIn, router])

  if (!isLoggedIn || !user) {
    return null
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    updateUser({
      teacherSubjects: subjects.split(",").map((s) => s.trim()).filter(Boolean),
      teacherClasses: classesInput.split(",").map((s) => s.trim()).filter(Boolean),
      teachingMode,
      teacherExperience: experience,
      teacherFees: fees,
      teacherDescription: description,
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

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
          <h1 className="text-3xl font-bold text-foreground">Teacher Dashboard</h1>
          <p className="text-muted-foreground">
            Manage your profile, featured plans, and verification
          </p>
        </div>

        {/* Quick Stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4 animate-fade-in-up">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Eye className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{user.totalViews || 24}</div>
                <div className="text-xs text-muted-foreground">Profile Views</div>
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
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Bell className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">{unreadCount}</div>
                <div className="text-xs text-muted-foreground">Notifications</div>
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
            <span className="text-xs font-medium text-foreground">My Profile</span>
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
            href="/contact"
            className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-4 text-center shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
          >
            <Settings className="h-5 w-5 text-primary" />
            <span className="text-xs font-medium text-foreground">Get Help</span>
          </Link>
        </div>

        {/* Verification Warning Banner */}
        {!user.isVerified && (
          <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between dark:border-amber-500/30 dark:bg-amber-950/20">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-900/40">
                <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">
                  Your profile is not verified
                </p>
                <p className="text-xs text-amber-700/80 dark:text-amber-400/70">
                  Verified teachers get higher visibility and more student inquiries.
                </p>
              </div>
            </div>
            <Link
              href="/verify-account"
              className="inline-flex w-fit items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <ShieldCheck className="h-4 w-4" />
              Get Verified
            </Link>
          </div>
        )}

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
              </button>
            )
          })}
        </div>

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 animate-fade-in">
            {/* Profile Summary Card */}
            <div className="lg:col-span-1">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-md">
                <div className="flex flex-col items-center gap-4 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 overflow-hidden">
                    {user.profilePhoto ? (
                      <img
                        src={user.profilePhoto}
                        alt={`${user.name} profile`}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <User className="h-10 w-10 text-primary" />
                    )}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">{user.name}</h2>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-900/30 dark:text-green-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Active
                  </span>

                  <div className="w-full border-t border-border pt-4">
                    <div className="flex flex-col gap-3">
                      {user.city && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4 text-primary" />
                          {user.city}
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 text-primary" />
                        {experience} years experience
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <IndianRupee className="h-4 w-4 text-primary" />
                        {fees}/hr
                      </div>
                    </div>
                  </div>

                  <Link
                    href="/profile"
                    className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80"
                  >
                    View Full Profile
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-border bg-card p-4 text-center shadow-sm">
                  <div className="text-2xl font-bold text-primary">{user.totalViews || 24}</div>
                  <div className="text-xs text-muted-foreground">Profile Views</div>
                </div>
                <div className="rounded-2xl border border-border bg-card p-4 text-center shadow-sm">
                  <div className="text-2xl font-bold text-primary">8</div>
                  <div className="text-xs text-muted-foreground">Inquiries</div>
                </div>
              </div>
            </div>

            {/* Editable Form */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-md">
                <h2 className="mb-6 text-xl font-bold text-foreground">
                  Edit Your Profile
                </h2>

                <form onSubmit={handleSave} className="flex flex-col gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                      <BookOpen className="h-4 w-4 text-primary" />
                      Subjects
                    </label>
                    <input
                      type="text"
                      value={subjects}
                      onChange={(e) => setSubjects(e.target.value)}
                      placeholder="e.g. Mathematics, Physics"
                      className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/20"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                      <GraduationCap className="h-4 w-4 text-primary" />
                      Classes
                    </label>
                    <input
                      type="text"
                      value={classesInput}
                      onChange={(e) => setClassesInput(e.target.value)}
                      placeholder="e.g. Class 9-10, Class 11-12"
                      className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/20"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                      <Monitor className="h-4 w-4 text-primary" />
                      Teaching Mode
                    </label>
                    <select
                      value={teachingMode}
                      onChange={(e) => setTeachingMode(e.target.value)}
                      className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/20"
                    >
                      <option value="online">Online</option>
                      <option value="offline">Offline</option>
                      <option value="both">Both</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                        <Clock className="h-4 w-4 text-primary" />
                        Experience (years)
                      </label>
                      <input
                        type="number"
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        min="0"
                        className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/20"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                        <IndianRupee className="h-4 w-4 text-primary" />
                        Fees (per hour)
                      </label>
                      <input
                        type="number"
                        value={fees}
                        onChange={(e) => setFees(e.target.value)}
                        min="0"
                        className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/20"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                      <FileText className="h-4 w-4 text-primary" />
                      Description
                    </label>
                    <textarea
                      rows={4}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Tell parents about your teaching style..."
                      className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/20"
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      <Save className="h-4 w-4" />
                      Save Changes
                    </button>
                    {saved && (
                      <span className="flex items-center gap-1 text-sm font-medium text-green-600 dark:text-green-400">
                        <CheckCircle2 className="h-4 w-4" />
                        Changes saved!
                      </span>
                    )}
                  </div>
                </form>
              </div>

              {/* Logout */}
              <div className="mt-6">
                <button
                  onClick={logout}
                  className="inline-flex items-center gap-2 rounded-xl border border-destructive/30 px-6 py-2.5 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Featured Plans Tab */}
        {activeTab === "featured" && (
          <div className="animate-fade-in">
            <FeaturedPlans />
          </div>
        )}

        {/* Verification Tab */}
        {activeTab === "verification" && (
          <div className="animate-fade-in">
            <VerificationSection />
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
