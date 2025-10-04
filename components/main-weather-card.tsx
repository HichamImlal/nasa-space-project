"use client"

import { MapPin, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface MainWeatherCardProps {
  location: string
  onLocationChange: (location: string) => void
}

export function MainWeatherCard({ location, onLocationChange }: MainWeatherCardProps) {
  const locations = [
    "Rajshahi, Bangladesh",
    "Dhaka, Bangladesh",
    "Chittagong, Bangladesh",
    "New York, USA",
    "London, UK",
  ]

  return (
    <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 rounded-3xl p-8 shadow-2xl overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-white text-3xl font-semibold mb-2">Good Morning, John</h1>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-white/90 hover:text-white hover:bg-white/10 px-3 py-2 h-auto">
                  <MapPin className="w-4 h-4 mr-2" />
                  {location}
                  <ChevronDown className="w-4 h-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {locations.map((loc) => (
                  <DropdownMenuItem key={loc} onClick={() => onLocationChange(loc)}>
                    {loc}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Time and Weather */}
        <div className="flex items-end justify-between">
          <div>
            <div className="text-white text-7xl font-bold mb-2">11:40 PM</div>
            <div className="text-white/80 text-lg mb-6">Tuesday, July 11 | 08:10 AM</div>

            <div className="space-y-1">
              <div className="text-white/70 text-sm">Weather Forecast</div>
              <div className="text-white text-2xl font-semibold">Partly Cloudy</div>
              <div className="text-white/70 text-sm">Isolated thunderstorms, Precipitation: 30%</div>
            </div>
          </div>

          {/* Weather Icon */}
          <div className="relative">
            <img src="/partly-cloudy-weather-icon-with-sun-and-clouds.jpg" alt="Weather" className="w-32 h-32" />
          </div>
        </div>
      </div>
    </div>
  )
}
