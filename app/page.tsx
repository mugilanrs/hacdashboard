import Header from "@/components/header"
import DailyAPIUsage from "@/components/daily-api-usage"
import ActiveModelInstances from "@/components/active-model-instances"
import AvgInferenceLat from "@/components/avg-inference-latency"
import ModelErrorDistribution from "@/components/model-error-distribution"
import SystemEventsTimeline from "@/components/system-events-timeline"

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-[#060607] text-white overflow-hidden">
      <Header />
      <div className="flex-1 overflow-auto mt-16">
        <div className="p-6 space-y-6">
          {/* Row 1: Key Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <DailyAPIUsage />
            <ActiveModelInstances />
            <AvgInferenceLat />
            <ModelErrorDistribution />
          </div>

          {/* Row 2: Timeline */}
          <div className="grid grid-cols-1 gap-6">
            <SystemEventsTimeline />
          </div>
        </div>
      </div>
    </div>
  )
}
