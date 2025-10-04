"use client"

import { useState } from "react"
import {
  Cloud,
  CloudRain,
  CloudLightning,
  Sun,
  Wind,
  Droplets,
  Grid3x3,
  User,
  Bell,
  TrendingUp,
  Settings,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const forecastDays = [
  { day: "Wednesday, July 12", condition: "Cloudy", temp: 18, icon: Cloud },
  { day: "Thursday, July 13", condition: "Rain", temp: 16, icon: CloudRain },
  { day: "Friday, July 14", condition: "Thunderstorm", temp: 17, icon: CloudLightning },
  { day: "Saturday, July 15", condition: "Sunny", temp: 22, icon: Sun },
  { day: "Sunday, July 16", condition: "Sunny", temp: 24, icon: Sun },
]

export function WeatherSidebar() {
  const [activeTab, setActiveTab] = useState("4 Days")
  const [tempUnit, setTempUnit] = useState("celsius")

  return (
    <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 rounded-3xl p-6 shadow-2xl text-white">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Switch
            checked={tempUnit === "fahrenheit"}
            onCheckedChange={(checked) => setTempUnit(checked ? "fahrenheit" : "celsius")}
          />
          <Bell className="w-5 h-5 cursor-pointer hover:text-blue-300 transition-colors" />
        </div>
        <Avatar>
          <AvatarImage src="/diverse-user-avatars.png" />
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
      </div>

      {/* Current Weather */}
      <div className="text-center mb-8">
        <img src="/partly-cloudy-icon.png" alt="Weather" className="w-24 h-24 mx-auto mb-4" />
        <div className="text-6xl font-bold mb-2">20° C</div>
        <div className="text-xl text-blue-200 mb-4">Partly Cloudy</div>

        <div className="flex items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <Wind className="w-4 h-4" />
            <span>Wind</span>
            <span className="font-semibold">20 Km/h</span>
          </div>
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4" />
            <span>Hum</span>
            <span className="font-semibold">15%</span>
          </div>
        </div>
      </div>

      {/* Weather Forecast Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Weather Forecast</h3>
          <Button
            variant="ghost"
            size="sm"
            className="text-white/80 hover:text-white hover:bg-white/10 h-auto py-1 px-2 text-xs"
          >
            Celsius ▼
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {["4 Days", "15 Days", "30 Days"].map((tab) => (
            <Button
              key={tab}
              variant={activeTab === tab ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab(tab)}
              className={`flex-1 ${
                activeTab === tab
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "bg-white/10 hover:bg-white/20 text-white/80"
              }`}
            >
              {tab}
            </Button>
          ))}
        </div>

        {/* Forecast List */}
        <div className="space-y-3">
          {forecastDays.map((forecast, index) => {
            const Icon = forecast.icon
            return (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/15 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-8 h-8 text-blue-300" />
                  <div>
                    <div className="font-medium text-sm">{forecast.day}</div>
                    <div className="text-xs text-blue-200">{forecast.condition}</div>
                  </div>
                </div>
                <div className="text-xl font-semibold">{forecast.temp}° C</div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="flex items-center justify-around pt-6 border-t border-white/20">
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
          <Grid3x3 className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
          <User className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
          <Bell className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
          <TrendingUp className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
          <Settings className="w-5 h-5" />
        </Button>
      </div>
    </div>
  )
}
