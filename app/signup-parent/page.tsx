"use client"

import { useState, Suspense } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { Eye, EyeOff, GraduationCap, Loader2, ShieldCheck } from "lucide-react"
import { CityDropdown } from "@/components/city-dropdown"
import { toast } from "sonner"

interface FormErrors {
  name?: string
  phone?: string
  city?: string
  email?: string
  password?: string
}

function SignupParentContent() {
  const { login } = useAuth()
  const searchParams = useSearchParams()
  const redirectTo = searchParams.get("redirect") || undefined
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [city, setCity] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  function validate(): FormErrors {
    const errs: FormErrors = {}
    if (!name.trim()) errs.name = "Full name is required"
    if (!phone.trim()) {
      errs.phone = "Phone number is required"
    } else if (!/^\d{10}$/.test(phone.replace(/\s/g, ""))) {
      errs.phone = "Enter a valid 10-digit phone number"
    }
    if (!city) errs.city = "City is required"
    if (!email.trim()) {
      errs.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "Enter a valid email address"
    }
    if (!password) {
      errs.password = "Password is required"
    } else if (password.length < 8) {
      errs.password = "Password must be at least 8 characters"
    }
    return errs
  }

  const errsNow = validate()
  const isValid = Object.keys(errsNow).length === 0

  function handleBlur(field: string) {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors((prev) => ({ ...prev, [field]: validate()[field as keyof FormErrors] }))
  }

  function clearError(field: string) {
    if (touched[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    setTouched({ name: true, phone: true, city: true, email: true, password: true })
    if (Object.keys(errs).length > 0) return

    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    toast.success("Account created successfully!", {
      description: "Welcome to EduNova. Redirecting to your dashboard...",
    })
    login({ name, email, phone, city, role: "parent" }, redirectTo)

    // Fire-and-forget server-side stats event (does not block UI)
    fetch("/api/events/parent-signed-up", {
      method: "POST",
    }).catch(() => {
      // Swallow errors – stats are non-critical for user flow
    })

    setLoading(false)
  }

  const inputClass = (field: string) =>
    `rounded-xl border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:ring-2 ${
      touched[field] && errors[field as keyof FormErrors]
        ? "border-destructive focus:border-destructive focus:ring-destructive/20"
        : "border-input focus:border-primary focus:ring-ring/20"
    }`

  return (
    <div className="flex min-h-[calc(100vh-60px)] items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md animate-fade-in-up">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-md sm:p-8">
          <div className="mb-6 flex flex-col items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-foreground md:text-2xl">
              Create Client Account
            </h1>
            <p className="text-sm text-muted-foreground">
              Find and book skilled people for lessons or services near you
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Full Name */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-sm font-medium text-foreground">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => { setName(e.target.value); clearError("name") }}
                onBlur={() => handleBlur("name")}
                placeholder="Enter your full name"
                className={inputClass("name")}
              />
              {touched.name && errors.name && (
                <p className="text-xs text-destructive">{errors.name}</p>
              )}
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="phone" className="text-sm font-medium text-foreground">
                Phone Number
              </label>
              <div className="flex items-center gap-2">
                <span className="flex items-center rounded-xl border border-input bg-muted px-3 py-2.5 text-sm text-muted-foreground">
                  +91
                </span>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => { setPhone(e.target.value); clearError("phone") }}
                  onBlur={() => handleBlur("phone")}
                  placeholder="Enter phone number"
                  className={`flex-1 ${inputClass("phone")}`}
                />
              </div>
              {touched.phone && errors.phone && (
                <p className="text-xs text-destructive">{errors.phone}</p>
              )}
            </div>

            {/* City */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="city" className="text-sm font-medium text-foreground">
                City
              </label>
              <CityDropdown
                id="city"
                value={city}
                onChange={(v) => { setCity(v); clearError("city") }}
                placeholder="Select your city"
                hasError={!!touched.city && !!errors.city}
              />
              {touched.city && errors.city && (
                <p className="text-xs text-destructive">{errors.city}</p>
              )}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-medium text-foreground">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => { setEmail(e.target.value); clearError("email") }}
                onBlur={() => handleBlur("email")}
                placeholder="Enter your email"
                className={inputClass("email")}
              />
              {touched.email && errors.email && (
                <p className="text-xs text-destructive">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-sm font-medium text-foreground">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); clearError("password") }}
                  onBlur={() => handleBlur("password")}
                  placeholder="Create a password (min 8 chars)"
                  className={`w-full pr-10 ${inputClass("password")}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {touched.password && errors.password && (
                <p className="text-xs text-destructive">{errors.password}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={!isValid || loading}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-md active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Your data is encrypted and secure</span>
          </div>

          <div className="mt-4 flex flex-col items-center gap-2 text-sm">
            <p className="text-muted-foreground">
              Already have an account?{" "}
              <Link
                href={redirectTo ? `/login-parent?redirect=${encodeURIComponent(redirectTo)}` : "/login-parent"}
                className="font-medium text-primary transition-colors hover:text-primary/80 hover:underline"
              >
                Log in
              </Link>
            </p>
            <p className="text-muted-foreground">
              Are you a provider?{" "}
              <Link
                href="/signup-teacher"
                className="font-medium text-primary transition-colors hover:text-primary/80 hover:underline"
              >
                Sign up as Provider
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function SignupParentPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[calc(100vh-60px)] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      }
    >
      <SignupParentContent />
    </Suspense>
  )
}
