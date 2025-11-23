"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { day: "Mon", usage: 500000 },
  { day: "Tue", usage: 750000 },
  { day: "Wed", usage: 1200000 },
  { day: "Thu", usage: 1500000 },
  { day: "Fri", usage: 2000000 },
  { day: "Sat", usage: 1800000 },
  { day: "Sun", usage: 1300000 },
]

export default function DailyAPIUsage() {
  return (
    <div className="bg-[#1A1A1E] border border-[#2A2A2E] rounded-lg p-6">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-white">Daily API Usage</h3>
        <p className="text-xs text-gray-400 mt-1">Inference requests over the last 7 days</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2E" />
          <XAxis dataKey="day" stroke="#808080" style={{ fontSize: "12px" }} />
          <YAxis stroke="#808080" style={{ fontSize: "12px" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1A1A1E",
              border: "1px solid #2A2A2E",
              borderRadius: "8px",
            }}
            formatter={(value) => value.toLocaleString()}
          />
          <Bar dataKey="usage" fill="#953984" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
