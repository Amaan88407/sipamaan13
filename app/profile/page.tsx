"use client"

import { useAuth } from "@/context/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState, useRef } from "react"
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Shield,
  Edit3,
  Save,
  CheckCircle2,
  Camera,
  ArrowLeft,
} from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"
import { ProfileSkeleton } from "@/components/skeletons/profile-skeleton"

export default function ProfilePage() {
  const { user, isLoggedIn, updateUser } = useAuth()
  const router = useRouter()
  const [editing, setEditing] = useState(false)
  const [saved, setSaved] = useState(false)

  const photoInputRef = useRef<HTMLInputElement>(null)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [city, setCity] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onloadend = () => {
      const base64 = reader.result as string
      updateUser({ profilePhoto: base64 })
      toast.success("Profile photo updated!")
    }
    reader.readAsDataURL(file)
  }

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login-parent")
    }
  }, [isLoggedIn, router])

  useEffect(() => {
    if (user) {
      setName(user.name)
      setEmail(user.email)
      setPhone(user.phone)
      setCity(user.city)
    }
  }, [user])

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
    return <ProfileSkeleton />
  }

  const handleSave = () => {
    updateUser({ name, email, phone, city })
    setEditing(false)
    setSaved(true)
    toast.success("Profile updated successfully!")
    setTimeout(() => setSaved(false), 3000)
  }

  const dashboardLink =
    user.role === "teacher" ? "/dashboard-teacher" : "/dashboard-parent"

  const joinedFormatted = new Date(user.joinedDate).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="bg-background px-4 py-10">
      <div className="mx-auto max-w-3xl">
        {/* Back Link */}
        <Link
          href={dashboardLink}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        {/* Profile Header Card */}
        <div className="mb-8 rounded-2xl border border-border bg-card p-6 shadow-md animate-fade-in-up sm:p-8">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
            {/* Avatar */}
            <div className="relative">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 ring-4 ring-primary/20">
                {user.profilePhoto ? (
                  <img
                    src={user.profilePhoto}
                    alt={`${user.name} profile`}
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : (
                  <User className="h-12 w-12 text-primary" />
                )}
              </div>
              <input
                ref={photoInputRef}
                type="file"
                accept=".jpg,.jpeg,.png"
                className="hidden"
                onChange={handlePhotoUpload}
              />
              <button
                onClick={() => photoInputRef.current?.click()}
                className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md transition-transform hover:scale-110"
                aria-label="Change profile photo"
                type="button"
              >
                <Camera className="h-4 w-4" />
              </button>
            </div>

            {/* Info */}
            <div className="flex flex-1 flex-col gap-2 text-center sm:text-left">
              <h1 className="text-2xl font-bold text-foreground">{user.name}</h1>
              <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold capitalize text-primary">
                  <User className="h-3 w-3" />
                  {user.role}
                </span>
                {user.isVerified ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-900/30 dark:text-green-400">
                    <Shield className="h-3 w-3" />
                    Verified
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                    <Shield className="h-3 w-3" />
                    {user.verificationStatus === "pending" ? "Pending" : "Unverified"}
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                Member since {joinedFormatted}
              </p>
            </div>

            {/* Edit Button */}
            <button
              onClick={() => setEditing(!editing)}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all active:scale-[0.98] ${
                editing
                  ? "border border-border bg-card text-foreground hover:bg-accent"
                  : "bg-primary text-primary-foreground hover:bg-primary/90"
              }`}
            >
              <Edit3 className="h-4 w-4" />
              {editing ? "Cancel" : "Edit Profile"}
            </button>
          </div>
        </div>

        {/* Success message */}
        {saved && (
          <div className="mb-6 flex items-center gap-2 rounded-2xl border border-green-200 bg-green-50 px-5 py-4 text-sm font-medium text-green-700 shadow-sm animate-fade-in dark:border-green-800/40 dark:bg-green-950/20 dark:text-green-400">
            <CheckCircle2 className="h-5 w-5" />
            Profile updated successfully!
          </div>
        )}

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
        </div>

        {/* Profile Details */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-md animate-fade-in-up animation-delay-200 sm:p-8">
          <h2 className="mb-6 text-lg font-bold text-foreground">Personal Information</h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                <User className="h-4 w-4 text-primary" />
                Full Name
              </label>
              {editing ? (
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/20"
                />
              ) : (
                <p className="rounded-xl bg-muted/50 px-4 py-2.5 text-sm text-foreground">{user.name}</p>
              )}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Mail className="h-4 w-4 text-primary" />
                Email Address
              </label>
              {editing ? (
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/20"
                />
              ) : (
                <p className="rounded-xl bg-muted/50 px-4 py-2.5 text-sm text-foreground">{user.email}</p>
              )}
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-1.5">
              <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Phone className="h-4 w-4 text-primary" />
                Phone Number
              </label>
              {editing ? (
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/20"
                />
              ) : (
                <p className="rounded-xl bg-muted/50 px-4 py-2.5 text-sm text-foreground">
                  {user.phone ? `+91 ${user.phone}` : "Not provided"}
                </p>
              )}
            </div>

            {/* City */}
            <div className="flex flex-col gap-1.5">
              <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                City
              </label>
              {editing ? (
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/20"
                />
              ) : (
                <p className="rounded-xl bg-muted/50 px-4 py-2.5 text-sm text-foreground">
                  {user.city || "Not provided"}
                </p>
              )}
            </div>

            {/* Role */}
            <div className="flex flex-col gap-1.5">
              <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Shield className="h-4 w-4 text-primary" />
                Role
              </label>
              <p className="rounded-xl bg-muted/50 px-4 py-2.5 text-sm capitalize text-foreground">{user.role}</p>
            </div>

            {/* Joined Date */}
            <div className="flex flex-col gap-1.5">
              <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Calendar className="h-4 w-4 text-primary" />
                Joined Date
              </label>
              <p className="rounded-xl bg-muted/50 px-4 py-2.5 text-sm text-foreground">{joinedFormatted}</p>
            </div>
          </div>

          {/* Save button */}
          {editing && (
            <button
              onClick={handleSave}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98]"
            >
              <Save className="h-4 w-4" />
              Save Changes
            </button>
          )}
        </div>

        {/* Account Details */}
        <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-md animate-fade-in-up animation-delay-300 sm:p-8">
          <h2 className="mb-6 text-lg font-bold text-foreground">Account Details</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-border bg-background p-5 text-center">
              <div className="text-2xl font-bold text-primary">{user.totalViews}</div>
              <div className="mt-1 text-xs text-muted-foreground">Total Views</div>
            </div>
            <div className="rounded-2xl border border-border bg-background p-5 text-center">
              <div className="text-2xl font-bold capitalize text-primary">{user.activePlan}</div>
              <div className="mt-1 text-xs text-muted-foreground">Active Plan</div>
            </div>
            <div className="rounded-2xl border border-border bg-background p-5 text-center">
              <div className="text-2xl font-bold capitalize text-primary">
                {user.verificationStatus === "approved" ? "Verified" : user.verificationStatus}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">Verification</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
