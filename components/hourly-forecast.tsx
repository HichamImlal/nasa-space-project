"use client"

import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

const data = [
  { time: "7:00 AM", temp: 25 },
  { time: "8:00 AM", temp: 27 },
  { time: "9:00 AM", temp: 32 },
  { time: "10:00 AM", temp: 35 },
  { time: "11:00 AM", temp: 38 },
  { time: "12:00 PM", temp: 42 },
  { time: "1:00 PM", temp: 38 },
  { time: "2:00 PM", temp: 40 },
  { time: "3:00 PM", temp: 38 },
  { time: "4:00 PM", temp: 35 },
]

export function HourlyForecast() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Hourly Forecast</h2>
        <Button variant="ghost" size="sm" className="text-sm text-gray-600">
          Showing: Rajshahi
          <ChevronDown className="w-4 h-4 ml-1" />
        </Button>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="time" tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={{ stroke: "#e5e7eb" }} />
            <YAxis
              tick={{ fill: "#6b7280", fontSize: 12 }}
              axisLine={{ stroke: "#e5e7eb" }}
              label={{ value: "°C", angle: -90, position: "insideLeft", fill: "#6b7280" }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                padding: "8px 12px",
              }}
            />
            <Line
              type="monotone"
              dataKey="temp"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: "#3b82f6", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
