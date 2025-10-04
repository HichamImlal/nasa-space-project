"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"

const data = [
  { month: "0", rain: 180, sun: 120 },
  { month: "1", rain: 220, sun: 90 },
  { month: "2", rain: 150, sun: 110 },
  { month: "3", rain: 190, sun: 100 },
  { month: "4", rain: 280, sun: 80 },
  { month: "5", rain: 240, sun: 95 },
  { month: "6", rain: 200, sun: 130 },
  { month: "7", rain: 260, sun: 85 },
  { month: "8", rain: 230, sun: 105 },
  { month: "9", rain: 170, sun: 115 },
]

export function MonthlyRainfall() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Monthly Rainfall</h2>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-600 rounded-sm" />
            <span className="text-gray-600">Rain</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-300 rounded-sm" />
            <span className="text-gray-600">Sun</span>
          </div>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={{ stroke: "#e5e7eb" }} />
            <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={{ stroke: "#e5e7eb" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                padding: "8px 12px",
              }}
            />
            <Bar dataKey="rain" fill="#2563eb" radius={[4, 4, 0, 0]} />
            <Bar dataKey="sun" fill="#93c5fd" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
