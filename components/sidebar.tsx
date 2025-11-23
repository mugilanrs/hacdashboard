"use client"

import { LayoutDashboard, Activity, Zap, AlertCircle, Cpu, Home } from "lucide-react"
import { useState } from "react"

export default function Sidebar() {
  const [active, setActive] = useState("dashboard")

  const navItems = [
    { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { id: "usage", icon: Activity, label: "Usage" },
    { id: "models", icon: Zap, label: "Models" },
    { id: "alerts", icon: AlertCircle, label: "Alerts" },
    { id: "infrastructure", icon: Cpu, label: "Infrastructure" },
  ]

  return (
    <div className="fixed left-0 top-0 w-64 h-screen bg-[#0a0a0b] border-r border-[#2A2A2E] flex flex-col pt-6 z-50">
      <div className="px-6 mb-8">
        <div className="flex items-center gap-2">
          <Home className="w-8 h-8 text-[#d4cd56]" />
          <h1 className="text-xl font-bold">Admin</h1>
        </div>
      </div>

      <nav className="flex-1 space-y-2 px-4">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition ${
                isActive ? "bg-[#d4cd56] text-[#060607]" : "text-gray-400 hover:text-white hover:bg-[#1A1A1E]"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="p-4 border-t border-[#2A2A2E]">
        <div className="text-xs text-gray-500 text-center">v1.0.0</div>
      </div>
    </div>
  )
}
