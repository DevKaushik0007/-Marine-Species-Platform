"use client"

import { useState } from "react"
import { ArrowLeft, MapPin, TrendingUp, TrendingDown, Minus, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import type { Species } from "@/lib/species-database"
import { cn } from "@/lib/utils"
import { InteractiveMap } from "./interactive-map"
import { EnhancedMediaGallery } from "./enhanced-media-gallery"

interface SpeciesDashboardProps {
  species: Species
  onBack: () => void
}

export function SpeciesDashboard({ species, onBack }: SpeciesDashboardProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  const getPopulationTrendIcon = (trend: string) => {
    switch (trend) {
      case "increasing":
        return <TrendingUp className="h-5 w-5 text-green-600" />
      case "decreasing":
        return <TrendingDown className="h-5 w-5 text-red-600" />
      case "stable":
        return <Minus className="h-5 w-5 text-blue-600" />
      default:
        return <Minus className="h-5 w-5 text-gray-600" />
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

  const latestPopulation = species.populationData[species.populationData.length - 1]
  const earliestPopulation = species.populationData[0]
  const populationChange = ((latestPopulation.count - earliestPopulation.count) / earliestPopulation.count) * 100

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Species
            </Button>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">{species.name}</h1>
              <p className="text-muted-foreground italic">{species.scientificName}</p>
            </div>
            <Badge variant="outline" className={cn("text-sm", getConservationStatusColor(species.conservationStatus))}>
              {species.conservationStatus}
            </Badge>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <EnhancedMediaGallery species={species} />

            {/* Tabs Content */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="habitat">Habitat</TabsTrigger>
                <TabsTrigger value="conservation">Conservation</TabsTrigger>
                <TabsTrigger value="data">Data</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Description</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed mb-6">{species.description}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Key Characteristics</h4>
                        <ul className="space-y-2">
                          {species.characteristics.map((char, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm">
                              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                              <span>{char}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3">Interesting Facts</h4>
                        <ul className="space-y-2">
                          {species.facts.map((fact, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm">
                              <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                              <span>{fact}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="habitat" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Habitat & Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Geographic Distribution</h4>
                        <div className="space-y-2">
                          {species.distribution.regions.map((region, index) => (
                            <div key={index} className="flex items-center gap-2 text-sm">
                              <MapPin className="h-4 w-4 text-primary" />
                              <span>{region}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3">Environmental Conditions</h4>
                        <div className="space-y-3">
                          <div>
                            <span className="text-sm font-medium">Temperature Range:</span>
                            <p className="text-sm text-muted-foreground">{species.distribution.temperature}</p>
                          </div>
                          <div>
                            <span className="text-sm font-medium">Salinity:</span>
                            <p className="text-sm text-muted-foreground">{species.distribution.salinity}</p>
                          </div>
                          <div>
                            <span className="text-sm font-medium">Depth Range:</span>
                            <p className="text-sm text-muted-foreground">{species.depth}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="conservation" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Conservation Status & Threats</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold mb-3">Current Threats</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {species.threats.map((threat, index) => (
                            <div key={index} className="flex items-center gap-2 p-3 bg-destructive/10 rounded-lg">
                              <div className="w-2 h-2 rounded-full bg-destructive" />
                              <span className="text-sm">{threat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3">Population Trend</h4>
                        <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                          {getPopulationTrendIcon(species.populationTrend)}
                          <div>
                            <p className="font-medium capitalize">{species.populationTrend}</p>
                            <p className="text-sm text-muted-foreground">
                              {populationChange > 0 ? "+" : ""}
                              {populationChange.toFixed(1)}% since {earliestPopulation.year}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="data" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Population Data & Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold mb-4">Population Over Time</h4>
                        <div className="space-y-3">
                          {species.populationData.map((data, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                              <span className="font-medium">{data.year}</span>
                              <span className="text-sm text-muted-foreground">
                                {data.count.toLocaleString()} individuals
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-4">Temperature Correlation</h4>
                        <div className="space-y-3">
                          {species.temperatureCorrelation.map((data, index) => (
                            <div key={index} className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>{data.temperature}°C</span>
                                <span>{data.abundance}% abundance</span>
                              </div>
                              <Progress value={data.abundance} className="h-2" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Facts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Category</span>
                    <p className="font-medium">{species.category}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Size</span>
                    <p className="font-medium">{species.size}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Lifespan</span>
                    <p className="font-medium">{species.lifespan}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Diet</span>
                    <p className="font-medium">{species.diet}</p>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Current Population</span>
                    {getPopulationTrendIcon(species.populationTrend)}
                  </div>
                  <p className="text-2xl font-bold">{latestPopulation.count.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">As of {latestPopulation.year}</p>
                </div>
              </CardContent>
            </Card>

            {/* Distribution Map */}
            <InteractiveMap species={species} />

            {/* External Links */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Learn More</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  IUCN Red List
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  FishBase Database
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Research Papers
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
