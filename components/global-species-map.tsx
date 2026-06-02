"use client"

import { useState, useMemo } from "react"
import { MapPin, Filter, Globe } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { InteractiveMap } from "./interactive-map"
import { marineSpeciesDatabase } from "@/lib/species-database"

export function GlobalSpeciesMap() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [selectedRegion, setSelectedRegion] = useState<string>("all")

  const filteredSpecies = useMemo(() => {
    let results = marineSpeciesDatabase

    if (selectedCategory !== "all") {
      results = results.filter((species) => species.category === selectedCategory)
    }

    if (selectedStatus !== "all") {
      results = results.filter((species) => species.conservationStatus === selectedStatus)
    }

    if (selectedRegion !== "all") {
      results = results.filter((species) =>
        species.distribution.regions.some((region) => region.toLowerCase().includes(selectedRegion.toLowerCase())),
      )
    }

    return results
  }, [selectedCategory, selectedStatus, selectedRegion])

  const categories = [...new Set(marineSpeciesDatabase.map((species) => species.category))]
  const conservationStatuses = [...new Set(marineSpeciesDatabase.map((species) => species.conservationStatus))]
  const regions = [...new Set(marineSpeciesDatabase.flatMap((species) => species.distribution.regions))].sort()

  const getSpeciesStats = () => {
    const endangered = filteredSpecies.filter((s) =>
      ["Critically Endangered", "Endangered", "Vulnerable"].includes(s.conservationStatus),
    ).length
    const increasing = filteredSpecies.filter((s) => s.populationTrend === "increasing").length
    const decreasing = filteredSpecies.filter((s) => s.populationTrend === "decreasing").length

    return { endangered, increasing, decreasing }
  }

  const stats = getSpeciesStats()

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Globe className="h-6 w-6 text-primary" />
            <div>
              <CardTitle className="text-2xl">Global Marine Species Distribution</CardTitle>
              <p className="text-muted-foreground">
                Interactive map showing the distribution of {filteredSpecies.length} marine species worldwide
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Filters:</span>
            </div>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                {conservationStatuses.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedRegion} onValueChange={setSelectedRegion}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="All Regions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                {regions.slice(0, 20).map((region) => (
                  <SelectItem key={region} value={region}>
                    {region}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              onClick={() => {
                setSelectedCategory("all")
                setSelectedStatus("all")
                setSelectedRegion("all")
              }}
            >
              Clear Filters
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-muted/30 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-primary">{filteredSpecies.length}</div>
              <div className="text-sm text-muted-foreground">Total Species</div>
            </div>
            <div className="bg-red-50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-red-600">{stats.endangered}</div>
              <div className="text-sm text-muted-foreground">At Risk</div>
            </div>
            <div className="bg-green-50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{stats.increasing}</div>
              <div className="text-sm text-muted-foreground">Increasing</div>
            </div>
            <div className="bg-orange-50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">{stats.decreasing}</div>
              <div className="text-sm text-muted-foreground">Decreasing</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Interactive Map */}
      <InteractiveMap allSpecies={filteredSpecies} />

      {/* Species List */}
      <Card>
        <CardHeader>
          <CardTitle>Species in Current View</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSpecies.slice(0, 12).map((species) => (
              <div key={species.id} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                <img
                  src={species.images[0] || "/placeholder.svg"}
                  alt={species.name}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium truncate">{species.name}</h4>
                  <p className="text-sm text-muted-foreground truncate">{species.scientificName}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">
                      {species.category}
                    </Badge>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      <span>{species.distribution.regions.length}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {filteredSpecies.length > 12 && (
            <div className="text-center mt-4 text-sm text-muted-foreground">
              Showing 12 of {filteredSpecies.length} species. Use filters to refine results.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
