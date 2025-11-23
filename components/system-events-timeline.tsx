import { CheckCircle, AlertTriangle, Zap } from "lucide-react"

const events = [
  {
    id: 1,
    type: "deploy",
    title: "Deployed v2.3.1 to production",
    time: "2 hours ago",
    icon: CheckCircle,
  },
  {
    id: 2,
    type: "scale",
    title: "Scaled up inference cluster",
    time: "4 hours ago",
    icon: Zap,
  },
  {
    id: 3,
    type: "alert",
    title: "High CPU alert resolved",
    time: "6 hours ago",
    icon: AlertTriangle,
  },
  {
    id: 4,
    type: "deploy",
    title: "API endpoint updated",
    time: "1 day ago",
    icon: CheckCircle,
  },
]

export default function SystemEventsTimeline() {
  return (
    <div className="bg-[#1A1A1E] border border-[#2A2A2E] rounded-lg p-6">
      <h3 className="text-sm font-semibold text-white mb-6">System Events Timeline</h3>
      <div className="space-y-6">
        {events.map((event, idx) => {
          const Icon = event.icon
          return (
            <div key={event.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <Icon className="w-5 h-5 text-[#d4cd56] mb-2" />
                {idx !== events.length - 1 && <div className="w-0.5 h-12 bg-[#2A2A2E]" />}
              </div>
              <div className="flex-1 pb-4">
                <p className="text-sm text-white font-medium">{event.title}</p>
                <p className="text-xs text-gray-400 mt-1">{event.time}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
