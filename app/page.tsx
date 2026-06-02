"use client"

import { useState, useMemo } from "react"
import { Search, Filter, MapPin, TrendingUp, TrendingDown, Minus, Waves, Fish, Activity } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { marineSpeciesDatabase, searchSpecies, type Species } from "@/lib/species-database"
import { SpeciesDashboard } from "@/components/species-dashboard"
import {
  AnimatedCounter,
  WaveAnimation,
  FloatingElement,
  RippleEffect,
  MagneticHover,
  GlowEffect,
} from "@/components/responsive-animations"
import { LoadingSpinner, Skeleton, LoadingOverlay, PulsingDot } from "@/components/loading-states"
import { cn } from "@/lib/utils"

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [selectedSpecies, setSelectedSpecies] = useState<Species | null>(null)
  const [isSearching, setIsSearching] = useState(false)
  const [isLoadingSpecies, setIsLoadingSpecies] = useState(false)

  const filteredSpecies = useMemo(() => {
    let results = marineSpeciesDatabase

    // Apply search filter
    if (searchQuery.trim()) {
      results = searchSpecies(searchQuery)
    }

    // Apply category filter
    if (selectedCategory !== "all") {
      results = results.filter((species) => species.category === selectedCategory)
    }

    // Apply conservation status filter
    if (selectedStatus !== "all") {
      results = results.filter((species) => species.conservationStatus === selectedStatus)
    }

    return results
  }, [searchQuery, selectedCategory, selectedStatus])

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    if (value.trim()) {
      setIsSearching(true)
      setTimeout(() => setIsSearching(false), 300)
    }
  }

  const handleSpeciesSelect = (species: Species) => {
    setIsLoadingSpecies(true)
    setTimeout(() => {
      setSelectedSpecies(species)
      setIsLoadingSpecies(false)
    }, 500)
  }

  const categories = [...new Set(marineSpeciesDatabase.map((species) => species.category))]
  const conservationStatuses = [...new Set(marineSpeciesDatabase.map((species) => species.conservationStatus))]

  const getPopulationTrendIcon = (trend: string) => {
    switch (trend) {
      case "increasing":
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case "decreasing":
        return <TrendingDown className="h-4 w-4 text-red-600" />
      case "stable":
        return <Minus className="h-4 w-4 text-blue-600" />
      default:
        return <Minus className="h-4 w-4 text-gray-600" />
    }
  }

  const getConservationStatusColor = (status: string) => {
    switch (status) {
      case "Critically Endangered":
        return "bg-red-100 text-red-800 border-red-200"
      case "Endangered":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "Vulnerable":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Near Threatened":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Least Concern":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  if (selectedSpecies) {
    return <SpeciesDashboard species={selectedSpecies} onBack={() => setSelectedSpecies(null)} />
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Enhanced Hero Section */}
      <div className="relative overflow-hidden ocean-gradient dark:ocean-gradient-dark min-h-[90vh] flex items-center">
        <WaveAnimation className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/60 via-cyan-900/50 to-green-900/60 animate-gradient-xy" />

        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>

        <div className="relative container mx-auto px-4 py-24 z-10">
          <div className="text-center text-white">
            <FloatingElement delay={0}>
              <h1 className="text-6xl md:text-8xl font-bold mb-8 text-white drop-shadow-2xl animate-in zoom-in-50 duration-1000">
                <span className="bg-gradient-to-r from-white via-cyan-200 to-blue-200 bg-clip-text text-transparent animate-gradient-x">
                  Marine Species
                </span>
                <br />
                <span className="bg-gradient-to-r from-green-200 via-teal-200 to-cyan-200 bg-clip-text text-transparent animate-gradient-x">
                  Data Platform
                </span>
              </h1>
            </FloatingElement>

            <FloatingElement delay={0.5}>
              <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed text-gray-100 drop-shadow-lg font-medium animate-in slide-in-from-bottom duration-1000 delay-500">
                Explore the depths of marine biodiversity with comprehensive data on 40+ species, interactive maps, and
                real-time conservation insights from India's coastal waters.
              </p>
            </FloatingElement>

            <FloatingElement delay={1}>
              <div className="max-w-2xl mx-auto mb-16">
                <RippleEffect className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-green-500 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500 animate-pulse" />
                  <div className="relative">
                    <div className="absolute left-6 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                      {isSearching ? (
                        <LoadingSpinner variant="dots" size="sm" />
                      ) : (
                        <Search className="text-gray-500 h-6 w-6 transition-all duration-300 group-focus-within:text-blue-500 group-focus-within:scale-110" />
                      )}
                    </div>
                    <Input
                      placeholder="Search marine species, habitats, or conservation status..."
                      value={searchQuery}
                      onChange={(e) => handleSearchChange(e.target.value)}
                      className="pl-16 h-20 text-lg bg-white/95 backdrop-blur-md border-white/50 focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-400/20 rounded-3xl shadow-2xl transition-all duration-500 text-gray-900 placeholder:text-gray-500 hover:shadow-3xl"
                    />
                  </div>
                </RippleEffect>
              </div>
            </FloatingElement>

            <FloatingElement delay={1.5}>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
                {[
                  {
                    icon: Fish,
                    value: marineSpeciesDatabase.length,
                    suffix: "+",
                    label: "Marine Species",
                    color: "blue",
                    delay: 0,
                  },
                  {
                    icon: Waves,
                    value: categories.length,
                    suffix: "",
                    label: "Categories",
                    color: "green",
                    delay: 100,
                  },
                  {
                    icon: Activity,
                    value: marineSpeciesDatabase.filter((s) =>
                      ["Critically Endangered", "Endangered", "Vulnerable"].includes(s.conservationStatus),
                    ).length,
                    suffix: "",
                    label: "At Risk Species",
                    color: "red",
                    delay: 200,
                  },
                  { icon: MapPin, value: 22, suffix: "", label: "Coastal Regions", color: "purple", delay: 300 },
                ].map((stat, index) => {
                  const Icon = stat.icon
                  return (
                    <MagneticHover key={index} strength={0.2}>
                      <GlowEffect intensity="medium" color="ocean">
                        <div
                          className="relative group animate-in slide-in-from-bottom duration-700 hover-lift"
                          style={{ animationDelay: `${1500 + stat.delay}ms` }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                          <RippleEffect className="relative bg-gray-900/80 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:border-white/40 transition-all duration-500 group-hover:scale-105 group-hover:-translate-y-2 hover:shadow-2xl">
                            <div className="flex items-center justify-center mb-4">
                              <div
                                className={`p-4 rounded-2xl bg-gradient-to-br ${
                                  stat.color === "blue"
                                    ? "from-blue-500 to-cyan-500"
                                    : stat.color === "green"
                                      ? "from-green-500 to-teal-500"
                                      : stat.color === "red"
                                        ? "from-red-500 to-pink-500"
                                        : "from-purple-500 to-indigo-500"
                                } group-hover:scale-110 transition-transform duration-300 relative`}
                              >
                                <Icon className="h-8 w-8 text-white animate-pulse" />
                                <PulsingDot className="absolute -top-1 -right-1" size="sm" color="teal" />
                              </div>
                            </div>
                            <div className="text-5xl font-bold mb-3 text-white drop-shadow-lg">
                              <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                            </div>
                            <div className="text-sm text-gray-200 drop-shadow-md font-medium">{stat.label}</div>
                          </RippleEffect>
                        </div>
                      </GlowEffect>
                    </MagneticHover>
                  )
                })}
              </div>
            </FloatingElement>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <GlowEffect intensity="low">
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 mb-12 border border-gray-200/50 shadow-2xl animate-in slide-in-from-bottom duration-700 hover-lift">
            <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center">
              <div className="flex items-center gap-3 text-primary">
                <RippleEffect>
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl">
                    <Filter className="h-5 w-5 text-white" />
                  </div>
                </RippleEffect>
                <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  Advanced Filters
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full sm:w-56 bg-white/90 border-gray-300/50 rounded-xl h-12 hover:border-blue-400 transition-colors duration-300 hover:shadow-lg">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent className="z-[150] bg-white/95 backdrop-blur-xl border-gray-200/50 rounded-xl shadow-2xl">
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem
                        key={category}
                        value={category}
                        className="hover:bg-blue-50 transition-colors duration-200"
                      >
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-full sm:w-56 bg-white/90 border-gray-300/50 rounded-xl h-12 hover:border-green-400 transition-colors duration-300 hover:shadow-lg">
                    <SelectValue placeholder="All Statuses" />
                  </SelectTrigger>
                  <SelectContent className="z-[150] bg-white/95 backdrop-blur-xl border-gray-200/50 rounded-xl shadow-2xl">
                    <SelectItem value="all">All Statuses</SelectItem>
                    {conservationStatuses.map((status) => (
                      <SelectItem
                        key={status}
                        value={status}
                        className="hover:bg-green-50 transition-colors duration-200"
                      >
                        {status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-4">
                <Badge
                  variant="secondary"
                  className="text-sm font-medium px-4 py-2 bg-gradient-to-r from-blue-100 to-green-100 text-gray-800 border-0 rounded-xl relative"
                >
                  {isSearching ? (
                    <LoadingSpinner variant="dots" size="sm" className="mr-2" />
                  ) : (
                    <PulsingDot size="sm" color="teal" className="mr-2" />
                  )}
                  {filteredSpecies.length} species found
                </Badge>

                {(searchQuery || selectedCategory !== "all" || selectedStatus !== "all") && (
                  <RippleEffect>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSearchQuery("")
                        setSelectedCategory("all")
                        setSelectedStatus("all")
                      }}
                      className="bg-white/90 hover:bg-red-50 border-red-200 text-red-600 hover:text-red-700 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
                    >
                      Clear All
                    </Button>
                  </RippleEffect>
                )}
              </div>
            </div>
          </div>
        </GlowEffect>

        <LoadingOverlay isLoading={isLoadingSpecies} loadingText="Loading species details...">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {isSearching
              ? [...Array(8)].map((_, index) => <Skeleton key={index} variant="species-card" />)
              : filteredSpecies.map((species, index) => (
                  <div
                    key={species.id}
                    className="animate-in slide-in-from-bottom duration-500"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <MagneticHover strength={0.1}>
                      <GlowEffect intensity="medium" color="ocean">
                        <RippleEffect>
                          <Card
                            className="group cursor-pointer transition-all duration-700 hover:shadow-3xl hover:-translate-y-3 border-border/50 hover:border-primary/50 bg-white/95 backdrop-blur-sm overflow-hidden rounded-2xl hover:scale-[1.02] hover-lift"
                            onClick={() => handleSpeciesSelect(species)}
                          >
                            <div className="aspect-video relative overflow-hidden">
                              <img
                                src={species.images[0] || "/placeholder.svg"}
                                alt={species.name}
                                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-125 group-hover:rotate-1"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                              <div className="absolute top-4 right-4 bg-white/95 rounded-full p-3 backdrop-blur-sm group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                {getPopulationTrendIcon(species.populationTrend)}
                              </div>
                              <div className="absolute bottom-4 left-4 right-4 transform translate-y-full group-hover:translate-y-0 transition-all duration-500 delay-100">
                                <p className="text-white text-sm line-clamp-2 drop-shadow-lg font-medium bg-black/60 backdrop-blur-sm p-3 rounded-xl">
                                  {species.description}
                                </p>
                              </div>
                            </div>

                            <CardHeader className="pb-3">
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors duration-300">
                                    {species.name}
                                  </CardTitle>
                                  <CardDescription className="text-sm italic text-muted-foreground">
                                    {species.scientificName}
                                  </CardDescription>
                                </div>
                              </div>
                            </CardHeader>

                            <CardContent className="pt-0 space-y-4">
                              <Badge
                                variant="outline"
                                className={cn(
                                  "text-xs transition-all duration-300 group-hover:scale-105",
                                  getConservationStatusColor(species.conservationStatus),
                                )}
                              >
                                {species.conservationStatus}
                              </Badge>

                              <div className="space-y-2 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                  <MapPin className="h-3 w-3 text-primary" />
                                  <span>{species.habitat}</span>
                                </div>
                                <div className="grid grid-cols-2 gap-2 text-xs">
                                  <div>Size: {species.size}</div>
                                  <div>Depth: {species.depth}</div>
                                </div>
                              </div>

                              <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-gray-200/50">
                                <span className="font-medium">{species.category}</span>
                                <div className="flex items-center gap-1">
                                  <span>{species.distribution.regions.length} regions</span>
                                  <PulsingDot size="sm" color="blue" />
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </RippleEffect>
                      </GlowEffect>
                    </MagneticHover>
                  </div>
                ))}
          </div>
        </LoadingOverlay>

        {/* Enhanced Empty State */}
        {filteredSpecies.length === 0 && !isSearching && (
          <div className="text-center py-16">
            <FloatingElement>
              <GlowEffect intensity="low">
                <div className="text-muted-foreground mb-6">
                  <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-100 to-green-100 rounded-full flex items-center justify-center relative">
                    <Search className="h-12 w-12 text-blue-500" />
                    <PulsingDot className="absolute -top-2 -right-2" color="teal" />
                  </div>
                  <p className="text-2xl font-semibold mb-2">No species found</p>
                  <p className="text-lg">Try adjusting your search criteria or explore different filters</p>
                </div>
                <RippleEffect>
                  <Button
                    variant="default"
                    size="lg"
                    onClick={() => {
                      setSearchQuery("")
                      setSelectedCategory("all")
                      setSelectedStatus("all")
                    }}
                    className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white px-8 py-3 rounded-xl hover:shadow-xl transition-all duration-300 hover:scale-105"
                  >
                    Reset All Filters
                  </Button>
                </RippleEffect>
              </GlowEffect>
            </FloatingElement>
          </div>
        )}
      </div>
    </div>
  )
}
