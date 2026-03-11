"use client"

import { useAuth } from "@/context/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState, useCallback } from "react"
import Link from "next/link"
import {
  ShieldCheck,
  Upload,
  FileText,
  ImageIcon,
  Video,
  MapPin,
  X,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Loader2,
} from "lucide-react"

interface UploadField {
  id: string
  label: string
  description: string
  required: boolean
  acceptedFormats: string[]
  acceptAttr: string
  icon: React.ElementType
}

const uploadFields: UploadField[] = [
  {
    id: "government-id",
    label: "Government ID",
    description: "Aadhar Card, PAN Card, or Passport",
    required: true,
    acceptedFormats: ["PDF", "JPG", "PNG"],
    acceptAttr: ".pdf,.jpg,.jpeg,.png",
    icon: FileText,
  },
  {
    id: "educational-certificates",
    label: "Educational Certificates",
    description: "Degree, diploma, or relevant qualification certificates",
    required: true,
    acceptedFormats: ["PDF", "JPG", "PNG"],
    acceptAttr: ".pdf,.jpg,.jpeg,.png",
    icon: FileText,
  },
  {
    id: "teaching-experience",
    label: "Teaching Experience Proof",
    description: "Experience letter, recommendation, or employment proof",
    required: false,
    acceptedFormats: ["PDF", "JPG", "PNG"],
    acceptAttr: ".pdf,.jpg,.jpeg,.png",
    icon: FileText,
  },
  {
    id: "profile-photo",
    label: "Profile Photo",
    description: "A clear, professional headshot photo",
    required: true,
    acceptedFormats: ["JPG", "PNG"],
    acceptAttr: ".jpg,.jpeg,.png",
    icon: ImageIcon,
  },
  {
    id: "demo-video",
    label: "Short Demo Class Video",
    description: "A 2-5 minute demo of your teaching style",
    required: false,
    acceptedFormats: ["MP4"],
    acceptAttr: ".mp4",
    icon: Video,
  },
  {
    id: "address-proof",
    label: "Address Proof",
    description: "Utility bill, bank statement, or rental agreement",
    required: true,
    acceptedFormats: ["PDF", "JPG", "PNG"],
    acceptAttr: ".pdf,.jpg,.jpeg,.png",
    icon: MapPin,
  },
]

interface FileInfo {
  name: string
  size: string
  type: string
}

export default function GetVerifiedPage() {
  const { user, isLoggedIn, submitVerification } = useAuth()
  const router = useRouter()
  const [files, setFiles] = useState<Record<string, FileInfo>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login-teacher")
    }
  }, [isLoggedIn, router])

  const formatSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
    return (bytes / (1024 * 1024)).toFixed(1) + " MB"
  }

  const handleFileChange = useCallback(
    (fieldId: string, e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) {
        setFiles((prev) => ({
          ...prev,
          [fieldId]: {
            name: file.name,
            size: formatSize(file.size),
            type: file.type,
          },
        }))
        setErrors((prev) => {
          const next = { ...prev }
          delete next[fieldId]
          return next
        })
      }
    },
    []
  )

  const removeFile = useCallback((fieldId: string) => {
    setFiles((prev) => {
      const next = { ...prev }
      delete next[fieldId]
      return next
    })
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const newErrors: Record<string, string> = {}
    uploadFields.forEach((field) => {
      if (field.required && !files[field.id]) {
        newErrors[field.id] = `${field.label} is required`
      }
    })

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 1500))
    submitVerification()
    setSubmitting(false)
    setSubmitted(true)
  }

  if (!isLoggedIn || !user) {
    return null
  }

  if (submitted) {
    return (
      <div className="flex min-h-[calc(100vh-60px)] items-center justify-center bg-background px-4 py-12">
        <div className="w-full max-w-lg animate-scale-in text-center">
          <div className="rounded-2xl border border-border bg-card p-8 shadow-md">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
              <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <h1 className="mb-2 text-2xl font-bold text-foreground">
              Documents Submitted Successfully
            </h1>
            <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
              Your verification documents have been received. Our team will review them
              within 24-48 hours. You will be notified once your profile is verified.
            </p>
            <Link
              href="/dashboard-teacher"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98]"
            >
              Go to Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const requiredCount = uploadFields.filter((f) => f.required).length
  const uploadedRequired = uploadFields.filter(
    (f) => f.required && files[f.id]
  ).length

  return (
    <div className="bg-background px-4 py-10">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 animate-fade-in-up">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
              <ShieldCheck className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground md:text-3xl text-balance">
                Teacher Verification
              </h1>
              <p className="text-sm text-muted-foreground">
                Build Trust & Get More Students
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Verified teachers receive a blue badge on their profile, higher visibility in
            search results, and increased parent trust. Complete the verification below to
            unlock these benefits.
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8 rounded-2xl border border-border bg-card p-5 shadow-sm animate-fade-in-up animation-delay-100">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">
              Upload Progress
            </span>
            <span className="text-sm font-semibold text-primary">
              {uploadedRequired} / {requiredCount} required
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
              style={{
                width: `${requiredCount > 0 ? (uploadedRequired / requiredCount) * 100 : 0}%`,
              }}
            />
          </div>
        </div>

        {/* Upload Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {uploadFields.map((field, index) => {
            const Icon = field.icon
            const uploaded = files[field.id]
            const hasError = !!errors[field.id]

            return (
              <div
                key={field.id}
                className={`rounded-2xl border bg-card p-5 shadow-sm transition-all animate-fade-in-up ${
                  hasError
                    ? "border-destructive/50"
                    : uploaded
                      ? "border-green-300 dark:border-green-700/50"
                      : "border-border"
                }`}
                style={{ animationDelay: `${(index + 2) * 100}ms` }}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        uploaded
                          ? "bg-green-100 dark:bg-green-900/30"
                          : "bg-primary/10"
                      }`}
                    >
                      {uploaded ? (
                        <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                      ) : (
                        <Icon className="h-5 w-5 text-primary" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-foreground">
                          {field.label}
                        </h3>
                        {field.required ? (
                          <span className="rounded-md bg-destructive/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-destructive">
                            Required
                          </span>
                        ) : (
                          <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                            Optional
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {field.description}
                      </p>
                      <p className="mt-1 text-[11px] text-muted-foreground/70">
                        Accepted: {field.acceptedFormats.join(", ")}
                      </p>
                    </div>
                  </div>

                  {/* Upload / Preview */}
                  <div className="shrink-0 sm:ml-4">
                    {uploaded ? (
                      <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-3 py-2 dark:border-green-800/50 dark:bg-green-950/20">
                        <div className="flex flex-col">
                          <span className="max-w-[160px] truncate text-xs font-medium text-green-700 dark:text-green-400">
                            {uploaded.name}
                          </span>
                          <span className="text-[10px] text-green-600/70 dark:text-green-500/70">
                            {uploaded.size}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(field.id)}
                          className="ml-1 rounded-lg p-1 text-green-600 transition-colors hover:bg-green-100 dark:text-green-400 dark:hover:bg-green-900/40"
                          aria-label={`Remove ${field.label}`}
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <label className="flex cursor-pointer items-center gap-2 rounded-xl border-2 border-dashed border-border bg-background px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:bg-primary/5">
                        <Upload className="h-4 w-4" />
                        <span className="whitespace-nowrap">Upload File</span>
                        <input
                          type="file"
                          className="hidden"
                          accept={field.acceptAttr}
                          onChange={(e) => handleFileChange(field.id, e)}
                        />
                      </label>
                    )}
                  </div>
                </div>

                {hasError && (
                  <div className="mt-3 flex items-center gap-1.5 text-xs text-destructive">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors[field.id]}
                  </div>
                )}
              </div>
            )
          })}

          {/* Info Box */}
          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5 animate-fade-in-up animation-delay-500">
            <p className="text-sm leading-relaxed text-foreground">
              <span className="font-semibold">What happens next?</span>{" "}
              Our team reviews submitted documents within 24-48 hours. Once approved,
              you will receive a verified badge on your profile, boosting your visibility
              and credibility with parents.
            </p>
          </div>

          {/* Submit */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between animate-fade-in-up animation-delay-500">
            <Link
              href="/dashboard-teacher"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Skip for now
            </Link>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md hover:-translate-y-0.5 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  Submit for Verification
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
