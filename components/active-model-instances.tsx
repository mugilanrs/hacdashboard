"use client"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { time: "12am", instances: 80 },
  { time: "3am", instances: 95 },
  { time: "6am", instances: 110 },
  { time: "9am", instances: 135 },
  { time: "12pm", instances: 140 },
  { time: "3pm", instances: 125 },
  { time: "6pm", instances: 140 },
  { time: "9pm", instances: 130 },
]

export default function ActiveModelInstances() {
  return (
    <div className="bg-[#1A1A1E] border border-[#2A2A2E] rounded-lg p-6">
      <div className="mb-4">
        <div className="text-2xl font-bold text-white">140</div>
        <h3 className="text-sm font-semibold text-white mt-2">Active Model Instances</h3>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2E" />
          <XAxis dataKey="time" stroke="#808080" style={{ fontSize: "12px" }} />
          <YAxis stroke="#808080" style={{ fontSize: "12px" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1A1A1E",
              border: "1px solid #2A2A2E",
              borderRadius: "8px",
            }}
          />
          <Area type="monotone" dataKey="instances" stroke="#d4cd56" fill="#d4cd56" fillOpacity={0.2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
