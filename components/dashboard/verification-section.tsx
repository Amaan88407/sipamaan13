"use client"

import { useState } from "react"
import {
  ShieldCheck,
  Shield,
  FileCheck,
  Video,
  Upload,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
} from "lucide-react"
import { verificationOptions } from "@/lib/data"

const iconMap: Record<string, React.ElementType> = {
  shield: Shield,
  "file-check": FileCheck,
  video: Video,
}

const statusConfig = {
  none: {
    label: "Not Started",
    icon: AlertCircle,
    color: "text-muted-foreground",
    bg: "bg-muted",
  },
  pending: {
    label: "Pending Review",
    icon: Clock,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  approved: {
    label: "Approved",
    icon: CheckCircle2,
    color: "text-green-600",
    bg: "bg-green-50",
  },
  rejected: {
    label: "Rejected",
    icon: XCircle,
    color: "text-destructive",
    bg: "bg-destructive/10",
  },
}

type VerificationStatus = "none" | "pending" | "approved" | "rejected"

export function VerificationSection() {
  const [statuses, setStatuses] = useState<Record<string, VerificationStatus>>({
    background: "none",
    certificate: "none",
    demo: "none",
  })
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, string>>({})

  const handleApply = (id: string) => {
    setStatuses((prev) => ({ ...prev, [id]: "pending" }))
  }

  const handleFileChange = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setUploadedFiles((prev) => ({ ...prev, [id]: file.name }))
    }
  }

  const allApproved = Object.values(statuses).every((s) => s === "approved")

  return (
    <div className="flex flex-col gap-8">
      {/* Section Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <ShieldCheck className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">Get Verified</h2>
            <p className="text-sm text-muted-foreground">
              Build trust with parents through our verification badges
            </p>
          </div>
        </div>
      </div>

      {/* Verified Badge Preview */}
      <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl ${allApproved ? "bg-primary/10" : "bg-muted"}`}
        >
          <ShieldCheck
            className={`h-7 w-7 ${allApproved ? "text-primary" : "text-muted-foreground"}`}
          />
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-foreground">
            Verified Badge Status
          </span>
          <span className="text-xs text-muted-foreground">
            {allApproved
              ? "Congratulations! Your verified badge is active on your profile."
              : "Complete all verifications below to earn your Verified badge."}
          </span>
        </div>
        {allApproved && (
          <span className="ml-auto hidden items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary sm:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5" />
            Verified
          </span>
        )}
      </div>

      {/* Verification Options */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {verificationOptions.map((opt) => {
          const Icon = iconMap[opt.icon] || Shield
          const status = statuses[opt.id]
          const statusInfo = statusConfig[status]
          const StatusIcon = statusInfo.icon

          return (
            <div
              key={opt.id}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${statusInfo.bg} ${statusInfo.color}`}
                >
                  <StatusIcon className="h-3 w-3" />
                  {statusInfo.label}
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-foreground">{opt.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {opt.description}
                </p>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold text-foreground">
                  {"₹"}
                  {opt.price.toLocaleString("en-IN")}
                </span>
                <span className="text-xs text-muted-foreground">one-time</span>
              </div>

              {/* Certificate Upload (only for certificate verification) */}
              {opt.id === "certificate" && status === "none" && (
                <div className="flex flex-col gap-2">
                  <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-background px-4 py-3 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:bg-primary/5">
                    <Upload className="h-4 w-4" />
                    {uploadedFiles[opt.id] || "Upload Certificate"}
                    <input
                      type="file"
                      className="hidden"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => handleFileChange(opt.id, e)}
                    />
                  </label>
                </div>
              )}

              <button
                onClick={() => handleApply(opt.id)}
                disabled={status !== "none"}
                className={`mt-auto rounded-xl px-4 py-2.5 text-sm font-semibold transition-all active:scale-[0.98] ${
                  status === "none"
                    ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
                    : status === "approved"
                      ? "bg-green-50 text-green-600 cursor-default"
                      : "bg-muted text-muted-foreground cursor-default"
                }`}
              >
                {status === "none"
                  ? "Apply Now"
                  : status === "pending"
                    ? "Under Review"
                    : status === "approved"
                      ? "Verified"
                      : "Re-apply"}
              </button>
            </div>
          )
        })}
      </div>

      {/* Trust Info */}
      <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5">
        <p className="text-sm leading-relaxed text-foreground">
          <span className="font-semibold">Why get verified?</span>{" "}
          Verified tutors receive a blue badge on their profile, increasing parent trust by up to 80%.
          Verified profiles are prioritized in search results and receive more inquiries.
        </p>
      </div>
    </div>
  )
}
