"use client"

import { useState, useMemo } from "react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Area,
  AreaChart,
} from "recharts"
import { TrendingUp, TrendingDown, Fish, AlertTriangle, BarChart3 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { marineSpeciesDatabase } from "@/lib/species-database"

export function AnalyticsDashboard() {
  const [selectedTimeframe, setSelectedTimeframe] = useState("all")
  const [selectedCategory, setSelectedCategory] = useState("all")

  // Process data for various visualizations
  const processedData = useMemo(() => {
    let filteredSpecies = marineSpeciesDatabase

    if (selectedCategory !== "all") {
      filteredSpecies = filteredSpecies.filter((species) => species.category === selectedCategory)
    }

    // Conservation status distribution
    const conservationData = filteredSpecies.reduce(
      (acc, species) => {
        acc[species.conservationStatus] = (acc[species.conservationStatus] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    const conservationChartData = Object.entries(conservationData).map(([status, count]) => ({
      status,
      count,
      percentage: ((count / filteredSpecies.length) * 100).toFixed(1),
    }))

    // Population trends
    const trendData = filteredSpecies.reduce(
      (acc, species) => {
        acc[species.populationTrend] = (acc[species.populationTrend] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    const trendChartData = Object.entries(trendData).map(([trend, count]) => ({
      trend,
      count,
      percentage: ((count / filteredSpecies.length) * 100).toFixed(1),
    }))

    // Category distribution
    const categoryData = filteredSpecies.reduce(
      (acc, species) => {
        acc[species.category] = (acc[species.category] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    const categoryChartData = Object.entries(categoryData).map(([category, count]) => ({
      category,
      count,
      percentage: ((count / filteredSpecies.length) * 100).toFixed(1),
    }))

    // Population over time (aggregated)
    const populationOverTime = [2010, 2015, 2020, 2024].map((year) => {
      const yearData = { year }
      filteredSpecies.forEach((species) => {
        const dataPoint = species.populationData.find((d) => d.year === year)
        if (dataPoint) {
          yearData[species.name] = dataPoint.count
        }
      })
      return yearData
    })

    // Temperature correlation analysis
    const temperatureCorrelation = filteredSpecies.map((species) => {
      const avgTemp =
        species.temperatureCorrelation.reduce((sum, point) => sum + point.temperature, 0) /
        species.temperatureCorrelation.length
      const avgAbundance =
        species.temperatureCorrelation.reduce((sum, point) => sum + point.abundance, 0) /
        species.temperatureCorrelation.length

      return {
        name: species.name,
        temperature: avgTemp,
        abundance: avgAbundance,
        category: species.category,
        conservationStatus: species.conservationStatus,
      }
    })

    // Habitat distribution
    const habitatData = filteredSpecies.reduce(
      (acc, species) => {
        acc[species.habitat] = (acc[species.habitat] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    const habitatChartData = Object.entries(habitatData).map(([habitat, count]) => ({
      habitat,
      count,
      percentage: ((count / filteredSpecies.length) * 100).toFixed(1),
    }))

    // Depth distribution
    const depthRanges = ["0-50m", "50-200m", "200-1000m", "1000m+"]
    const depthData = depthRanges.map((range) => {
      let count = 0
      filteredSpecies.forEach((species) => {
        const depth = species.depth.toLowerCase()
        if (
          range === "0-50m" &&
          (depth.includes("0-") ||
            depth.includes("1-") ||
            depth.includes("2-") ||
            depth.includes("3-") ||
            depth.includes("4-") ||
            depth.includes("5-"))
        ) {
          count++
        } else if (range === "50-200m" && (depth.includes("50-") || depth.includes("100-") || depth.includes("150-"))) {
          count++
        } else if (
          range === "200-1000m" &&
          (depth.includes("200-") || depth.includes("300-") || depth.includes("500-"))
        ) {
          count++
        } else if (range === "1000m+" && (depth.includes("1000") || depth.includes("2000"))) {
          count++
        }
      })
      return { range, count }
    })

    return {
      conservationChartData,
      trendChartData,
      categoryChartData,
      populationOverTime,
      temperatureCorrelation,
      habitatChartData,
      depthData,
      totalSpecies: filteredSpecies.length,
      endangeredCount: filteredSpecies.filter((s) =>
        ["Critically Endangered", "Endangered", "Vulnerable"].includes(s.conservationStatus),
      ).length,
      increasingCount: filteredSpecies.filter((s) => s.populationTrend === "increasing").length,
      decreasingCount: filteredSpecies.filter((s) => s.populationTrend === "decreasing").length,
    }
  }, [selectedCategory])

  const categories = [...new Set(marineSpeciesDatabase.map((species) => species.category))]

  // Color schemes for charts
  const conservationColors = {
    "Critically Endangered": "#dc2626",
    Endangered: "#ea580c",
    Vulnerable: "#ca8a04",
    "Near Threatened": "#2563eb",
    "Least Concern": "#16a34a",
  }

  const trendColors = {
    increasing: "#16a34a",
    stable: "#2563eb",
    decreasing: "#dc2626",
    unknown: "#6b7280",
  }

  const categoryColors = ["#059669", "#10b981", "#3b82f6", "#8b5cf6", "#f59e0b", "#ef4444", "#06b6d4", "#84cc16"]

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-2xl">Marine Species Analytics</CardTitle>
              <CardDescription>
                Comprehensive data analysis and visualizations of marine biodiversity patterns, conservation status, and
                population trends
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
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

            <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="All Time" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="recent">Recent (2020-2024)</SelectItem>
                <SelectItem value="historical">Historical (2010-2020)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 text-center border border-blue-200">
              <div className="flex items-center justify-center mb-2">
                <Fish className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-blue-600">{processedData.totalSpecies}</div>
              <div className="text-sm text-muted-foreground">Total Species</div>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-4 text-center border border-red-200">
              <div className="flex items-center justify-center mb-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <div className="text-2xl font-bold text-red-600">{processedData.endangeredCount}</div>
              <div className="text-sm text-muted-foreground">At Risk</div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 text-center border border-green-200">
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-green-600">{processedData.increasingCount}</div>
              <div className="text-sm text-muted-foreground">Increasing</div>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 text-center border border-orange-200">
              <div className="flex items-center justify-center mb-2">
                <TrendingDown className="h-5 w-5 text-orange-600" />
              </div>
              <div className="text-2xl font-bold text-orange-600">{processedData.decreasingCount}</div>
              <div className="text-sm text-muted-foreground">Decreasing</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Charts */}
      <Tabs defaultValue="conservation" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="conservation">Conservation</TabsTrigger>
          <TabsTrigger value="population">Population</TabsTrigger>
          <TabsTrigger value="environment">Environment</TabsTrigger>
          <TabsTrigger value="distribution">Distribution</TabsTrigger>
          <TabsTrigger value="correlations">Correlations</TabsTrigger>
        </TabsList>

        <TabsContent value="conservation" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Conservation Status Pie Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Conservation Status Distribution</CardTitle>
                <CardDescription>Current conservation status of marine species</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={processedData.conservationChartData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ status, percentage }) => `${status}: ${percentage}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {processedData.conservationChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={conservationColors[entry.status] || "#6b7280"} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Population Trends Bar Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Population Trends</CardTitle>
                <CardDescription>Current population trend patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={processedData.trendChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="trend" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#059669">
                      {processedData.trendChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={trendColors[entry.trend] || "#6b7280"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Conservation Priority Matrix */}
          <Card>
            <CardHeader>
              <CardTitle>Conservation Priority Analysis</CardTitle>
              <CardDescription>Species categorized by conservation status and population trend</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <h4 className="font-semibold text-red-800 mb-2">Critical Priority</h4>
                  <div className="space-y-2">
                    {marineSpeciesDatabase
                      .filter(
                        (s) => s.conservationStatus === "Critically Endangered" && s.populationTrend === "decreasing",
                      )
                      .slice(0, 3)
                      .map((species) => (
                        <div key={species.id} className="text-sm">
                          <Badge variant="destructive" className="text-xs mr-2">
                            Critical
                          </Badge>
                          {species.name}
                        </div>
                      ))}
                  </div>
                </div>
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <h4 className="font-semibold text-orange-800 mb-2">High Priority</h4>
                  <div className="space-y-2">
                    {marineSpeciesDatabase
                      .filter(
                        (s) =>
                          s.conservationStatus === "Endangered" ||
                          (s.conservationStatus === "Vulnerable" && s.populationTrend === "decreasing"),
                      )
                      .slice(0, 3)
                      .map((species) => (
                        <div key={species.id} className="text-sm">
                          <Badge variant="secondary" className="text-xs mr-2 bg-orange-100 text-orange-800">
                            High
                          </Badge>
                          {species.name}
                        </div>
                      ))}
                  </div>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800 mb-2">Stable/Recovering</h4>
                  <div className="space-y-2">
                    {marineSpeciesDatabase
                      .filter((s) => s.populationTrend === "increasing")
                      .slice(0, 3)
                      .map((species) => (
                        <div key={species.id} className="text-sm">
                          <Badge variant="secondary" className="text-xs mr-2 bg-green-100 text-green-800">
                            Stable
                          </Badge>
                          {species.name}
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="population" className="space-y-6">
          {/* Population Over Time */}
          <Card>
            <CardHeader>
              <CardTitle>Population Trends Over Time</CardTitle>
              <CardDescription>Population changes from 2010 to 2024 for key species</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={processedData.populationOverTime}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip />
                  {marineSpeciesDatabase.slice(0, 5).map((species, index) => (
                    <Line
                      key={species.id}
                      type="monotone"
                      dataKey={species.name}
                      stroke={categoryColors[index]}
                      strokeWidth={2}
                      dot={{ r: 4 }}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Category Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Species by Category</CardTitle>
              <CardDescription>Distribution of species across different marine categories</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={processedData.categoryChartData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="category" type="category" width={120} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#059669">
                    {processedData.categoryChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={categoryColors[index % categoryColors.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="environment" className="space-y-6">
          {/* Temperature vs Abundance Scatter Plot */}
          <Card>
            <CardHeader>
              <CardTitle>Temperature vs Species Abundance</CardTitle>
              <CardDescription>Correlation between water temperature and species abundance</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <ScatterChart data={processedData.temperatureCorrelation}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="temperature" name="Temperature (°C)" />
                  <YAxis dataKey="abundance" name="Abundance %" />
                  <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                  <Scatter name="Species" dataKey="abundance" fill="#059669" />
                </ScatterChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Depth Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Depth Distribution</CardTitle>
              <CardDescription>Species distribution across different depth ranges</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={processedData.depthData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="range" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="count" stroke="#059669" fill="#059669" fillOpacity={0.6} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="distribution" className="space-y-6">
          {/* Habitat Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Habitat Distribution</CardTitle>
              <CardDescription>Species distribution across different marine habitats</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={processedData.habitatChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ habitat, percentage }) => `${habitat}: ${percentage}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {processedData.habitatChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={categoryColors[index % categoryColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Geographic Distribution Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Geographic Distribution Summary</CardTitle>
              <CardDescription>Most biodiverse marine regions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { region: "Indo-Pacific", species: 28, biodiversity: "95%" },
                  { region: "Atlantic Ocean", species: 22, biodiversity: "87%" },
                  { region: "Caribbean", species: 18, biodiversity: "82%" },
                  { region: "Mediterranean", species: 15, biodiversity: "78%" },
                  { region: "Arctic Ocean", species: 8, biodiversity: "65%" },
                  { region: "Southern Ocean", species: 12, biodiversity: "71%" },
                ].map((region) => (
                  <div key={region.region} className="bg-muted/30 rounded-lg p-4">
                    <h4 className="font-semibold mb-2">{region.region}</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Species Count:</span>
                        <span className="font-medium">{region.species}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Biodiversity Index:</span>
                        <span className="font-medium text-green-600">{region.biodiversity}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="correlations" className="space-y-6">
          {/* Environmental Factors Radar Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Environmental Factors Analysis</CardTitle>
              <CardDescription>
                Multi-dimensional analysis of environmental factors affecting marine species
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart
                  data={[
                    { factor: "Temperature", value: 85, fullMark: 100 },
                    { factor: "Salinity", value: 78, fullMark: 100 },
                    { factor: "Depth", value: 92, fullMark: 100 },
                    { factor: "Ocean Currents", value: 88, fullMark: 100 },
                    { factor: "Food Availability", value: 76, fullMark: 100 },
                    { factor: "Habitat Quality", value: 82, fullMark: 100 },
                  ]}
                >
                  <PolarGrid />
                  <PolarAngleAxis dataKey="factor" />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} />
                  <Radar
                    name="Environmental Impact"
                    dataKey="value"
                    stroke="#059669"
                    fill="#059669"
                    fillOpacity={0.3}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Threat Analysis */}
          <Card>
            <CardHeader>
              <CardTitle>Major Threats Analysis</CardTitle>
              <CardDescription>Most common threats affecting marine species</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { threat: "Climate Change", affected: 35, severity: "High", color: "bg-red-500" },
                  { threat: "Pollution", affected: 28, severity: "High", color: "bg-orange-500" },
                  { threat: "Overfishing", affected: 24, severity: "Medium", color: "bg-yellow-500" },
                  { threat: "Habitat Loss", affected: 22, severity: "High", color: "bg-red-500" },
                  { threat: "Ocean Acidification", affected: 18, severity: "Medium", color: "bg-yellow-500" },
                  { threat: "Invasive Species", affected: 12, severity: "Low", color: "bg-green-500" },
                ].map((item) => (
                  <div key={item.threat} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                      <span className="font-medium">{item.threat}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span>{item.affected} species affected</span>
                      <Badge
                        variant={
                          item.severity === "High"
                            ? "destructive"
                            : item.severity === "Medium"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {item.severity}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
