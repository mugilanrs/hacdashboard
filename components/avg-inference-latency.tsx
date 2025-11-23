"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { model: "Model A", latency: 450 },
  { model: "Model B", latency: 570 },
  { model: "Model C", latency: 380 },
  { model: "Model D", latency: 620 },
]

export default function AvgInferenceLat() {
  return (
    <div className="bg-[#1A1A1E] border border-[#2A2A2E] rounded-lg p-6">
      <div className="mb-4">
        <div className="text-2xl font-bold text-white">570 ms</div>
        <h3 className="text-sm font-semibold text-white mt-2">Avg. Inference Latency</h3>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2E" />
          <XAxis dataKey="model" stroke="#808080" style={{ fontSize: "12px" }} />
          <YAxis stroke="#808080" style={{ fontSize: "12px" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1A1A1E",
              border: "1px solid #2A2A2E",
              borderRadius: "8px",
            }}
            formatter={(value) => `${value}ms`}
          />
          <Bar dataKey="latency" fill="#953984" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
