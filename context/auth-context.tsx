"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import { useRouter } from "next/navigation"

type Role = "parent" | "teacher"
type VerificationStatus = "none" | "pending" | "approved" | "rejected"
type PlanId = "free" | "badge" | "top3" | "spotlight" | "basic" | "premium" | "premium-annual"

export interface User {
  name: string
  email: string
  phone: string
  city: string
  role: Role
  isVerified: boolean
  verificationStatus: VerificationStatus
  joinedDate: string
  profilePhoto: string | null
  activePlan: PlanId
  totalViews: number
  notifications: Notification[]
  profileCompletion: number
  // Teacher-specific profile fields
  teacherSubjects?: string[]
  teacherClasses?: string[]
  teachingMode?: string
  teacherExperience?: string
  teacherFees?: string
  teacherDescription?: string
  // Parent-specific fields
  savedTutors?: number[]
}

export interface Notification {
  id: string
  title: string
  message: string
  type: "info" | "success" | "warning"
  read: boolean
  date: string
}

interface AuthContextType {
  user: User | null
  isLoggedIn: boolean
  login: (user: Partial<User> & { name: string; email: string; phone: string; city: string; role: Role }, redirectTo?: string) => void
  loginExisting: (user: Partial<User> & { name: string; email: string; phone: string; city: string; role: Role }, redirectTo?: string) => void
  logout: () => void
  updateUser: (data: Partial<User>) => void
  submitVerification: () => void
  selectPlan: (planId: PlanId) => void
  toggleSaveTutor: (tutorId: number) => void
  isTutorSaved: (tutorId: number) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

function calculateCompletion(user: User): number {
  let score = 0
  const total = 6
  if (user.name) score++
  if (user.email) score++
  if (user.phone) score++
  if (user.city) score++
  if (user.profilePhoto) score++
  if (user.isVerified) score++
  return Math.round((score / total) * 100)
}

function createDefaultUser(
  data: Partial<User> & { name: string; email: string; phone: string; city: string; role: Role }
): User {
  const base: User = {
    name: data.name,
    email: data.email,
    phone: data.phone,
    city: data.city,
    role: data.role,
    isVerified: data.isVerified ?? false,
    verificationStatus: data.verificationStatus ?? "none",
    joinedDate: data.joinedDate ?? new Date().toISOString(),
    profilePhoto: data.profilePhoto ?? null,
    activePlan: data.activePlan ?? (data.role === "parent" ? "basic" : "free"),
    totalViews: data.totalViews ?? 0,
    notifications: data.notifications ?? [
      {
        id: "1",
        title: "Welcome to EduNova India!",
        message: "Complete your profile to get the most out of our platform.",
        type: "info",
        read: false,
        date: new Date().toISOString(),
      },
    ],
    profileCompletion: 0,
  }
  base.profileCompletion = calculateCompletion(base)
  return base
}

function loadUserFromStorage(): User | null {
  if (typeof window === "undefined") return null
  try {
    const stored = localStorage.getItem("edunova_user")
    if (stored) return JSON.parse(stored)
  } catch {
    // ignore parse errors
  }
  return null
}

function saveUserToStorage(user: User | null) {
  if (typeof window === "undefined") return
  try {
    if (user) {
      localStorage.setItem("edunova_user", JSON.stringify(user))
    } else {
      localStorage.removeItem("edunova_user")
    }
  } catch {
    // ignore storage errors
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User | null>(() => loadUserFromStorage())
  const router = useRouter()

  const setUser = useCallback((action: User | null | ((prev: User | null) => User | null)) => {
    setUserState((prev) => {
      const next = typeof action === "function" ? action(prev) : action
      saveUserToStorage(next)
      return next
    })
  }, [])

  const login = useCallback(
    (userData: Partial<User> & { name: string; email: string; phone: string; city: string; role: Role }, redirectTo?: string) => {
      const newUser = createDefaultUser(userData)
      setUser(newUser)

      // Redirect logic: redirectTo > role-based default
      if (redirectTo) {
        router.push(redirectTo)
      } else if (userData.role === "parent") {
        router.push("/dashboard-parent")
      } else {
        router.push("/verify-account")
      }
    },
    [router, setUser]
  )

  const loginExisting = useCallback(
    (userData: Partial<User> & { name: string; email: string; phone: string; city: string; role: Role }, redirectTo?: string) => {
      const newUser = createDefaultUser({ ...userData, isVerified: true, verificationStatus: "approved" })
      newUser.totalViews = Math.floor(Math.random() * 100) + 10
      newUser.notifications = [
        ...newUser.notifications,
        {
          id: "2",
          title: "Welcome back!",
          message: "Check out the latest tutors in your area.",
          type: "info",
          read: false,
          date: new Date().toISOString(),
        },
      ]
      newUser.profileCompletion = calculateCompletion(newUser)
      setUser(newUser)

      // Redirect logic: redirectTo > role-based default
      if (redirectTo) {
        router.push(redirectTo)
      } else if (userData.role === "parent") {
        router.push("/")
      } else {
        router.push("/")
      }
    },
    [router, setUser]
  )

  const logout = useCallback(() => {
    setUser(null)
    router.push("/")
  }, [router, setUser])

  const updateUser = useCallback((data: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return prev
      const updated = { ...prev, ...data }
      updated.profileCompletion = calculateCompletion(updated)
      return updated
    })
  }, [setUser])

  const submitVerification = useCallback(() => {
    setUser((prev) => {
      if (!prev) return prev
      return {
        ...prev,
        verificationStatus: "pending" as VerificationStatus,
        notifications: [
          ...prev.notifications,
          {
            id: Date.now().toString(),
            title: "Verification Submitted",
            message: "Your documents are under review. We'll notify you within 24-48 hours.",
            type: "success" as const,
            read: false,
            date: new Date().toISOString(),
          },
        ],
      }
    })
  }, [setUser])

  const selectPlan = useCallback((planId: PlanId) => {
    setUser((prev) => {
      if (!prev) return prev
      return {
        ...prev,
        activePlan: planId,
        notifications: [
          ...prev.notifications,
          {
            id: Date.now().toString(),
            title: "Plan Updated",
            message: `Your plan has been changed to ${planId}. Enjoy the new features!`,
            type: "success" as const,
            read: false,
            date: new Date().toISOString(),
          },
        ],
      }
    })
  }, [setUser])

  const toggleSaveTutor = useCallback((tutorId: number) => {
    setUser((prev) => {
      if (!prev || prev.role !== "parent") return prev
      const current = prev.savedTutors ?? []
      const updated = current.includes(tutorId)
        ? current.filter((id) => id !== tutorId)
        : [...current, tutorId]
      return { ...prev, savedTutors: updated }
    })
  }, [setUser])

  const isTutorSaved = useCallback((tutorId: number): boolean => {
    return user?.savedTutors?.includes(tutorId) ?? false
  }, [user?.savedTutors])

  return (
    <AuthContext.Provider
      value={{ user, isLoggedIn: !!user, login, loginExisting, logout, updateUser, submitVerification, selectPlan, toggleSaveTutor, isTutorSaved }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
