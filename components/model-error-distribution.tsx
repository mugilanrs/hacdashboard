"use client"

import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { name: "400 - Client", value: 400, fill: "#EF4444" },
  { name: "500 - Server", value: 300, fill: "#F97316" },
  { name: "Throttling", value: 200, fill: "#d4cd56" },
  { name: "Other", value: 100, fill: "#94A3B8" },
]

const COLORS = ["#EF4444", "#F97316", "#d4cd56", "#94A3B8"]

export default function ModelErrorDistribution() {
  console.log("[v0] Error chart data:", data)

  return (
    <div className="bg-[#1A1A1E] border border-[#2A2A2E] rounded-lg p-6">
      <div className="mb-4">
        <div className="text-2xl font-bold text-white">1,700</div>
        <h3 className="text-sm font-semibold text-white mt-2">Total Errors</h3>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            dataKey="value"
            startAngle={90}
            endAngle={-270}
            label={false}
          >
            {COLORS.map((color, index) => (
              <Cell key={`cell-${index}`} fill={color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "#1A1A1E",
              border: "1px solid #2A2A2E",
              borderRadius: "8px",
            }}
          />
          <Legend wrapperStyle={{ fontSize: "12px" }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
