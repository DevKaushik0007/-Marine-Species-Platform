"use client"

import Link from "next/link"
import { Github, Twitter, Mail, MapPin, Phone, Globe, Waves, Fish, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function EnhancedFooter() {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-blue-900 to-green-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-green-400 rounded-xl flex items-center justify-center">
                <Waves className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Marine Species Platform</h3>
                <p className="text-sm text-blue-200">India Coastal Research</p>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              Comprehensive marine biodiversity research platform focusing on India's coastal ecosystems, conservation
              efforts, and species protection initiatives.
            </p>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                <Github className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-blue-200">Platform Features</h4>
            <div className="space-y-2">
              <Link
                href="/"
                className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"
              >
                <Fish className="h-4 w-4" />
                Species Database
              </Link>
              <Link
                href="/map"
                className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"
              >
                <Globe className="h-4 w-4" />
                Interactive Maps
              </Link>
              <Link
                href="/india-coast"
                className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"
              >
                <MapPin className="h-4 w-4" />
                India Coast Analytics
              </Link>
              <Link
                href="/analytics"
                className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"
              >
                <BarChart3 className="h-4 w-4" />
                Conservation Analytics
              </Link>
            </div>
          </div>

          {/* Research Areas */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-green-200">Research Focus</h4>
            <div className="space-y-2 text-sm text-gray-300">
              <div>• Marine Biodiversity Mapping</div>
              <div>• Coastal Ecosystem Health</div>
              <div>• Species Conservation Status</div>
              <div>• Climate Impact Assessment</div>
              <div>• Habitat Protection Strategies</div>
              <div>• Sustainable Fishing Practices</div>
            </div>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-purple-200">Stay Connected</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <Mail className="h-4 w-4" />
                research@marineplatform.org
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <Phone className="h-4 w-4" />
                +91 (0) 123-456-7890
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <MapPin className="h-4 w-4" />
                Marine Research Institute, India
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-gray-300">Subscribe to research updates:</p>
              <div className="flex gap-2">
                <Input
                  placeholder="Enter email"
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                />
                <Button variant="secondary" size="sm">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-gray-400">
              © 2024 Marine Species Platform. All rights reserved. | Built for conservation research and education.
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/contact" className="hover:text-white transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Wave Effect */}
      <div className="relative h-20 overflow-hidden">
        <svg className="absolute bottom-0 w-full h-full" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M0,60 C150,100 350,0 600,60 C850,120 1050,20 1200,60 L1200,120 L0,120 Z"
            className="fill-blue-800/30"
            style={{ animation: "wave 4s ease-in-out infinite" }}
          />
          <path
            d="M0,80 C300,120 600,40 900,80 C1050,100 1150,60 1200,80 L1200,120 L0,120 Z"
            className="fill-green-800/20"
            style={{ animation: "wave 3s ease-in-out infinite reverse" }}
          />
        </svg>

        <style jsx>{`
          @keyframes wave {
            0%, 100% { transform: translateX(0); }
            50% { transform: translateX(-25px); }
          }
        `}</style>
      </div>
    </footer>
  )
}
