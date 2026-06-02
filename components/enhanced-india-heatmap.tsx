"use client"

import { useEffect, useRef, useState } from "react"
import {
  Thermometer,
  Waves,
  Fish,
  Info,
  Layers,
  Eye,
  EyeOff,
  MapPin,
  Zap,
  Activity,
  Search,
  Filter,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface EnhancedHeatmapData {
  lat: number
  lng: number
  intensity: number
  temperature: number
  biodiversity: number
  species: string[]
  location: string
  depth: string
  salinity: string
  currentSpeed: number
  protectedArea: boolean
  threatLevel: "Low" | "Medium" | "High"
  researchStations: number
  touristActivity: "Low" | "Medium" | "High"
  fishingActivity: "Low" | "Medium" | "High"
  pollutionLevel: number
}

export function EnhancedIndiaHeatmap() {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const [heatmapType, setHeatmapType] = useState<"temperature" | "biodiversity" | "species" | "threats" | "activity">(
    "temperature",
  )
  const [isLoading, setIsLoading] = useState(true)
  const [selectedPoint, setSelectedPoint] = useState<EnhancedHeatmapData | null>(null)
  const [opacity, setOpacity] = useState([0.7])
  const [showLegend, setShowLegend] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [animationSpeed, setAnimationSpeed] = useState([1])
  const [showAnimations, setShowAnimations] = useState(true)
  const [mapStyle, setMapStyle] = useState<"satellite" | "hybrid" | "terrain" | "ocean">("hybrid")

  // Enhanced India Southern Coast heatmap data with more species and details
  const enhancedHeatmapData: EnhancedHeatmapData[] = [
    // Kerala Coast - Enhanced with more species
    {
      lat: 8.5241,
      lng: 76.9366,
      intensity: 0.95,
      temperature: 28.5,
      biodiversity: 95,
      species: [
        "Green Sea Turtle",
        "Whale Shark",
        "Manta Ray",
        "Dugong",
        "Spinner Dolphin",
        "Giant Trevally",
        "Napoleon Wrasse",
        "Coral Grouper",
      ],
      location: "Kochi Marine Sanctuary",
      depth: "5-200m",
      salinity: "34-36 ppt",
      currentSpeed: 2.3,
      protectedArea: true,
      threatLevel: "Medium",
      researchStations: 3,
      touristActivity: "High",
      fishingActivity: "Medium",
      pollutionLevel: 3.2,
    },
    {
      lat: 9.9312,
      lng: 76.2673,
      intensity: 0.88,
      temperature: 27.8,
      biodiversity: 92,
      species: [
        "Bottlenose Dolphin",
        "Sea Otter",
        "Parrotfish",
        "Hawksbill Turtle",
        "Reef Shark",
        "Moray Eel",
        "Angelfish",
        "Butterflyfish",
        "Clownfish",
      ],
      location: "Kozhikode Reef Complex",
      depth: "2-150m",
      salinity: "33-35 ppt",
      currentSpeed: 1.8,
      protectedArea: false,
      threatLevel: "Medium",
      researchStations: 2,
      touristActivity: "Medium",
      fishingActivity: "High",
      pollutionLevel: 4.1,
    },
    {
      lat: 8.0883,
      lng: 77.0514,
      intensity: 0.82,
      temperature: 29.2,
      biodiversity: 89,
      species: [
        "Clownfish",
        "Blue Tang",
        "Coral",
        "Triggerfish",
        "Pufferfish",
        "Lionfish",
        "Seahorse",
        "Octopus",
        "Cuttlefish",
      ],
      location: "Kollam Coral Gardens",
      depth: "1-80m",
      salinity: "34-36 ppt",
      currentSpeed: 1.5,
      protectedArea: true,
      threatLevel: "Low",
      researchStations: 1,
      touristActivity: "Low",
      fishingActivity: "Low",
      pollutionLevel: 2.1,
    },

    // Tamil Nadu Coast - Enhanced
    {
      lat: 13.0827,
      lng: 80.2707,
      intensity: 0.91,
      temperature: 28.9,
      biodiversity: 94,
      species: [
        "Great White Shark",
        "Hammerhead Shark",
        "Tuna",
        "Marlin",
        "Sailfish",
        "Barracuda",
        "Mako Shark",
        "Tiger Shark",
        "Bull Shark",
        "Whale Shark",
      ],
      location: "Chennai Deep Sea Zone",
      depth: "50-500m",
      salinity: "35-37 ppt",
      currentSpeed: 3.2,
      protectedArea: false,
      threatLevel: "High",
      researchStations: 4,
      touristActivity: "High",
      fishingActivity: "High",
      pollutionLevel: 5.8,
    },
    {
      lat: 11.9416,
      lng: 79.8083,
      intensity: 0.86,
      temperature: 29.5,
      biodiversity: 88,
      species: [
        "Jellyfish",
        "Seahorse",
        "Angelfish",
        "Wrasse",
        "Grouper",
        "Snapper",
        "Emperor Fish",
        "Sweetlips",
        "Fusilier",
      ],
      location: "Pondicherry Marine Park",
      depth: "3-120m",
      salinity: "34-36 ppt",
      currentSpeed: 2.1,
      protectedArea: true,
      threatLevel: "Low",
      researchStations: 2,
      touristActivity: "Medium",
      fishingActivity: "Medium",
      pollutionLevel: 3.5,
    },
    {
      lat: 10.7905,
      lng: 79.8378,
      intensity: 0.84,
      temperature: 28.7,
      biodiversity: 90,
      species: [
        "Napoleon Wrasse",
        "Grouper",
        "Triggerfish",
        "Parrotfish",
        "Surgeonfish",
        "Damselfish",
        "Cardinalfish",
        "Goby",
        "Blenny",
      ],
      location: "Nagapattinam Fishing Grounds",
      depth: "10-200m",
      salinity: "33-35 ppt",
      currentSpeed: 2.8,
      protectedArea: false,
      threatLevel: "Medium",
      researchStations: 1,
      touristActivity: "Low",
      fishingActivity: "High",
      pollutionLevel: 4.3,
    },
    {
      lat: 9.2648,
      lng: 79.845,
      intensity: 0.79,
      temperature: 29.8,
      biodiversity: 85,
      species: [
        "Pufferfish",
        "Butterflyfish",
        "Moray Eel",
        "Stingray",
        "Electric Ray",
        "Guitarfish",
        "Skate",
        "Flounder",
        "Sole",
      ],
      location: "Rameswaram Coral Reef",
      depth: "2-100m",
      salinity: "35-37 ppt",
      currentSpeed: 1.9,
      protectedArea: true,
      threatLevel: "Medium",
      researchStations: 2,
      touristActivity: "High",
      fishingActivity: "Medium",
      pollutionLevel: 3.8,
    },
    {
      lat: 8.0883,
      lng: 77.5385,
      intensity: 0.75,
      temperature: 30.1,
      biodiversity: 82,
      species: [
        "Lionfish",
        "Scorpionfish",
        "Filefish",
        "Boxfish",
        "Cowfish",
        "Trunkfish",
        "Porcupinefish",
        "Balloonfish",
      ],
      location: "Kanyakumari Tip",
      depth: "5-150m",
      salinity: "34-36 ppt",
      currentSpeed: 3.5,
      protectedArea: false,
      threatLevel: "High",
      researchStations: 1,
      touristActivity: "High",
      fishingActivity: "Medium",
      pollutionLevel: 4.7,
    },

    // Karnataka Coast - Enhanced
    {
      lat: 14.85,
      lng: 74.124,
      intensity: 0.87,
      temperature: 27.5,
      biodiversity: 91,
      species: [
        "Humpback Whale",
        "Dolphin",
        "Sea Turtle",
        "Pilot Whale",
        "Sperm Whale",
        "Orca",
        "Beaked Whale",
        "Porpoise",
        "Dugong",
      ],
      location: "Karwar Whale Sanctuary",
      depth: "100-1000m",
      salinity: "34-36 ppt",
      currentSpeed: 2.7,
      protectedArea: true,
      threatLevel: "Low",
      researchStations: 3,
      touristActivity: "Medium",
      fishingActivity: "Low",
      pollutionLevel: 2.3,
    },
    {
      lat: 13.3409,
      lng: 74.7421,
      intensity: 0.89,
      temperature: 28.2,
      biodiversity: 93,
      species: [
        "Manta Ray",
        "Whale Shark",
        "Octopus",
        "Giant Pacific Octopus",
        "Cuttlefish",
        "Squid",
        "Nautilus",
        "Sea Angel",
        "Sea Butterfly",
      ],
      location: "Udupi Manta Point",
      depth: "20-300m",
      salinity: "35-37 ppt",
      currentSpeed: 2.4,
      protectedArea: true,
      threatLevel: "Low",
      researchStations: 2,
      touristActivity: "Medium",
      fishingActivity: "Low",
      pollutionLevel: 2.8,
    },
    {
      lat: 12.9141,
      lng: 74.856,
      intensity: 0.92,
      temperature: 28.0,
      biodiversity: 96,
      species: [
        "Blue Whale",
        "Sperm Whale",
        "Pilot Whale",
        "Fin Whale",
        "Sei Whale",
        "Minke Whale",
        "Gray Whale",
        "Right Whale",
        "Bowhead Whale",
      ],
      location: "Mangalore Deep Waters",
      depth: "200-2000m",
      salinity: "34-36 ppt",
      currentSpeed: 3.8,
      protectedArea: true,
      threatLevel: "Medium",
      researchStations: 4,
      touristActivity: "Low",
      fishingActivity: "Medium",
      pollutionLevel: 3.1,
    },

    // Goa Coast - Enhanced
    {
      lat: 15.2993,
      lng: 74.124,
      intensity: 0.94,
      temperature: 27.8,
      biodiversity: 97,
      species: [
        "Leopard Seal",
        "Electric Ray",
        "Crown-of-thorns",
        "Sea Star",
        "Sea Urchin",
        "Sea Cucumber",
        "Coral",
        "Sponge",
        "Anemone",
        "Hydroid",
      ],
      location: "Panaji Marine Reserve",
      depth: "5-250m",
      salinity: "33-35 ppt",
      currentSpeed: 2.1,
      protectedArea: true,
      threatLevel: "Low",
      researchStations: 5,
      touristActivity: "High",
      fishingActivity: "Low",
      pollutionLevel: 2.5,
    },
    {
      lat: 15.553,
      lng: 73.7527,
      intensity: 0.9,
      temperature: 28.1,
      biodiversity: 94,
      species: [
        "Frogfish",
        "Boxfish",
        "Wrasse",
        "Cleaner Wrasse",
        "Fairy Wrasse",
        "Parrot Wrasse",
        "Hogfish",
        "Razorfish",
        "Pencil Wrasse",
      ],
      location: "Mapusa Reef System",
      depth: "3-180m",
      salinity: "34-36 ppt",
      currentSpeed: 1.7,
      protectedArea: false,
      threatLevel: "Medium",
      researchStations: 2,
      touristActivity: "High",
      fishingActivity: "Medium",
      pollutionLevel: 3.9,
    },

    // Maharashtra Coast - Enhanced
    {
      lat: 16.216,
      lng: 73.258,
      intensity: 0.81,
      temperature: 27.2,
      biodiversity: 87,
      species: ["Penguin", "Seal", "Crab", "Lobster", "Shrimp", "Krill", "Copepod", "Barnacle", "Mussel", "Oyster"],
      location: "Ratnagiri Coastal Zone",
      depth: "1-100m",
      salinity: "32-34 ppt",
      currentSpeed: 2.3,
      protectedArea: false,
      threatLevel: "Medium",
      researchStations: 1,
      touristActivity: "Low",
      fishingActivity: "High",
      pollutionLevel: 4.5,
    },
    {
      lat: 18.922,
      lng: 72.8347,
      intensity: 0.83,
      temperature: 27.9,
      biodiversity: 88,
      species: ["Shark", "Ray", "Tuna", "Mackerel", "Sardine", "Anchovy", "Pomfret", "Kingfish", "Snapper", "Grouper"],
      location: "Mumbai Harbor Complex",
      depth: "10-300m",
      salinity: "33-35 ppt",
      currentSpeed: 3.1,
      protectedArea: false,
      threatLevel: "High",
      researchStations: 6,
      touristActivity: "High",
      fishingActivity: "High",
      pollutionLevel: 7.2,
    },

    // Andhra Pradesh Coast - Enhanced
    {
      lat: 17.6868,
      lng: 83.2185,
      intensity: 0.85,
      temperature: 28.8,
      biodiversity: 90,
      species: [
        "Olive Ridley Turtle",
        "Horseshoe Crab",
        "Hilsa",
        "Indian Salmon",
        "Pomfret",
        "Seer Fish",
        "King Fish",
        "Red Snapper",
        "Grouper",
      ],
      location: "Visakhapatnam Marine Sanctuary",
      depth: "5-400m",
      salinity: "34-36 ppt",
      currentSpeed: 2.6,
      protectedArea: true,
      threatLevel: "Medium",
      researchStations: 3,
      touristActivity: "Medium",
      fishingActivity: "High",
      pollutionLevel: 4.8,
    },
    {
      lat: 16.5062,
      lng: 81.804,
      intensity: 0.78,
      temperature: 29.3,
      biodiversity: 84,
      species: ["Pomfret", "Mackerel", "Sardine", "Tuna", "Barracuda", "Kingfish", "Croaker", "Catfish", "Eel"],
      location: "Kakinada Fishing Zone",
      depth: "8-200m",
      salinity: "33-35 ppt",
      currentSpeed: 2.2,
      protectedArea: false,
      threatLevel: "High",
      researchStations: 1,
      touristActivity: "Low",
      fishingActivity: "High",
      pollutionLevel: 5.3,
    },
    {
      lat: 14.4426,
      lng: 79.9865,
      intensity: 0.74,
      temperature: 29.7,
      biodiversity: 81,
      species: ["Prawn", "Crab", "Lobster", "Shrimp", "Scallop", "Clam", "Mussel", "Oyster", "Cockle"],
      location: "Nellore Shellfish Beds",
      depth: "2-50m",
      salinity: "32-34 ppt",
      currentSpeed: 1.4,
      protectedArea: false,
      threatLevel: "Medium",
      researchStations: 1,
      touristActivity: "Low",
      fishingActivity: "High",
      pollutionLevel: 4.1,
    },

    // Odisha Coast - Enhanced
    {
      lat: 19.8135,
      lng: 85.8312,
      intensity: 0.88,
      temperature: 28.4,
      biodiversity: 92,
      species: [
        "Olive Ridley Turtle",
        "Horseshoe Crab",
        "Dugong",
        "Irrawaddy Dolphin",
        "Finless Porpoise",
        "Ganges River Dolphin",
        "Hilsa",
        "Indian Shad",
      ],
      location: "Puri Turtle Nesting Beach",
      depth: "1-150m",
      salinity: "33-35 ppt",
      currentSpeed: 2.8,
      protectedArea: true,
      threatLevel: "Medium",
      researchStations: 4,
      touristActivity: "High",
      fishingActivity: "Medium",
      pollutionLevel: 3.7,
    },
    {
      lat: 20.9517,
      lng: 86.7009,
      intensity: 0.83,
      temperature: 28.1,
      biodiversity: 89,
      species: [
        "Hilsa",
        "Pomfret",
        "King Crab",
        "Mud Crab",
        "Blue Swimming Crab",
        "Mantis Shrimp",
        "Razor Clam",
        "Blood Clam",
      ],
      location: "Balasore Estuary",
      depth: "3-80m",
      salinity: "28-32 ppt",
      currentSpeed: 1.9,
      protectedArea: false,
      threatLevel: "Medium",
      researchStations: 2,
      touristActivity: "Low",
      fishingActivity: "High",
      pollutionLevel: 4.6,
    },

    // West Bengal Coast - Enhanced
    {
      lat: 21.8045,
      lng: 87.7523,
      intensity: 0.8,
      temperature: 27.8,
      biodiversity: 86,
      species: [
        "Ganges River Dolphin",
        "Hilsa",
        "Prawn",
        "Mudskipper",
        "Fiddler Crab",
        "Mangrove Crab",
        "Horseshoe Crab",
        "Estuarine Crocodile",
      ],
      location: "Digha Marine Sanctuary",
      depth: "2-60m",
      salinity: "25-30 ppt",
      currentSpeed: 1.6,
      protectedArea: true,
      threatLevel: "High",
      researchStations: 2,
      touristActivity: "High",
      fishingActivity: "Medium",
      pollutionLevel: 5.1,
    },
    {
      lat: 22.5726,
      lng: 88.3639,
      intensity: 0.82,
      temperature: 28.2,
      biodiversity: 88,
      species: [
        "Mudskipper",
        "Fiddler Crab",
        "Mangrove species",
        "Spotted Deer",
        "Royal Bengal Tiger",
        "Saltwater Crocodile",
        "Monitor Lizard",
        "Water Snake",
      ],
      location: "Sundarbans Mangrove Complex",
      depth: "1-40m",
      salinity: "15-25 ppt",
      currentSpeed: 2.4,
      protectedArea: true,
      threatLevel: "Medium",
      researchStations: 3,
      touristActivity: "Medium",
      fishingActivity: "Low",
      pollutionLevel: 3.4,
    },
  ]

  const filteredData = enhancedHeatmapData.filter(
    (point) =>
      point.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      point.species.some((species) => species.toLowerCase().includes(searchTerm.toLowerCase())),
  )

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

      // Initialize map with Google Maps-like styling
      const map = L.map(mapRef.current!, {
        center: [15.0, 76.0],
        zoom: 6,
        zoomControl: false,
        attributionControl: false,
      })

      const layers = {
        satellite: L.tileLayer(
          "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
          { attribution: "© Esri", maxZoom: 18 },
        ),
        hybrid: L.tileLayer("https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}", {
          attribution: "© Google",
          maxZoom: 20,
        }),
        terrain: L.tileLayer("https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}", {
          attribution: "© Google",
          maxZoom: 15,
        }),
        ocean: L.tileLayer(
          "https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Base/MapServer/tile/{z}/{y}/{x}",
          { attribution: "© Esri", maxZoom: 16 },
        ),
      }

      layers[mapStyle].addTo(map)

      const zoomControl = L.control
        .zoom({
          position: "bottomright",
        })
        .addTo(map)

      // Create animated heatmap points
      const createAnimatedHeatmapPoints = (type: string) => {
        return filteredData.map((point, index) => {
          let intensity = point.intensity
          let color = "#059669"
          let size = 15

          switch (type) {
            case "temperature":
              intensity = (point.temperature - 25) / 8
              color = point.temperature > 29 ? "#ef4444" : point.temperature > 28 ? "#f59e0b" : "#10b981"
              size = 12 + (point.temperature - 25) * 3
              break
            case "biodiversity":
              intensity = point.biodiversity / 100
              color = point.biodiversity > 90 ? "#059669" : point.biodiversity > 80 ? "#10b981" : "#3b82f6"
              size = 10 + (point.biodiversity / 100) * 25
              break
            case "species":
              intensity = point.species.length / 10
              color = point.species.length > 8 ? "#8b5cf6" : point.species.length > 5 ? "#3b82f6" : "#6b7280"
              size = 8 + point.species.length * 2
              break
            case "threats":
              intensity = point.threatLevel === "High" ? 0.9 : point.threatLevel === "Medium" ? 0.6 : 0.3
              color = point.threatLevel === "High" ? "#ef4444" : point.threatLevel === "Medium" ? "#f59e0b" : "#10b981"
              size = point.threatLevel === "High" ? 20 : point.threatLevel === "Medium" ? 15 : 10
              break
            case "activity":
              const activityScore =
                ((point.touristActivity === "High" ? 3 : point.touristActivity === "Medium" ? 2 : 1) +
                  (point.fishingActivity === "High" ? 3 : point.fishingActivity === "Medium" ? 2 : 1) +
                  point.researchStations) /
                9
              intensity = activityScore
              color = activityScore > 0.7 ? "#8b5cf6" : activityScore > 0.4 ? "#3b82f6" : "#6b7280"
              size = 8 + activityScore * 20
              break
          }

          return { ...point, intensity, color, size, animationDelay: index * 100 }
        })
      }

      const addAnimatedHeatmapLayer = (type: string) => {
        // Clear existing markers
        map.eachLayer((layer) => {
          if (layer instanceof L.CircleMarker) {
            map.removeLayer(layer)
          }
        })

        const points = createAnimatedHeatmapPoints(type)

        points.forEach((point, index) => {
          // Create main circle with animation
          const circle = L.circleMarker([point.lat, point.lng], {
            radius: point.size,
            fillColor: point.color,
            color: point.color,
            weight: 2,
            opacity: opacity[0],
            fillOpacity: opacity[0] * 0.7,
            className: showAnimations ? "animated-marker" : "",
          }).addTo(map)

          // Add pulsing effect for high-value points
          if (point.intensity > 0.8 && showAnimations) {
            const pulseCircle = L.circleMarker([point.lat, point.lng], {
              radius: point.size * 1.5,
              fillColor: point.color,
              color: point.color,
              weight: 1,
              opacity: 0.3,
              fillOpacity: 0.1,
              className: "pulse-marker",
            }).addTo(map)

            // Animate pulse
            setTimeout(() => {
              if (pulseCircle._path) {
                pulseCircle._path.style.animation = `pulse ${2 / animationSpeed[0]}s infinite`
              }
            }, point.animationDelay)
          }

          // Enhanced popup with more information
          const popupContent = `
            <div class="p-4 min-w-[320px] max-w-[400px]">
              <div class="flex items-center justify-between mb-3">
                <h3 class="font-bold text-lg text-emerald-700">${point.location}</h3>
                ${point.protectedArea ? '<span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Protected</span>' : ""}
              </div>
              
              <div class="grid grid-cols-2 gap-3 mb-4 text-sm">
                <div class="bg-orange-50 p-2 rounded">
                  <span class="font-medium text-gray-600">Temperature:</span>
                  <p class="text-orange-600 font-semibold">${point.temperature}°C</p>
                </div>
                <div class="bg-green-50 p-2 rounded">
                  <span class="font-medium text-gray-600">Biodiversity:</span>
                  <p class="text-green-600 font-semibold">${point.biodiversity}%</p>
                </div>
                <div class="bg-blue-50 p-2 rounded">
                  <span class="font-medium text-gray-600">Depth:</span>
                  <p class="text-blue-600 font-semibold">${point.depth}</p>
                </div>
                <div class="bg-purple-50 p-2 rounded">
                  <span class="font-medium text-gray-600">Threat Level:</span>
                  <p class="font-semibold ${point.threatLevel === "High" ? "text-red-600" : point.threatLevel === "Medium" ? "text-yellow-600" : "text-green-600"}">${point.threatLevel}</p>
                </div>
              </div>

              <div class="mb-4">
                <span class="font-medium text-gray-600 block mb-2">Marine Species (${point.species.length}):</span>
                <div class="flex flex-wrap gap-1 max-h-20 overflow-y-auto">
                  ${point.species
                    .slice(0, 8)
                    .map(
                      (species) =>
                        `<span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">${species}</span>`,
                    )
                    .join("")}
                  ${point.species.length > 8 ? `<span class="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">+${point.species.length - 8} more</span>` : ""}
                </div>
              </div>

              <div class="grid grid-cols-3 gap-2 text-xs mb-3">
                <div class="text-center">
                  <p class="font-medium text-gray-600">Tourism</p>
                  <p class="font-semibold ${point.touristActivity === "High" ? "text-red-600" : point.touristActivity === "Medium" ? "text-yellow-600" : "text-green-600"}">${point.touristActivity}</p>
                </div>
                <div class="text-center">
                  <p class="font-medium text-gray-600">Fishing</p>
                  <p class="font-semibold ${point.fishingActivity === "High" ? "text-red-600" : point.fishingActivity === "Medium" ? "text-yellow-600" : "text-green-600"}">${point.fishingActivity}</p>
                </div>
                <div class="text-center">
                  <p class="font-medium text-gray-600">Research</p>
                  <p class="font-semibold text-blue-600">${point.researchStations} stations</p>
                </div>
              </div>

              <div class="text-xs text-gray-500 pt-2 border-t">
                <p>Coordinates: ${point.lat.toFixed(4)}, ${point.lng.toFixed(4)}</p>
                <p>Salinity: ${point.salinity} | Current: ${point.currentSpeed} m/s</p>
              </div>
            </div>
          `

          circle.bindPopup(popupContent, {
            maxWidth: 400,
            className: "custom-popup",
          })

          circle.on("click", () => {
            setSelectedPoint(point)
          })

          // Add entrance animation
          if (showAnimations) {
            setTimeout(() => {
              if (circle._path) {
                circle._path.style.animation = `fadeInScale 0.6s ease-out`
              }
            }, point.animationDelay)
          }
        })
      }

      const addDetailedCoastline = () => {
        const detailedCoastline = [
          [8.0883, 77.0514],
          [8.2, 76.95],
          [8.4, 76.92],
          [8.5241, 76.9366],
          [8.7, 76.85],
          [9.0, 76.8],
          [9.3, 76.75],
          [9.6, 76.7],
          [9.9312, 76.2673],
          [10.2, 76.0],
          [10.5, 75.8],
          [11.0, 75.5],
          [11.5, 75.2],
          [12.0, 74.9],
          [12.5, 74.8],
          [12.9141, 74.856],
          [13.3409, 74.7421],
          [13.8, 74.6],
          [14.2, 74.4],
          [14.85, 74.124],
          [15.2993, 74.124],
          [15.553, 73.7527],
          [16.0, 73.5],
          [16.216, 73.258],
          [17.0, 73.0],
          [18.0, 72.9],
          [18.922, 72.8347],
          [19.5, 85.0],
          [19.8135, 85.8312],
          [20.5, 86.5],
          [20.9517, 86.7009],
          [21.5, 87.5],
          [21.8045, 87.7523],
          [22.2, 88.0],
          [22.5726, 88.3639],
        ]

        L.polyline(detailedCoastline as [number, number][], {
          color: "#1f2937",
          weight: 3,
          opacity: 0.8,
          dashArray: "8, 4",
          className: showAnimations ? "animated-coastline" : "",
        }).addTo(map)
      }

      const addEnhancedProtectedAreas = () => {
        const protectedAreas = [
          { name: "Gulf of Mannar Marine National Park", center: [9.05, 79.15], radius: 25000, color: "#059669" },
          { name: "Mahatma Gandhi Marine National Park", center: [11.55, 92.65], radius: 15000, color: "#0891b2" },
          { name: "Gahirmatha Marine Sanctuary", center: [20.7, 87.0], radius: 20000, color: "#7c3aed" },
          { name: "Sundarbans National Park", center: [22.0, 88.8], radius: 30000, color: "#dc2626" },
          { name: "Kochi Marine Sanctuary", center: [8.5241, 76.9366], radius: 12000, color: "#059669" },
        ]

        protectedAreas.forEach((area, index) => {
          const circle = L.circle(area.center as [number, number], {
            radius: area.radius,
            color: area.color,
            fillColor: area.color,
            fillOpacity: 0.15,
            weight: 2,
            dashArray: "10, 5",
            className: showAnimations ? "protected-area" : "",
          }).addTo(map)

          circle.bindTooltip(area.name, {
            permanent: false,
            direction: "top",
            className: "custom-tooltip",
          })

          // Add animation delay
          if (showAnimations) {
            setTimeout(() => {
              if (circle._path) {
                circle._path.style.animation = `fadeIn 1s ease-out`
              }
            }, index * 200)
          }
        })
      }

      addDetailedCoastline()
      addEnhancedProtectedAreas()
      addAnimatedHeatmapLayer(heatmapType)

      mapInstanceRef.current = {
        map,
        addAnimatedHeatmapLayer,
        layers,
        switchLayer: (newStyle: string) => {
          Object.values(layers).forEach((layer) => map.removeLayer(layer))
          layers[newStyle as keyof typeof layers].addTo(map)
        },
      }

      setIsLoading(false)
    }

    initMap()

    return () => {
      if (mapInstanceRef.current?.map) {
        mapInstanceRef.current.map.remove()
      }
    }
  }, [heatmapType, opacity, searchTerm, animationSpeed, showAnimations, mapStyle])

  const getEnhancedStats = () => {
    const data = filteredData
    const avgTemp = data.reduce((sum, point) => sum + point.temperature, 0) / data.length
    const avgBiodiversity = data.reduce((sum, point) => sum + point.biodiversity, 0) / data.length
    const totalSpecies = new Set(data.flatMap((point) => point.species)).size
    const hotspots = data.filter((point) => point.biodiversity > 90).length
    const protectedAreas = data.filter((point) => point.protectedArea).length
    const highThreatAreas = data.filter((point) => point.threatLevel === "High").length
    const researchStations = data.reduce((sum, point) => sum + point.researchStations, 0)

    return { avgTemp, avgBiodiversity, totalSpecies, hotspots, protectedAreas, highThreatAreas, researchStations }
  }

  const stats = getEnhancedStats()

  const getHeatmapColor = (type: string) => {
    switch (type) {
      case "temperature":
        return "from-blue-500 via-green-500 to-red-500"
      case "biodiversity":
        return "from-gray-400 via-blue-500 to-green-500"
      case "species":
        return "from-gray-400 via-blue-500 to-purple-500"
      case "threats":
        return "from-green-500 via-yellow-500 to-red-500"
      case "activity":
        return "from-gray-400 via-blue-500 to-purple-500"
      default:
        return "from-blue-500 to-green-500"
    }
  }

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center">
              <Thermometer className="h-6 w-6 text-white" />
            </div>
            <div>
              <CardTitle className="text-3xl bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                India Coastal Marine Analytics
              </CardTitle>
              <p className="text-muted-foreground text-lg">
                Real-time marine biodiversity, temperature patterns, and conservation insights across India's coastline
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Enhanced Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Layers className="h-4 w-4" />
                Heat Map Type
              </label>
              <Select value={heatmapType} onValueChange={(value: any) => setHeatmapType(value)}>
                <SelectTrigger>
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
                  <SelectItem value="threats">
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4" />
                      Threat Level
                    </div>
                  </SelectItem>
                  <SelectItem value="activity">
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4" />
                      Human Activity
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Map Style
              </label>
              <Select
                value={mapStyle}
                onValueChange={(value: any) => {
                  setMapStyle(value)
                  if (mapInstanceRef.current?.switchLayer) {
                    mapInstanceRef.current.switchLayer(value)
                  }
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                  <SelectItem value="satellite">Satellite</SelectItem>
                  <SelectItem value="terrain">Terrain</SelectItem>
                  <SelectItem value="ocean">Ocean</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Search Locations/Species</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Animation Controls</label>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAnimations(!showAnimations)}
                  className={cn("flex-1", showAnimations && "bg-primary text-primary-foreground")}
                >
                  {showAnimations ? "Animations On" : "Animations Off"}
                </Button>
              </div>
            </div>
          </div>

          {/* Enhanced Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-6">
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 text-center border border-orange-200">
              <div className="text-2xl font-bold text-orange-600">{stats.avgTemp.toFixed(1)}°C</div>
              <div className="text-sm text-muted-foreground">Avg Temp</div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 text-center border border-green-200">
              <div className="text-2xl font-bold text-green-600">{stats.avgBiodiversity.toFixed(0)}%</div>
              <div className="text-sm text-muted-foreground">Biodiversity</div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4 text-center border border-blue-200">
              <div className="text-2xl font-bold text-blue-600">{stats.totalSpecies}</div>
              <div className="text-sm text-muted-foreground">Species</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 text-center border border-purple-200">
              <div className="text-2xl font-bold text-purple-600">{stats.hotspots}</div>
              <div className="text-sm text-muted-foreground">Hotspots</div>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-4 text-center border border-emerald-200">
              <div className="text-2xl font-bold text-emerald-600">{stats.protectedAreas}</div>
              <div className="text-sm text-muted-foreground">Protected</div>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-4 text-center border border-red-200">
              <div className="text-2xl font-bold text-red-600">{stats.highThreatAreas}</div>
              <div className="text-sm text-muted-foreground">High Risk</div>
            </div>
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-4 text-center border border-cyan-200">
              <div className="text-2xl font-bold text-cyan-600">{stats.researchStations}</div>
              <div className="text-sm text-muted-foreground">Research</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Map and Enhanced Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Enhanced Map */}
        <div className="lg:col-span-3">
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="relative">
                <div
                  ref={mapRef}
                  className="w-full h-[700px] bg-gradient-to-br from-blue-100 to-green-100 rounded-lg"
                />

                {isLoading && (
                  <div className="absolute inset-0 bg-background/90 backdrop-blur-sm flex items-center justify-center rounded-lg">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                      <p className="text-lg font-medium">Loading Enhanced Heat Map...</p>
                      <p className="text-sm text-muted-foreground">Preparing marine data visualization</p>
                    </div>
                  </div>
                )}

                {/* Enhanced Map Controls */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                  <div className="font-semibold text-lg text-blue-700 mb-1">India Coastal Marine Zone</div>
                  <div className="text-sm text-muted-foreground">Real-time Biodiversity Analytics</div>
                  <div className="text-xs text-muted-foreground mt-2">Showing {filteredData.length} locations</div>
                </div>

                {/* Animation Controls */}
                <div className="absolute top-4 right-4 space-y-2">
                  <div className="bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium">Opacity</span>
                      <span className="text-xs text-muted-foreground">{Math.round(opacity[0] * 100)}%</span>
                    </div>
                    <Slider value={opacity} onValueChange={setOpacity} max={1} min={0.1} step={0.1} className="w-24" />
                  </div>

                  {showAnimations && (
                    <div className="bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm font-medium">Speed</span>
                        <span className="text-xs text-muted-foreground">{animationSpeed[0]}x</span>
                      </div>
                      <Slider
                        value={animationSpeed}
                        onValueChange={setAnimationSpeed}
                        max={3}
                        min={0.5}
                        step={0.5}
                        className="w-24"
                      />
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Sidebar */}
        <div className="space-y-6">
          {/* Enhanced Legend */}
          {showLegend && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Eye className="h-5 w-5" />
                    Legend
                  </CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => setShowLegend(false)}>
                    <EyeOff className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">
                      {heatmapType === "temperature"
                        ? "Temperature (°C)"
                        : heatmapType === "biodiversity"
                          ? "Biodiversity (%)"
                          : heatmapType === "species"
                            ? "Species Count"
                            : heatmapType === "threats"
                              ? "Threat Level"
                              : "Human Activity"}
                    </span>
                  </div>
                  <div className={`h-4 rounded-lg bg-gradient-to-r ${getHeatmapColor(heatmapType)}`}></div>
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>Low</span>
                    <span>Medium</span>
                    <span>High</span>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-emerald-600 animate-pulse"></div>
                    <span>Marine Protected Areas</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-1 bg-gray-700 border-dashed border-t-2"></div>
                    <span>Detailed Coastline</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-blue-500 animate-bounce"></div>
                    <span>High Biodiversity Zones</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Enhanced Selected Point Info */}
          {selectedPoint && (
            <Card className="border-primary/20 bg-gradient-to-br from-blue-50 to-green-50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg text-blue-700">{selectedPoint.location}</CardTitle>
                  <Button size="sm" variant="ghost" onClick={() => setSelectedPoint(null)}>
                    ×
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-white/60 p-2 rounded">
                    <span className="text-muted-foreground">Temperature</span>
                    <p className="font-semibold text-orange-600">{selectedPoint.temperature}°C</p>
                  </div>
                  <div className="bg-white/60 p-2 rounded">
                    <span className="text-muted-foreground">Biodiversity</span>
                    <p className="font-semibold text-green-600">{selectedPoint.biodiversity}%</p>
                  </div>
                  <div className="bg-white/60 p-2 rounded">
                    <span className="text-muted-foreground">Depth</span>
                    <p className="font-semibold text-blue-600">{selectedPoint.depth}</p>
                  </div>
                  <div className="bg-white/60 p-2 rounded">
                    <span className="text-muted-foreground">Threat</span>
                    <p
                      className={cn(
                        "font-semibold",
                        selectedPoint.threatLevel === "High"
                          ? "text-red-600"
                          : selectedPoint.threatLevel === "Medium"
                            ? "text-yellow-600"
                            : "text-green-600",
                      )}
                    >
                      {selectedPoint.threatLevel}
                    </p>
                  </div>
                </div>

                <div>
                  <span className="text-sm font-medium text-muted-foreground block mb-2">
                    Marine Species ({selectedPoint.species.length}):
                  </span>
                  <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto">
                    {selectedPoint.species.slice(0, 6).map((species, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {species}
                      </Badge>
                    ))}
                    {selectedPoint.species.length > 6 && (
                      <Badge variant="outline" className="text-xs">
                        +{selectedPoint.species.length - 6} more
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="text-center bg-white/40 p-2 rounded">
                    <p className="font-medium text-gray-600">Tourism</p>
                    <p
                      className={cn(
                        "font-semibold",
                        selectedPoint.touristActivity === "High"
                          ? "text-red-600"
                          : selectedPoint.touristActivity === "Medium"
                            ? "text-yellow-600"
                            : "text-green-600",
                      )}
                    >
                      {selectedPoint.touristActivity}
                    </p>
                  </div>
                  <div className="text-center bg-white/40 p-2 rounded">
                    <p className="font-medium text-gray-600">Fishing</p>
                    <p
                      className={cn(
                        "font-semibold",
                        selectedPoint.fishingActivity === "High"
                          ? "text-red-600"
                          : selectedPoint.fishingActivity === "Medium"
                            ? "text-yellow-600"
                            : "text-green-600",
                      )}
                    >
                      {selectedPoint.fishingActivity}
                    </p>
                  </div>
                  <div className="text-center bg-white/40 p-2 rounded">
                    <p className="font-medium text-gray-600">Research</p>
                    <p className="font-semibold text-blue-600">{selectedPoint.researchStations}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Enhanced Insights */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Info className="h-5 w-5" />
                Marine Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                <p className="font-medium text-green-800 mb-1">🌊 Biodiversity Champions</p>
                <p className="text-green-700">Mangalore and Panaji lead with 96%+ marine biodiversity</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-200">
                <p className="font-medium text-orange-800 mb-1">🌡️ Temperature Hotspots</p>
                <p className="text-orange-700">
                  Kanyakumari shows highest temperatures (30.1°C) affecting coral health
                </p>
              </div>
              <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                <p className="font-medium text-blue-800 mb-1">🐋 Whale Migration Routes</p>
                <p className="text-blue-700">Karnataka coast serves as crucial whale migration corridor</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg border border-red-200">
                <p className="font-medium text-red-800 mb-1">⚠️ Conservation Alerts</p>
                <p className="text-red-700">Mumbai and Chennai require immediate pollution control measures</p>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                <Filter className="h-4 w-4 mr-2" />
                Filter by Protected Areas
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                <Zap className="h-4 w-4 mr-2" />
                Show High Threat Zones
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                <Activity className="h-4 w-4 mr-2" />
                Research Station Network
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Enhanced CSS for animations */}
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.2); opacity: 0.3; }
        }
        @keyframes fadeInScale {
          0% { transform: scale(0); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        .pulse-marker {
          animation: pulse 2s infinite;
        }
        .animated-marker {
          transition: all 0.3s ease;
        }
        .animated-marker:hover {
          transform: scale(1.1);
        }
        .animated-coastline {
          animation: fadeIn 2s ease-out;
        }
        .protected-area {
          animation: fadeIn 1s ease-out;
        }
        .custom-popup .leaflet-popup-content-wrapper {
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }
        .custom-tooltip {
          background: rgba(255,255,255,0.95);
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          font-weight: 500;
        }
      `}</style>

      {/* Leaflet CSS */}
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.7.1/dist/leaflet.css"
        integrity="sha512-xodZBNTC5n17Xt2atTPuE1HxjVMSvLVW9ocqUKLsCC5CXdbqCmblAshOMAS6/keqq/sMZMZ19scR4PsZChSR7A=="
        crossOrigin=""
      />
    </div>
  )
}
