"use client"

import Link from "next/link"
import { useAuth } from "@/context/auth-context"
import { GraduationCap, Menu, X, Bell, MessageCircle } from "lucide-react"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"

export function Navbar() {
  const { isLoggedIn, user, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [unreadMessages, setUnreadMessages] = useState(0)
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()

  // Prevent hydration mismatch by only rendering auth-dependent UI after mount
  useEffect(() => {
    setMounted(true)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  // Lightweight unread chat count
  useEffect(() => {
    const load = async () => {
      if (!isLoggedIn || !user) {
        setUnreadMessages(0)
        return
      }
      try {
        const params = new URLSearchParams({
          role: user.role,
          email: user.email,
        })
        const res = await fetch(`/api/chats?${params.toString()}`, {
          cache: "no-store",
        })
        if (!res.ok) return
        const json = await res.json()
        const chats = (json.chats ?? []) as Array<{
          unreadForParent: number
          unreadForTutor: number
        }>
        const total = chats.reduce((sum, c) => {
          if (user.role === "parent") return sum + (c.unreadForParent ?? 0)
          return sum + (c.unreadForTutor ?? 0)
        }, 0)
        setUnreadMessages(total)
      } catch {
        setUnreadMessages(0)
      }
    }

    load()

    const interval = setInterval(load, 30000)
    return () => clearInterval(interval)
  }, [isLoggedIn, user])

  const dashboardLink =
    user?.role === "teacher" ? "/dashboard-teacher" : "/dashboard-parent"

  const unreadCount = user?.notifications?.filter((n) => !n.read).length ?? 0

  // Only compute auth-dependent state after mount to prevent hydration mismatch
  const isParent = mounted && isLoggedIn && user?.role === "parent"
  const isTeacher = mounted && isLoggedIn && user?.role === "teacher"
  const isLoggedInMounted = mounted && isLoggedIn

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-card/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 lg:px-6">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2">
          <div className="flex items-center justify-center rounded-lg bg-primary p-1.5 transition-transform group-hover:scale-105">
            <GraduationCap className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold tracking-tight text-foreground">
            EduNova India
          </span>
        </Link>

        {/* Desktop Center Links */}
        <div className="hidden items-center gap-6 md:flex">
          {/* Home - always visible, always links to "/" */}
          <Link
            href="/"
            className={`text-sm font-medium transition-colors hover:text-foreground ${
              pathname === "/" ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            Home
          </Link>

          {/* Find Tutors - for guests and logged-in parents */}
          {(!isLoggedInMounted || isParent) && (
            <Link
              href="/#tutors"
              className={`text-sm font-medium transition-colors hover:text-foreground ${
                pathname === "/" ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              Find Tutors
            </Link>
          )}

          {/* Dashboard - only for logged-in teachers */}
          {isTeacher && (
            <Link
              href="/dashboard-teacher"
              className={`text-sm font-medium transition-colors hover:text-foreground ${
                pathname === "/dashboard-teacher"
                  ? "text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              Dashboard
            </Link>
          )}

          {/* Pricing - only for logged-in teachers */}
          {isTeacher && (
            <Link
              href="/pricing"
              className={`text-sm font-medium transition-colors hover:text-foreground ${
                pathname === "/pricing"
                  ? "text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              Pricing
            </Link>
          )}

          {/* My Bookings - only for logged-in parents */}
          {isParent && (
            <Link
              href="/dashboard-parent"
              className={`text-sm font-medium transition-colors hover:text-foreground ${
                pathname === "/dashboard-parent"
                  ? "text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              My Bookings
            </Link>
          )}

          {/* Contact - only when NOT logged in */}
          {!isLoggedInMounted && (
            <Link
              href="/contact"
              className={`text-sm font-medium transition-colors hover:text-foreground ${
                pathname === "/contact"
                  ? "text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              Contact
            </Link>
          )}
        </div>

        {/* Desktop Right */}
        <div className="hidden items-center gap-3 md:flex">
          {isLoggedInMounted ? (
            <>
              <Link
                href="/profile"
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-accent ${
                  pathname === "/profile"
                    ? "bg-accent text-foreground"
                    : "text-foreground"
                }`}
              >
                Profile
              </Link>
              {user?.role === "teacher" && !user?.isVerified && (
                <Link
                  href="/verify-account"
                  className="rounded-lg px-4 py-2 text-sm font-medium text-amber-600 transition-colors hover:bg-accent dark:text-amber-400"
                >
                  Get Verified
                </Link>
              )}
              {unreadMessages > 0 && (
                <Link
                  href="/chats"
                  className="relative rounded-lg p-2 text-foreground transition-colors hover:bg-accent"
                  aria-label={`${unreadMessages} unread messages`}
                >
                  <MessageCircle className="h-5 w-5" />
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {unreadMessages}
                  </span>
                </Link>
              )}
              {unreadCount > 0 && (
                <Link
                  href={dashboardLink}
                  className="relative rounded-lg p-2 text-foreground transition-colors hover:bg-accent"
                  aria-label={`${unreadCount} unread notifications`}
                >
                  <Bell className="h-5 w-5" />
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-primary-foreground">
                    {unreadCount}
                  </span>
                </Link>
              )}
              <button
                onClick={logout}
                className="rounded-xl bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98]"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login-parent"
                className="rounded-lg px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                Login
              </Link>
              <Link
                href="/signup-parent"
                className="rounded-xl bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98]"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 top-[60px] z-40 bg-foreground/20 backdrop-blur-sm md:hidden animate-fade-in"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu Panel */}
      <div
        className={`fixed left-0 right-0 top-[60px] z-50 max-h-[calc(100vh-60px)] overflow-y-auto border-b border-border bg-card shadow-lg transition-all duration-300 ease-in-out will-change-transform md:hidden ${
          mobileOpen
            ? "translate-y-0 opacity-100"
            : "-translate-y-4 pointer-events-none opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-4 py-4">
          {/* Home - always visible */}
          <Link
            href="/"
            className={`rounded-lg px-3 py-3 text-sm font-medium transition-colors hover:bg-accent hover:text-foreground ${
              pathname === "/" ? "bg-accent text-foreground" : "text-muted-foreground"
            }`}
          >
            Home
          </Link>

          {/* Find Tutors - for guests and logged-in parents */}
          {(!isLoggedInMounted || isParent) && (
            <Link
              href="/#tutors"
              className="rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              Find Tutors
            </Link>
          )}

          {/* Dashboard - only for logged-in teachers */}
          {isTeacher && (
            <Link
              href="/dashboard-teacher"
              className={`rounded-lg px-3 py-3 text-sm font-medium transition-colors hover:bg-accent hover:text-foreground ${
                pathname === "/dashboard-teacher"
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              Dashboard
            </Link>
          )}

          {/* Pricing - only for logged-in teachers */}
          {isTeacher && (
            <Link
              href="/pricing"
              className={`rounded-lg px-3 py-3 text-sm font-medium transition-colors hover:bg-accent hover:text-foreground ${
                pathname === "/pricing"
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              Pricing
            </Link>
          )}

          {/* My Bookings - only for logged-in parents */}
          {isParent && (
            <Link
              href="/dashboard-parent"
              className={`rounded-lg px-3 py-3 text-sm font-medium transition-colors hover:bg-accent hover:text-foreground ${
                pathname === "/dashboard-parent"
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              My Bookings
            </Link>
          )}

          {/* Contact - only when NOT logged in */}
          {!isLoggedInMounted && (
            <Link
              href="/contact"
              className={`rounded-lg px-3 py-3 text-sm font-medium transition-colors hover:bg-accent hover:text-foreground ${
                pathname === "/contact"
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              Contact
            </Link>
          )}

          {isLoggedInMounted ? (
            <>
              <Link
                href="/profile"
                className={`rounded-lg px-3 py-3 text-sm font-medium transition-colors hover:bg-accent ${
                  pathname === "/profile"
                    ? "bg-accent text-foreground"
                    : "text-foreground"
                }`}
              >
                Profile
              </Link>
              {user?.role === "teacher" && !user?.isVerified && (
                <Link
                  href="/verify-account"
                  className="rounded-lg px-3 py-3 text-sm font-medium text-amber-600 transition-colors hover:bg-accent dark:text-amber-400"
                >
                  Get Verified
                </Link>
              )}
              <button
                onClick={logout}
                className="mt-1 rounded-xl bg-primary px-3 py-3 text-center text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98]"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login-parent"
                className="rounded-lg px-3 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                Login
              </Link>
              <Link
                href="/signup-parent"
                className="mt-1 rounded-xl bg-primary px-3 py-3 text-center text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98]"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
