import { EnhancedIndiaHeatmap } from "@/components/enhanced-india-heatmap"

export default function IndiaCoastPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8">
        <EnhancedIndiaHeatmap />
      </div>
    </div>
  )
}
