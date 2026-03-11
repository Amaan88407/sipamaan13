"use client"

import { useState, Suspense } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { Eye, EyeOff, GraduationCap, Loader2, ShieldCheck } from "lucide-react"
import { toast } from "sonner"

function LoginParentContent() {
  const { loginExisting } = useAuth()
  const searchParams = useSearchParams()
  const redirectTo = searchParams.get("redirect") || undefined
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [touched, setTouched] = useState<{ email?: boolean; password?: boolean }>({})

  function validate() {
    const errs: { email?: string; password?: string } = {}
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

  const isValid = !validate().email && !validate().password

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    setTouched({ email: true, password: true })
    if (errs.email || errs.password) return

    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    toast.success("Welcome back!", {
      description: "Redirecting...",
    })
    loginExisting(
      { name: "Parent User", email, phone: "", city: "", role: "parent" },
      redirectTo
    )
    setLoading(false)
  }

  const signupHref = redirectTo
    ? `/signup-parent?redirect=${encodeURIComponent(redirectTo)}`
    : "/signup-parent"

  return (
    <div className="flex min-h-[calc(100vh-60px)] items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md animate-fade-in-up">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-md sm:p-8">
          <div className="mb-6 flex flex-col items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-foreground md:text-2xl">Client Login</h1>
            <p className="text-sm text-muted-foreground">
              Welcome back! Log in to your account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (touched.email) setErrors((prev) => ({ ...prev, email: undefined }))
                }}
                onBlur={() => {
                  setTouched((prev) => ({ ...prev, email: true }))
                  setErrors((prev) => ({ ...prev, ...validate() }))
                }}
                placeholder="Enter your email"
                className={`rounded-xl border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:ring-2 ${
                  touched.email && errors.email
                    ? "border-destructive focus:border-destructive focus:ring-destructive/20"
                    : "border-input focus:border-primary focus:ring-ring/20"
                }`}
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
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (touched.password)
                      setErrors((prev) => ({ ...prev, password: undefined }))
                  }}
                  onBlur={() => {
                    setTouched((prev) => ({ ...prev, password: true }))
                    setErrors((prev) => ({ ...prev, ...validate() }))
                  }}
                  placeholder="Enter your password"
                  className={`w-full rounded-xl border bg-background px-4 py-2.5 pr-10 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:ring-2 ${
                    touched.password && errors.password
                      ? "border-destructive focus:border-destructive focus:ring-destructive/20"
                      : "border-input focus:border-primary focus:ring-ring/20"
                  }`}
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

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded border-input accent-primary"
                />
                Remember me
              </label>
              <Link
                href="/forgot-password"
                className="text-sm font-medium text-primary transition-colors hover:text-primary/80 hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={!isValid || loading}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-md active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {loading ? "Logging in..." : "Log In"}
            </button>
          </form>

          <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Your data is encrypted and secure</span>
          </div>

          <div className="mt-4 flex flex-col items-center gap-2 text-sm">
            <p className="text-muted-foreground">
              {"Don't have an account? "}
              <Link
                href={signupHref}
                className="font-medium text-primary transition-colors hover:text-primary/80 hover:underline"
              >
                Sign Up
              </Link>
            </p>
            <p className="text-muted-foreground">
              Are you a provider?{" "}
              <Link
                href="/login-teacher"
                className="font-medium text-primary transition-colors hover:text-primary/80 hover:underline"
              >
                Login as Provider
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function LoginParentPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[calc(100vh-60px)] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      }
    >
      <LoginParentContent />
    </Suspense>
  )
}
