"use client"

import { useState } from "react"
import { MainWeatherCard } from "./main-weather-card"
import { HourlyForecast } from "./hourly-forecast"
import { MonthlyRainfall } from "./monthly-rainfall"
import { WorldWeatherMap } from "./world-weather-map"
import { WeatherSidebar } from "./weather-sidebar"

export default function WeatherDashboard() {
  const [selectedLocation, setSelectedLocation] = useState("Rajshahi, Bangladesh")

  return (
    <div className="min-h-screen p-4 md:p-8 font-sans">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6">
        {/* Main Content */}
        <div className="space-y-6">
          <MainWeatherCard location={selectedLocation} onLocationChange={setSelectedLocation} />

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <HourlyForecast />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <MonthlyRainfall />
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <WorldWeatherMap />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <WeatherSidebar />
      </div>
    </div>
  )
}
