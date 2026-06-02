"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Map, BarChart3, MapPin, Waves } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Navigation() {
  const pathname = usePathname()

  const navItems = [
    { href: "/", label: "Species Database", icon: Home, description: "Browse marine species" },
    { href: "/map", label: "Global Map", icon: Map, description: "Interactive world map" },
    { href: "/india-coast", label: "India Coast Analytics", icon: MapPin, description: "Enhanced coastal heatmap" },
    { href: "/analytics", label: "Data Analytics", icon: BarChart3, description: "Conservation insights" },
  ]

  return (
    <nav className="sticky top-0 z-[100] bg-white backdrop-blur-xl border-b border-gray-200/50 shadow-lg animate-in slide-in-from-top duration-500">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-cyan-500 to-green-500 rounded-2xl flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 animate-pulse">
                <Waves className="h-7 w-7 text-white animate-bounce" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-green-400 rounded-2xl opacity-0 group-hover:opacity-30 transition-all duration-500 animate-ping" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping delay-100" />
              <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping delay-200" />
            </div>
            <div className="group-hover:translate-x-1 transition-transform duration-300">
              <span className="font-bold text-xl bg-gradient-to-r from-blue-600 via-cyan-600 to-green-600 bg-clip-text text-transparent animate-gradient-x">
                Marine Species Platform
              </span>
              <div className="text-xs text-gray-900 hidden sm:block font-medium opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                India Coastal Biodiversity Research
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            {navItems.map((item, index) => {
              const Icon = item.icon
              const isActive = pathname === item.href

              return (
                <div
                  key={item.href}
                  className="relative group animate-in slide-in-from-right duration-500"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Button
                    variant="ghost"
                    size="sm"
                    asChild
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-2xl transition-all duration-500 hover:shadow-lg",
                      isActive
                        ? "bg-gray-900 text-white shadow-xl hover:shadow-2xl hover:bg-gray-800"
                        : "text-gray-800 hover:text-gray-900 hover:bg-blue-50 hover:scale-105 hover:-translate-y-0.5",
                    )}
                  >
                    <Link href={item.href}>
                      <Icon
                        className={cn(
                          "h-4 w-4 transition-all duration-300",
                          isActive ? "text-white" : "group-hover:scale-110 group-hover:rotate-12 text-gray-700",
                        )}
                      />
                      <span
                        className={cn(
                          "hidden md:inline font-medium transition-all duration-300",
                          isActive ? "text-white" : "text-gray-800 group-hover:text-gray-900",
                        )}
                      >
                        {item.label}
                      </span>
                    </Link>
                  </Button>

                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-3 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap z-[200] group-hover:translate-y-0 translate-y-2">
                    <div className="bg-gray-900 text-white rounded-xl shadow-2xl border border-gray-700 animate-in zoom-in-95 duration-200 px-4 py-3">
                      <div className="font-medium text-white">{item.description}</div>
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-900" />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
