"use client"

import { useState, useRef, useEffect } from "react"
import { ChevronLeft, ChevronRight, Play, Pause, Volume2, VolumeX, Maximize, X, Download, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface MediaItem {
  type: "image" | "video"
  src: string
  title: string
  description?: string
  credit?: string
}

interface EnhancedMediaGalleryProps {
  species: {
    name: string
    images: string[]
    videos?: string[]
  }
}

export function EnhancedMediaGallery({ species }: EnhancedMediaGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [showControls, setShowControls] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)
  const controlsTimeoutRef = useRef<NodeJS.Timeout>()

  // Create media items array
  const mediaItems: MediaItem[] = [
    ...species.images.map((img, index) => ({
      type: "image" as const,
      src: img,
      title: `${species.name} - Image ${index + 1}`,
      description: `High-resolution photograph of ${species.name}`,
      credit: "Marine Biology Research Institute",
    })),
    ...(species.videos || []).map((video, index) => ({
      type: "video" as const,
      src: video,
      title: `${species.name} - Video ${index + 1}`,
      description: `Behavioral footage of ${species.name} in natural habitat`,
      credit: "Ocean Documentary Project",
    })),
  ]

  const currentMedia = mediaItems[selectedIndex]

  // Auto-hide controls for videos
  useEffect(() => {
    if (currentMedia?.type === "video" && isPlaying) {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current)
      }
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false)
      }, 3000)
    }
    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current)
      }
    }
  }, [currentMedia?.type, isPlaying])

  const nextMedia = () => {
    setSelectedIndex((prev) => (prev + 1) % mediaItems.length)
  }

  const prevMedia = () => {
    setSelectedIndex((prev) => (prev - 1 + mediaItems.length) % mediaItems.length)
  }

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleMouseMove = () => {
    setShowControls(true)
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current)
    }
    if (currentMedia?.type === "video" && isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false)
      }, 3000)
    }
  }

  return (
    <>
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          {/* Main Media Display */}
          <div
            className="aspect-video relative overflow-hidden bg-black group cursor-pointer"
            onMouseMove={handleMouseMove}
            onClick={() => currentMedia?.type === "image" && setIsFullscreen(true)}
          >
            {currentMedia?.type === "video" ? (
              <video
                ref={videoRef}
                src={currentMedia.src}
                className="w-full h-full object-cover"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onLoadedData={() => setIsPlaying(false)}
                muted={isMuted}
                loop
              />
            ) : (
              <img
                src={currentMedia?.src || "/placeholder.svg"}
                alt={currentMedia?.title || species.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            )}

            {/* Media Controls Overlay */}
            <div
              className={cn(
                "absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 transition-opacity duration-300",
                showControls ? "opacity-100" : "opacity-0",
              )}
            >
              {/* Navigation Arrows */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white border-0"
                onClick={(e) => {
                  e.stopPropagation()
                  prevMedia()
                }}
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white border-0"
                onClick={(e) => {
                  e.stopPropagation()
                  nextMedia()
                }}
              >
                <ChevronRight className="h-6 w-6" />
              </Button>

              {/* Video Controls */}
              {currentMedia?.type === "video" && (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white border-0 w-16 h-16"
                    onClick={(e) => {
                      e.stopPropagation()
                      togglePlay()
                    }}
                  >
                    {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8 ml-1" />}
                  </Button>

                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="bg-black/20 hover:bg-black/40 text-white border-0 w-8 h-8"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleMute()
                      }}
                    >
                      {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </Button>
                  </div>
                </>
              )}

              {/* Top Controls */}
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="bg-black/20 hover:bg-black/40 text-white border-0 w-8 h-8"
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsFullscreen(true)
                  }}
                >
                  <Maximize className="h-4 w-4" />
                </Button>
              </div>

              {/* Media Info */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-end justify-between">
                  <div className="text-white">
                    <h3 className="font-semibold text-lg">{currentMedia?.title}</h3>
                    <p className="text-sm text-white/80">{currentMedia?.description}</p>
                  </div>
                  <Badge variant="secondary" className="bg-black/20 text-white border-white/20">
                    {selectedIndex + 1} / {mediaItems.length}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Thumbnail Navigation */}
          <div className="p-4 bg-muted/30">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {mediaItems.map((media, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedIndex(index)}
                  className={cn(
                    "flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 relative group",
                    selectedIndex === index
                      ? "border-primary ring-2 ring-primary/20"
                      : "border-transparent hover:border-primary/50",
                  )}
                >
                  {media.type === "video" ? (
                    <div className="w-full h-full bg-black/80 flex items-center justify-center">
                      <Play className="h-6 w-6 text-white" />
                    </div>
                  ) : (
                    <img
                      src={media.src || "/placeholder.svg"}
                      alt={media.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-200"
                    />
                  )}
                  {selectedIndex === index && <div className="absolute inset-0 bg-primary/20" />}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
          <div className="relative max-w-7xl max-h-full w-full h-full flex items-center justify-center p-4">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 text-white hover:bg-white/10 z-10"
              onClick={() => setIsFullscreen(false)}
            >
              <X className="h-6 w-6" />
            </Button>

            {currentMedia?.type === "video" ? (
              <video src={currentMedia.src} className="max-w-full max-h-full object-contain" controls autoPlay />
            ) : (
              <img
                src={currentMedia?.src || "/placeholder.svg"}
                alt={currentMedia?.title || species.name}
                className="max-w-full max-h-full object-contain"
              />
            )}

            {/* Fullscreen Navigation */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10"
              onClick={prevMedia}
            >
              <ChevronLeft className="h-8 w-8" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10"
              onClick={nextMedia}
            >
              <ChevronRight className="h-8 w-8" />
            </Button>

            {/* Fullscreen Info */}
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <div className="flex items-end justify-between">
                <div>
                  <h3 className="font-semibold text-xl">{currentMedia?.title}</h3>
                  <p className="text-white/80">{currentMedia?.description}</p>
                  {currentMedia?.credit && <p className="text-sm text-white/60 mt-1">Credit: {currentMedia.credit}</p>}
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                  <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
