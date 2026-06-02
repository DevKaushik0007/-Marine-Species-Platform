"use client"

import { useEffect, useRef, useState } from "react"
import { Thermometer, Waves, Fish, Info, Layers, Eye, EyeOff } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"

interface HeatmapData {
  lat: number
  lng: number
  intensity: number
  temperature: number
  biodiversity: number
  species: string[]
  location: string
}

export function IndiaCoastalHeatmap() {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const [heatmapType, setHeatmapType] = useState<"temperature" | "biodiversity" | "species">("temperature")
  const [isLoading, setIsLoading] = useState(true)
  const [selectedPoint, setSelectedPoint] = useState<HeatmapData | null>(null)
  const [opacity, setOpacity] = useState([0.6])
  const [showLegend, setShowLegend] = useState(true)

  // India Southern Coast heatmap data
  const heatmapData: HeatmapData[] = [
    // Kerala Coast
    {
      lat: 8.5241,
      lng: 76.9366,
      intensity: 0.9,
      temperature: 28.5,
      biodiversity: 95,
      species: ["Green Sea Turtle", "Whale Shark", "Manta Ray"],
      location: "Kochi",
    },
    {
      lat: 9.9312,
      lng: 76.2673,
      intensity: 0.8,
      temperature: 27.8,
      biodiversity: 88,
      species: ["Bottlenose Dolphin", "Sea Otter", "Parrotfish"],
      location: "Kozhikode",
    },
    {
      lat: 8.0883,
      lng: 77.0514,
      intensity: 0.7,
      temperature: 29.2,
      biodiversity: 82,
      species: ["Clownfish", "Blue Tang", "Coral"],
      location: "Kollam",
    },

    // Tamil Nadu Coast
    {
      lat: 13.0827,
      lng: 80.2707,
      intensity: 0.85,
      temperature: 28.9,
      biodiversity: 90,
      species: ["Great White Shark", "Hammerhead Shark", "Tuna"],
      location: "Chennai",
    },
    {
      lat: 11.9416,
      lng: 79.8083,
      intensity: 0.75,
      temperature: 29.5,
      biodiversity: 85,
      species: ["Jellyfish", "Seahorse", "Angelfish"],
      location: "Pondicherry",
    },
    {
      lat: 10.7905,
      lng: 79.8378,
      intensity: 0.8,
      temperature: 28.7,
      biodiversity: 87,
      species: ["Napoleon Wrasse", "Grouper", "Triggerfish"],
      location: "Nagapattinam",
    },
    {
      lat: 9.2648,
      lng: 79.845,
      intensity: 0.7,
      temperature: 29.8,
      biodiversity: 80,
      species: ["Pufferfish", "Butterflyfish", "Moray Eel"],
      location: "Rameswaram",
    },
    {
      lat: 8.0883,
      lng: 77.5385,
      intensity: 0.65,
      temperature: 30.1,
      biodiversity: 78,
      species: ["Lionfish", "Scorpionfish", "Filefish"],
      location: "Kanyakumari",
    },

    // Karnataka Coast
    {
      lat: 14.85,
      lng: 74.124,
      intensity: 0.75,
      temperature: 27.5,
      biodiversity: 83,
      species: ["Humpback Whale", "Dolphin", "Sea Turtle"],
      location: "Karwar",
    },
    {
      lat: 13.3409,
      lng: 74.7421,
      intensity: 0.8,
      temperature: 28.2,
      biodiversity: 86,
      species: ["Manta Ray", "Whale Shark", "Octopus"],
      location: "Udupi",
    },
    {
      lat: 12.9141,
      lng: 74.856,
      intensity: 0.85,
      temperature: 28.0,
      biodiversity: 89,
      species: ["Blue Whale", "Sperm Whale", "Pilot Whale"],
      location: "Mangalore",
    },

    // Goa Coast
    {
      lat: 15.2993,
      lng: 74.124,
      intensity: 0.9,
      temperature: 27.8,
      biodiversity: 92,
      species: ["Leopard Seal", "Electric Ray", "Crown-of-thorns"],
      location: "Panaji",
    },
    {
      lat: 15.553,
      lng: 73.7527,
      intensity: 0.85,
      temperature: 28.1,
      biodiversity: 88,
      species: ["Frogfish", "Boxfish", "Wrasse"],
      location: "Mapusa",
    },

    // Maharashtra Coast (Southern part)
    {
      lat: 16.216,
      lng: 73.258,
      intensity: 0.7,
      temperature: 27.2,
      biodiversity: 81,
      species: ["Penguin", "Seal", "Crab"],
      location: "Ratnagiri",
    },
    {
      lat: 18.922,
      lng: 72.8347,
      intensity: 0.8,
      temperature: 27.9,
      biodiversity: 85,
      species: ["Shark", "Ray", "Tuna"],
      location: "Mumbai",
    },

    // Andhra Pradesh Coast
    {
      lat: 17.6868,
      lng: 83.2185,
      intensity: 0.75,
      temperature: 28.8,
      biodiversity: 84,
      species: ["Olive Ridley Turtle", "Horseshoe Crab", "Hilsa"],
      location: "Visakhapatnam",
    },
    {
      lat: 16.5062,
      lng: 81.804,
      intensity: 0.7,
      temperature: 29.3,
      biodiversity: 79,
      species: ["Pomfret", "Mackerel", "Sardine"],
      location: "Kakinada",
    },
    {
      lat: 14.4426,
      lng: 79.9865,
      intensity: 0.65,
      temperature: 29.7,
      biodiversity: 76,
      species: ["Prawn", "Crab", "Lobster"],
      location: "Nellore",
    },

    // Odisha Coast
    {
      lat: 19.8135,
      lng: 85.8312,
      intensity: 0.8,
      temperature: 28.4,
      biodiversity: 87,
      species: ["Olive Ridley Turtle", "Horseshoe Crab", "Dugong"],
      location: "Puri",
    },
    {
      lat: 20.9517,
      lng: 86.7009,
      intensity: 0.75,
      temperature: 28.1,
      biodiversity: 83,
      species: ["Hilsa", "Pomfret", "King Crab"],
      location: "Balasore",
    },

    // West Bengal Coast
    {
      lat: 21.8045,
      lng: 87.7523,
      intensity: 0.7,
      temperature: 27.8,
      biodiversity: 80,
      species: ["Ganges River Dolphin", "Hilsa", "Prawn"],
      location: "Digha",
    },
    {
      lat: 22.5726,
      lng: 88.3639,
      intensity: 0.75,
      temperature: 28.2,
      biodiversity: 82,
      species: ["Mudskipper", "Fiddler Crab", "Mangrove species"],
      location: "Kolkata",
    },
  ]

  useEffect(() => {
    if (!mapRef.current) return

    const initMap = async () => {
      const L = (await import("leaflet")).default

      // Fix for default markers
      delete (L.Icon.Default.prototype as any)._getIconUrl
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
        iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
        shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
      })

      // Initialize map centered on India's southern coast
      const map = L.map(mapRef.current!, {
        center: [15.0, 76.0],
        zoom: 6,
        zoomControl: false,
      })

      // Add satellite layer for better coastal visualization
      const satelliteLayer = L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
          attribution: "© Esri",
          maxZoom: 18,
        },
      )

      const oceanLayer = L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Base/MapServer/tile/{z}/{y}/{x}",
        {
          attribution: "© Esri",
          maxZoom: 16,
        },
      )

      satelliteLayer.addTo(map)

      // Create heatmap points based on selected type
      const createHeatmapPoints = (type: string) => {
        return heatmapData.map((point) => {
          let intensity = point.intensity
          let color = "#059669"

          switch (type) {
            case "temperature":
              intensity = (point.temperature - 25) / 8 // Normalize temperature to 0-1
              color = point.temperature > 29 ? "#ef4444" : point.temperature > 28 ? "#f59e0b" : "#10b981"
              break
            case "biodiversity":
              intensity = point.biodiversity / 100
              color = point.biodiversity > 90 ? "#059669" : point.biodiversity > 80 ? "#10b981" : "#3b82f6"
              break
            case "species":
              intensity = point.species.length / 5 // Normalize species count
              color = point.species.length > 3 ? "#8b5cf6" : point.species.length > 2 ? "#3b82f6" : "#6b7280"
              break
          }

          return { ...point, intensity, color }
        })
      }

      // Add heatmap visualization
      const addHeatmapLayer = (type: string) => {
        // Clear existing markers
        map.eachLayer((layer) => {
          if (layer instanceof L.CircleMarker) {
            map.removeLayer(layer)
          }
        })

        const points = createHeatmapPoints(type)

        points.forEach((point) => {
          const circle = L.circleMarker([point.lat, point.lng], {
            radius: 15 + point.intensity * 20,
            fillColor: point.color,
            color: point.color,
            weight: 2,
            opacity: opacity[0],
            fillOpacity: opacity[0] * 0.7,
          }).addTo(map)

          // Create detailed popup
          const popupContent = `
            <div class="p-4 min-w-[280px]">
              <h3 class="font-bold text-lg mb-2 text-emerald-700">${point.location}</h3>
              <div class="grid grid-cols-2 gap-3 mb-3 text-sm">
                <div>
                  <span class="font-medium text-gray-600">Temperature:</span>
                  <p class="text-orange-600 font-semibold">${point.temperature}°C</p>
                </div>
                <div>
                  <span class="font-medium text-gray-600">Biodiversity:</span>
                  <p class="text-green-600 font-semibold">${point.biodiversity}%</p>
                </div>
              </div>
              <div class="mb-3">
                <span class="font-medium text-gray-600 block mb-1">Key Species:</span>
                <div class="flex flex-wrap gap-1">
                  ${point.species.map((species) => `<span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">${species}</span>`).join("")}
                </div>
              </div>
              <div class="text-xs text-gray-500">
                <p>Coordinates: ${point.lat.toFixed(4)}, ${point.lng.toFixed(4)}</p>
              </div>
            </div>
          `

          circle.bindPopup(popupContent)

          circle.on("click", () => {
            setSelectedPoint(point)
          })
        })
      }

      // Add India coastline outline
      const addCoastlineOutline = () => {
        // Simplified India southern coastline coordinates
        const coastline = [
          [8.0883, 77.0514], // Kollam
          [8.5241, 76.9366], // Kochi
          [9.9312, 76.2673], // Kozhikode
          [12.9141, 74.856], // Mangalore
          [15.2993, 74.124], // Panaji
          [16.216, 73.258], // Ratnagiri
          [18.922, 72.8347], // Mumbai
          [19.8135, 85.8312], // Puri
          [20.9517, 86.7009], // Balasore
          [22.5726, 88.3639], // Kolkata
          [21.8045, 87.7523], // Digha
          [17.6868, 83.2185], // Visakhapatnam
          [16.5062, 81.804], // Kakinada
          [14.4426, 79.9865], // Nellore
          [13.0827, 80.2707], // Chennai
          [11.9416, 79.8083], // Pondicherry
          [10.7905, 79.8378], // Nagapattinam
          [9.2648, 79.845], // Rameswaram
          [8.0883, 77.5385], // Kanyakumari
        ]

        L.polyline(coastline as [number, number][], {
          color: "#1f2937",
          weight: 3,
          opacity: 0.8,
          dashArray: "5, 5",
        }).addTo(map)
      }

      // Add marine protected areas
      const addProtectedAreas = () => {
        const protectedAreas = [
          { name: "Gulf of Mannar Marine National Park", center: [9.05, 79.15], radius: 25000 },
          { name: "Mahatma Gandhi Marine National Park", center: [11.55, 92.65], radius: 15000 },
          { name: "Gahirmatha Marine Sanctuary", center: [20.7, 87.0], radius: 20000 },
        ]

        protectedAreas.forEach((area) => {
          L.circle(area.center as [number, number], {
            radius: area.radius,
            color: "#059669",
            fillColor: "#059669",
            fillOpacity: 0.1,
            weight: 2,
            dashArray: "10, 5",
          })
            .addTo(map)
            .bindTooltip(area.name, { permanent: false, direction: "top" })
        })
      }

      addCoastlineOutline()
      addProtectedAreas()
      addHeatmapLayer(heatmapType)

      mapInstanceRef.current = {
        map,
        addHeatmapLayer,
        layers: { satellite: satelliteLayer, ocean: oceanLayer },
      }

      setIsLoading(false)
    }

    initMap()

    return () => {
      if (mapInstanceRef.current?.map) {
        mapInstanceRef.current.map.remove()
      }
    }
  }, [heatmapType, opacity])

  const getHeatmapStats = () => {
    const avgTemp = heatmapData.reduce((sum, point) => sum + point.temperature, 0) / heatmapData.length
    const avgBiodiversity = heatmapData.reduce((sum, point) => sum + point.biodiversity, 0) / heatmapData.length
    const totalSpecies = new Set(heatmapData.flatMap((point) => point.species)).size
    const hotspots = heatmapData.filter((point) => point.biodiversity > 85).length

    return { avgTemp, avgBiodiversity, totalSpecies, hotspots }
  }

  const stats = getHeatmapStats()

  const getHeatmapColor = (type: string) => {
    switch (type) {
      case "temperature":
        return "from-blue-500 to-red-500"
      case "biodiversity":
        return "from-gray-400 to-green-500"
      case "species":
        return "from-blue-400 to-purple-500"
      default:
        return "from-blue-500 to-green-500"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
              <Thermometer className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-2xl">India Southern Coast Marine Heat Map</CardTitle>
              <p className="text-muted-foreground">
                Detailed analysis of marine biodiversity, temperature patterns, and species distribution along India's
                southern coastline
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Controls */}
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Heat Map Type:</span>
              </div>
              <Select value={heatmapType} onValueChange={(value: any) => setHeatmapType(value)}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="temperature">
                    <div className="flex items-center gap-2">
                      <Thermometer className="h-4 w-4" />
                      Temperature
                    </div>
                  </SelectItem>
                  <SelectItem value="biodiversity">
                    <div className="flex items-center gap-2">
                      <Fish className="h-4 w-4" />
                      Biodiversity
                    </div>
                  </SelectItem>
                  <SelectItem value="species">
                    <div className="flex items-center gap-2">
                      <Waves className="h-4 w-4" />
                      Species Count
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm font-medium">Opacity:</span>
              <div className="w-32">
                <Slider value={opacity} onValueChange={setOpacity} max={1} min={0.1} step={0.1} className="w-full" />
              </div>
              <span className="text-sm text-muted-foreground">{Math.round(opacity[0] * 100)}%</span>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowLegend(!showLegend)}
              className="flex items-center gap-2"
            >
              {showLegend ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              {showLegend ? "Hide" : "Show"} Legend
            </Button>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-4 text-center border border-orange-200">
              <div className="text-2xl font-bold text-orange-600">{stats.avgTemp.toFixed(1)}°C</div>
              <div className="text-sm text-muted-foreground">Avg Temperature</div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 text-center border border-green-200">
              <div className="text-2xl font-bold text-green-600">{stats.avgBiodiversity.toFixed(0)}%</div>
              <div className="text-sm text-muted-foreground">Avg Biodiversity</div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4 text-center border border-blue-200">
              <div className="text-2xl font-bold text-blue-600">{stats.totalSpecies}</div>
              <div className="text-sm text-muted-foreground">Unique Species</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 text-center border border-purple-200">
              <div className="text-2xl font-bold text-purple-600">{stats.hotspots}</div>
              <div className="text-sm text-muted-foreground">Biodiversity Hotspots</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Map and Legend */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Map */}
        <div className="lg:col-span-3">
          <Card>
            <CardContent className="p-0">
              <div className="relative">
                <div ref={mapRef} className="w-full h-[600px] bg-blue-50 rounded-lg" />

                {isLoading && (
                  <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center rounded-lg">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                      <p className="text-sm text-muted-foreground">Loading heat map...</p>
                    </div>
                  </div>
                )}

                {/* Map Info */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 text-sm">
                  <div className="font-medium mb-1">India Southern Coast</div>
                  <div className="text-muted-foreground">Marine Biodiversity Analysis</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Legend and Info */}
        <div className="space-y-6">
          {showLegend && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Legend</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">
                      {heatmapType === "temperature"
                        ? "Temperature"
                        : heatmapType === "biodiversity"
                          ? "Biodiversity"
                          : "Species Count"}
                    </span>
                  </div>
                  <div className={`h-4 rounded bg-gradient-to-r ${getHeatmapColor(heatmapType)}`}></div>
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>Low</span>
                    <span>High</span>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-600"></div>
                    <span>Marine Protected Areas</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-1 bg-gray-700" style={{ borderStyle: "dashed" }}></div>
                    <span>Coastline</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {selectedPoint && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{selectedPoint.location}</CardTitle>
                  <Button size="sm" variant="ghost" onClick={() => setSelectedPoint(null)}>
                    ×
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Temperature</span>
                    <p className="font-semibold text-orange-600">{selectedPoint.temperature}°C</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Biodiversity</span>
                    <p className="font-semibold text-green-600">{selectedPoint.biodiversity}%</p>
                  </div>
                </div>

                <div>
                  <span className="text-sm font-medium text-muted-foreground block mb-2">Key Species:</span>
                  <div className="flex flex-wrap gap-1">
                    {selectedPoint.species.map((species, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {species}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="text-xs text-muted-foreground pt-2 border-t">
                  <p>
                    Coordinates: {selectedPoint.lat.toFixed(4)}, {selectedPoint.lng.toFixed(4)}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Info className="h-5 w-5" />
                Key Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <p className="font-medium text-green-800 mb-1">Biodiversity Hotspots</p>
                <p className="text-green-700">Goa, Mangalore, and Chennai show highest marine biodiversity (85%+)</p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                <p className="font-medium text-orange-800 mb-1">Temperature Patterns</p>
                <p className="text-orange-700">
                  Southern regions (Kerala, Tamil Nadu) show higher temperatures (28-30°C)
                </p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="font-medium text-blue-800 mb-1">Conservation Priority</p>
                <p className="text-blue-700">
                  Protected areas in Gulf of Mannar and Gahirmatha are crucial for marine conservation
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Add Leaflet CSS */}
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.7.1/dist/leaflet.css"
        integrity="sha512-xodZBNTC5n17Xt2atTPuE1HxjVMSvLVW9ocqUKLsCC5CXdbqCmblAshOMAS6/keqq/sMZMZ19scR4PsZChSR7A=="
        crossOrigin=""
      />
    </div>
  )
}
