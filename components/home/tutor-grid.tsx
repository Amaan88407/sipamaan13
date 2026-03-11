"use client"

import { useEffect, useMemo, useState } from "react"
import { TutorCard } from "./tutor-card"
import { tutors } from "@/lib/data"
import { TutorCardSkeleton } from "./tutor-card-skeleton"
import { Sparkles, UserPlus, Search, Users } from "lucide-react"
import Link from "next/link"
import { TutorCategories } from "./explore-skills"
import { DiscoverySearch } from "./discovery-search"
import { DiscoveryFilters, type FilterState } from "./discovery-filters"
import { DiscoverySort, type SortOption } from "./discovery-sort"

const DEFAULT_FILTERS: FilterState = {
  priceRange: [0, Infinity],
  minRating: 0,
  city: "",
  mode: "all",
}

export function TutorGrid() {
  const [searchQuery, setSearchQuery] = useState("")

  const [selectedCategory, setSelectedCategory] = useState("")
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS)
  const [sortOption, setSortOption] = useState<SortOption>("relevance")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const id = setTimeout(() => {
      setIsLoading(false)
    }, 500)
    return () => clearTimeout(id)
  }, [])

  // Featured providers: verified first, then top-rated, max 6
  const featuredProviders = useMemo(() => {
    return [...tutors]
      .filter((t) => t.isFeatured || (t.isVerified && t.verificationStatus === "approved") || t.topRated)
      .sort((a, b) => {
        const scoreA = (a.isVerified && a.verificationStatus === "approved" ? 2 : 0) + (a.isFeatured ? 2 : 0) + (a.topRated ? 1 : 0)
        const scoreB = (b.isVerified && b.verificationStatus === "approved" ? 2 : 0) + (b.isFeatured ? 2 : 0) + (b.topRated ? 1 : 0)
        if (scoreB !== scoreA) return scoreB - scoreA
        return b.rating - a.rating
      })
      .slice(0, 6)
  }, [])

  // Parse price from string like "800/hr" to number
  const parsePrice = (priceStr: string): number => {
    const match = priceStr.match(/(\d+)/)
    return match ? parseInt(match[1], 10) : 0
  }

  // Parse experience from string like "8 years" to number
  const parseExperience = (expStr: string): number => {
    const match = expStr.match(/(\d+)/)
    return match ? parseInt(match[1], 10) : 0
  }

  // Filter and sort tutors
  const filtered = useMemo(() => {
    const searchLower = searchQuery.toLowerCase()
    
    let results = tutors.filter((tutor) => {
      // Search query match (skill, name, city)
      const matchSearch = !searchQuery || 
        tutor.name.toLowerCase().includes(searchLower) ||
        tutor.subjects.some((s) => s.toLowerCase().includes(searchLower)) ||
        tutor.city.toLowerCase().includes(searchLower)

      // Selected category match
      const matchCategory = !selectedCategory ||
        tutor.subjects.some((s) => s.toLowerCase() === selectedCategory.toLowerCase())

      // Price range filter
      const price = parsePrice(tutor.fees)
      const matchPrice = price >= filters.priceRange[0] && 
        (filters.priceRange[1] === Infinity || price <= filters.priceRange[1])

      // Rating filter
      const matchRating = tutor.rating >= filters.minRating

      // City filter
      const matchCity = !filters.city || 
        tutor.city.toLowerCase().includes(filters.city.toLowerCase())

      // Mode filter - tutors with "both" should appear in online and offline searches
      const tutorMode = tutor.mode || "both" // default to both if not specified
      const matchMode = 
        filters.mode === "all" || 
        tutorMode === filters.mode ||
        tutorMode === "both" || // tutors offering both should always appear
        (filters.mode === "both" && tutorMode === "both")

      return matchSearch && matchCategory && matchPrice && matchRating && matchCity && matchMode
    })

    // Apply sorting with stable secondary sort by id
    switch (sortOption) {
      case "top-rated":
        results = [...results].sort((a, b) => {
          const diff = b.rating - a.rating
          return diff !== 0 ? diff : a.id - b.id
        })
        break
      case "price-low":
        results = [...results].sort((a, b) => {
          const diff = parsePrice(a.fees) - parsePrice(b.fees)
          return diff !== 0 ? diff : a.id - b.id
        })
        break
      case "price-high":
        results = [...results].sort((a, b) => {
          const diff = parsePrice(b.fees) - parsePrice(a.fees)
          return diff !== 0 ? diff : a.id - b.id
        })
        break
      case "most-experienced":
        results = [...results].sort((a, b) => {
          const diff = parseExperience(b.experience) - parseExperience(a.experience)
          return diff !== 0 ? diff : a.id - b.id
        })
        break
      case "newest":
        // Higher ID = newer provider
        results = [...results].sort((a, b) => b.id - a.id)
        break
      case "relevance":
      default:
        // Featured tutors appear first, then by rating
        results = [...results].sort((a, b) => {
          const scoreA = (a.isFeatured ? 2 : 0) + (a.isVerified && a.verificationStatus === "approved" ? 1 : 0)
          const scoreB = (b.isFeatured ? 2 : 0) + (b.isVerified && b.verificationStatus === "approved" ? 1 : 0)
          if (scoreB !== scoreA) return scoreB - scoreA
          const ratingDiff = b.rating - a.rating
          return ratingDiff !== 0 ? ratingDiff : a.id - b.id
        })
        break
    }

    return results
  }, [searchQuery, selectedCategory, filters, sortOption])

  const hasActiveFilters = searchQuery || selectedCategory || 
    filters.priceRange[0] > 0 || 
    filters.priceRange[1] < Infinity || 
    filters.minRating > 0 || 
    filters.city !== "" || 
    filters.mode !== "all"

  const handleClearFilters = () => {
    setSearchQuery("")
    setSelectedCategory("")
    setFilters(DEFAULT_FILTERS)
    setSortOption("relevance")
  }

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category)
    // Clear search query when selecting a category for better UX
    if (category) {
      setSearchQuery("")
    }
  }

  return (
    <>
      {/* Featured Providers Section */}
      {!hasActiveFilters && (
        <section className="bg-card px-4 pb-4 pt-16">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex items-center justify-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <h2 className="text-center text-2xl font-bold text-foreground">
                Featured Providers
              </h2>
            </div>
            {isLoading ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 3 }).map((_, index) => (
                  <TutorCardSkeleton key={index} />
                ))}
              </div>
            ) : featuredProviders.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featuredProviders.map((tutor) => (
                  <TutorCard key={tutor.id} tutor={tutor} />
                ))}
              </div>
            ) : null}
          </div>
        </section>
      )}

      {/* Discovery Search & Filters Section */}
      <section id="tutors" className="bg-background px-4 py-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex items-center justify-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            <h2 className="text-center text-2xl font-bold text-foreground">
              Find Your Ideal Tutor
            </h2>
          </div>
          
          {/* Search Bar */}
          <div className="mb-6">
            <DiscoverySearch 
              value={searchQuery} 
              onChange={setSearchQuery}
              placeholder="Search tutors, services or skills (e.g. guitar, skating, maths)..."
            />
          </div>

          {/* Dynamic Categories */}
          <div className="mb-6">
            <TutorCategories 
              onCategorySelect={handleCategorySelect} 
              selectedCategory={selectedCategory} 
            />
          </div>

          {/* Filters and Sort Row */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
            <div className="lg:col-span-3">
              <DiscoveryFilters 
                filters={filters} 
                onChange={setFilters} 
                onClear={handleClearFilters}
              />
            </div>
            <div className="flex items-start justify-end lg:justify-start">
              <DiscoverySort value={sortOption} onChange={setSortOption} />
            </div>
          </div>

          {/* Active filters summary */}
          {hasActiveFilters && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs text-muted-foreground">Active filters:</span>
              {searchQuery && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                  <Search className="h-3 w-3" />
                  {`"${searchQuery}"`}
                </span>
              )}
              {selectedCategory && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                  Category: {selectedCategory}
                </span>
              )}
              {filters.city && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                  City: {filters.city}
                </span>
              )}
              {filters.minRating > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                  Rating: {filters.minRating}+
                </span>
              )}
              {(filters.priceRange[0] > 0 || filters.priceRange[1] < Infinity) && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                  Price filtered
                </span>
              )}
              {filters.mode !== "all" && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                  Mode: {filters.mode}
                </span>
              )}
              <button
                type="button"
                onClick={handleClearFilters}
                className="text-xs font-medium text-destructive hover:underline"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Results Count */}
          <div className="mt-6 mb-6 flex items-center justify-between border-t border-border pt-6">
            <h3 className="text-lg font-semibold text-foreground">
              {hasActiveFilters ? "Search Results" : "All Tutors"}
            </h3>
            <span className="text-sm text-muted-foreground">
              {filtered.length} provider{filtered.length !== 1 ? "s" : ""} found
            </span>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <TutorCardSkeleton key={index} />
              ))}
            </div>
          ) : filtered.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((tutor) => (
                <TutorCard key={tutor.id} tutor={tutor} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <UserPlus className="h-8 w-8 text-muted-foreground" />
              </div>
              <p className="text-lg font-medium text-foreground">
                No providers found matching your criteria
              </p>
              <p className="max-w-md text-sm text-muted-foreground">
                Try adjusting your filters or search for a different skill. You can also be the first to offer this skill.
              </p>
              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-all hover:bg-muted active:scale-[0.98]"
                >
                  Clear Filters
                </button>
                <Link
                  href="/signup-teacher"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98]"
                >
                  <UserPlus className="h-4 w-4" />
                  Become a Provider
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
