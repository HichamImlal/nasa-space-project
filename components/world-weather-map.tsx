"use client"

import { ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WorldWeatherMap() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">World Weather Reader</h2>
        <Button variant="link" size="sm" className="text-blue-600 text-sm p-0 h-auto">
          See Interactive Map
          <ExternalLink className="w-3 h-3 ml-1" />
        </Button>
      </div>

      <div className="relative h-64 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl overflow-hidden">
        <img
          src="/world-map-with-weather-indicators.jpg"
          alt="World Weather Map"
          className="w-full h-full object-cover opacity-80"
        />

        {/* Temperature legend */}
        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
          <div className="text-xs font-semibold text-gray-700 mb-2">Temperature (°C)</div>
          <div className="flex items-center gap-2">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <div className="w-4 h-2 bg-red-600 rounded-sm" />
                <span className="text-xs text-gray-600">30+</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-2 bg-orange-500 rounded-sm" />
                <span className="text-xs text-gray-600">20-30</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-2 bg-yellow-400 rounded-sm" />
                <span className="text-xs text-gray-600">10-20</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-2 bg-blue-500 rounded-sm" />
                <span className="text-xs text-gray-600">0-10</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-2 bg-blue-900 rounded-sm" />
                <span className="text-xs text-gray-600">{"<"}0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
