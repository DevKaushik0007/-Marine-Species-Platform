"use client"

import { useEffect, useRef, useState } from "react"
import { Layers, ZoomIn, ZoomOut, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Species } from "@/lib/species-database"

interface InteractiveMapProps {
  species?: Species
  allSpecies?: Species[]
  className?: string
}

export function InteractiveMap({ species, allSpecies, className }: InteractiveMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const [mapType, setMapType] = useState("satellite")
  const [isLoading, setIsLoading] = useState(true)
  const [selectedSpecies, setSelectedSpecies] = useState<Species | null>(null)

  useEffect(() => {
    if (!mapRef.current) return

    // Dynamically import Leaflet to avoid SSR issues
    const initMap = async () => {
      const L = (await import("leaflet")).default

      // Fix for default markers in Next.js
      delete (L.Icon.Default.prototype as any)._getIconUrl
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
        iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
        shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
      })

      const map = L.map(mapRef.current!, {
        center: species ? species.distribution.coordinates[0] : [20, 0],
        zoom: species ? 4 : 2,
        zoomControl: false,
        zIndex: 1, // Keep map at low z-index
      })

      // Add tile layers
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

      const streetLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 19,
      })

      // Set initial layer
      if (mapType === "satellite") {
        satelliteLayer.addTo(map)
      } else if (mapType === "ocean") {
        oceanLayer.addTo(map)
      } else {
        streetLayer.addTo(map)
      }

      // Custom marker icons
      const createCustomIcon = (color: string) =>
        L.divIcon({
          className: "custom-marker",
          html: `<div style="background-color: ${color}; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
          iconSize: [20, 20],
          iconAnchor: [10, 10],
        })

      // Add markers for single species
      if (species) {
        species.distribution.coordinates.forEach((coord, index) => {
          const marker = L.marker(coord, {
            icon: createCustomIcon("#059669"),
          }).addTo(map)

          marker.bindPopup(`
            <div class="p-3 min-w-[200px]">
              <h3 class="font-semibold text-lg mb-2">${species.name}</h3>
              <p class="text-sm text-gray-600 mb-2">${species.distribution.regions[index] || "Unknown Region"}</p>
              <div class="space-y-1 text-xs">
                <div><strong>Temperature:</strong> ${species.distribution.temperature}</div>
                <div><strong>Depth:</strong> ${species.depth}</div>
                <div><strong>Habitat:</strong> ${species.habitat}</div>
              </div>
            </div>
          `)
        })

        // Fit map to show all markers
        if (species.distribution.coordinates.length > 1) {
          const group = new L.FeatureGroup(
            species.distribution.coordinates.map((coord) => L.marker(coord, { icon: createCustomIcon("#059669") })),
          )
          map.fitBounds(group.getBounds().pad(0.1))
        }
      }

      // Add markers for all species
      if (allSpecies) {
        const colors = ["#059669", "#10b981", "#3b82f6", "#8b5cf6", "#f59e0b", "#ef4444"]

        allSpecies.forEach((spec, speciesIndex) => {
          const color = colors[speciesIndex % colors.length]

          spec.distribution.coordinates.forEach((coord, coordIndex) => {
            const marker = L.marker(coord, {
              icon: createCustomIcon(color),
            }).addTo(map)

            marker.bindPopup(`
              <div class="p-3 min-w-[250px]">
                <h3 class="font-semibold text-lg mb-2">${spec.name}</h3>
                <p class="text-sm text-gray-600 italic mb-2">${spec.scientificName}</p>
                <p class="text-sm text-gray-600 mb-2">${spec.distribution.regions[coordIndex] || "Unknown Region"}</p>
                <div class="space-y-1 text-xs">
                  <div><strong>Category:</strong> ${spec.category}</div>
                  <div><strong>Status:</strong> ${spec.conservationStatus}</div>
                  <div><strong>Population:</strong> ${spec.populationTrend}</div>
                </div>
                <button 
                  onclick="window.selectSpeciesFromMap('${spec.id}')"
                  class="mt-2 px-3 py-1 bg-emerald-600 text-white text-xs rounded hover:bg-emerald-700 transition-colors"
                >
                  View Details
                </button>
              </div>
            `)

            marker.on("click", () => {
              setSelectedSpecies(spec)
            })
          })
        })
      }

      // Add ocean depth visualization (simplified)
      const addOceanDepthLayer = () => {
        // This would typically use bathymetry data
        // For demo purposes, we'll add some depth contours
        const depthContours = [
          {
            depth: 200,
            color: "#e6f3ff",
            coords: [
              [60, -180],
              [60, 180],
              [-60, 180],
              [-60, -180],
            ],
          },
          {
            depth: 1000,
            color: "#b3d9ff",
            coords: [
              [50, -170],
              [50, 170],
              [-50, 170],
              [-50, -170],
            ],
          },
          {
            depth: 4000,
            color: "#80bfff",
            coords: [
              [40, -160],
              [40, 160],
              [-40, 160],
              [-40, -160],
            ],
          },
        ]

        depthContours.forEach((contour) => {
          L.polygon(contour.coords as [number, number][], {
            color: contour.color,
            fillColor: contour.color,
            fillOpacity: 0.3,
            weight: 1,
          })
            .addTo(map)
            .bindTooltip(`Ocean depth: ${contour.depth}m+`)
        })
      }

      // Add temperature zones
      const addTemperatureZones = () => {
        const temperatureZones = [
          {
            name: "Tropical",
            color: "#ff6b6b",
            bounds: [
              [-30, -180],
              [30, 180],
            ],
          },
          {
            name: "Temperate",
            color: "#4ecdc4",
            bounds: [
              [-60, -180],
              [-30, 180],
            ],
          },
          {
            name: "Polar",
            color: "#45b7d1",
            bounds: [
              [-90, -180],
              [-60, 180],
            ],
          },
        ]

        temperatureZones.forEach((zone) => {
          L.rectangle(zone.bounds as [[number, number], [number, number]], {
            color: zone.color,
            fillColor: zone.color,
            fillOpacity: 0.1,
            weight: 2,
          })
            .addTo(map)
            .bindTooltip(`${zone.name} Zone`)
        })
      }

      // Store map instance
      mapInstanceRef.current = {
        map,
        layers: { satellite: satelliteLayer, ocean: oceanLayer, street: streetLayer },
        addOceanDepthLayer,
        addTemperatureZones,
      }

      setIsLoading(false)
    }

    initMap()

    // Cleanup
    return () => {
      if (mapInstanceRef.current?.map) {
        mapInstanceRef.current.map.remove()
      }
    }
  }, [species, allSpecies])

  // Handle map type change
  useEffect(() => {
    if (!mapInstanceRef.current) return

    const { map, layers } = mapInstanceRef.current

    // Remove all layers
    Object.values(layers).forEach((layer: any) => {
      if (map.hasLayer(layer)) {
        map.removeLayer(layer)
      }
    })

    // Add selected layer
    if (mapType === "satellite") {
      layers.satellite.addTo(map)
    } else if (mapType === "ocean") {
      layers.ocean.addTo(map)
    } else {
      layers.street.addTo(map)
    }
  }, [mapType])

  const handleZoomIn = () => {
    if (mapInstanceRef.current?.map) {
      mapInstanceRef.current.map.zoomIn()
    }
  }

  const handleZoomOut = () => {
    if (mapInstanceRef.current?.map) {
      mapInstanceRef.current.map.zoomOut()
    }
  }

  const handleReset = () => {
    if (mapInstanceRef.current?.map) {
      if (species) {
        mapInstanceRef.current.map.setView(species.distribution.coordinates[0], 4)
      } else {
        mapInstanceRef.current.map.setView([20, 0], 2)
      }
    }
  }

  const toggleOceanDepth = () => {
    if (mapInstanceRef.current?.addOceanDepthLayer) {
      mapInstanceRef.current.addOceanDepthLayer()
    }
  }

  const toggleTemperatureZones = () => {
    if (mapInstanceRef.current?.addTemperatureZones) {
      mapInstanceRef.current.addTemperatureZones()
    }
  }

  return (
    <div className={className}>
      <Card className="relative">
        <CardHeader className="relative z-20">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Distribution Map</CardTitle>
            <div className="flex items-center gap-2">
              <Select value={mapType} onValueChange={setMapType}>
                <SelectTrigger className="w-32 relative z-30">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="z-[9999] bg-white/95 backdrop-blur-xl border-gray-200/50 rounded-xl shadow-2xl">
                  <SelectItem value="satellite" className="hover:bg-blue-50 transition-colors duration-200">
                    Satellite
                  </SelectItem>
                  <SelectItem value="ocean" className="hover:bg-blue-50 transition-colors duration-200">
                    Ocean
                  </SelectItem>
                  <SelectItem value="street" className="hover:bg-blue-50 transition-colors duration-200">
                    Street
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0 relative">
          <div className="relative">
            <div
              ref={mapRef}
              className="w-full h-96 bg-blue-50 rounded-b-lg relative z-[1]"
              style={{ minHeight: "400px", zIndex: 1 }}
            />

            {isLoading && (
              <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center rounded-b-lg z-[10]">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                  <p className="text-sm text-muted-foreground">Loading map...</p>
                </div>
              </div>
            )}

            <div className="absolute top-4 right-4 flex flex-col gap-2 z-[20]">
              <Button
                size="sm"
                variant="secondary"
                onClick={handleZoomIn}
                className="bg-white/95 backdrop-blur-sm hover:bg-white shadow-lg transition-all duration-300 hover:scale-105"
              >
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={handleZoomOut}
                className="bg-white/95 backdrop-blur-sm hover:bg-white shadow-lg transition-all duration-300 hover:scale-105"
              >
                <ZoomOut className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={handleReset}
                className="bg-white/95 backdrop-blur-sm hover:bg-white shadow-lg transition-all duration-300 hover:scale-105"
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>

            <div className="absolute bottom-4 left-4 flex gap-2 z-[20]">
              <Button
                size="sm"
                variant="secondary"
                onClick={toggleOceanDepth}
                className="bg-white/95 backdrop-blur-sm text-xs hover:bg-white shadow-lg transition-all duration-300 hover:scale-105"
              >
                <Layers className="h-3 w-3 mr-1" />
                Depth
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={toggleTemperatureZones}
                className="bg-white/95 backdrop-blur-sm text-xs hover:bg-white shadow-lg transition-all duration-300 hover:scale-105"
              >
                <Layers className="h-3 w-3 mr-1" />
                Temp
              </Button>
            </div>

            {species && (
              <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 text-xs z-[20] shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-600"></div>
                  <span>{species.name} locations</span>
                </div>
              </div>
            )}

            {allSpecies && (
              <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 text-xs max-w-48 z-[20] shadow-lg">
                <div className="font-medium mb-2">Species Locations</div>
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {allSpecies.slice(0, 6).map((spec, index) => {
                    const colors = ["#059669", "#10b981", "#3b82f6", "#8b5cf6", "#f59e0b", "#ef4444"]
                    return (
                      <div key={spec.id} className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: colors[index % colors.length] }}
                        ></div>
                        <span className="truncate">{spec.name}</span>
                      </div>
                    )
                  })}
                  {allSpecies.length > 6 && (
                    <div className="text-muted-foreground">+{allSpecies.length - 6} more species</div>
                  )}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Selected Species Info */}
      {selectedSpecies && (
        <Card className="mt-4">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">{selectedSpecies.name}</CardTitle>
              <Button size="sm" variant="ghost" onClick={() => setSelectedSpecies(null)}>
                ×
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground italic">{selectedSpecies.scientificName}</p>
              <div className="flex items-center gap-2">
                <Badge variant="outline">{selectedSpecies.conservationStatus}</Badge>
                <Badge variant="secondary">{selectedSpecies.category}</Badge>
              </div>
              <p className="text-sm">{selectedSpecies.description}</p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Habitat:</span>
                  <p className="text-muted-foreground">{selectedSpecies.habitat}</p>
                </div>
                <div>
                  <span className="font-medium">Depth:</span>
                  <p className="text-muted-foreground">{selectedSpecies.depth}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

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
