export default function ResourceUtilization() {
  const resources = [
    { name: "CPU Usage", value: 85, unit: "%" },
    { name: "Memory Usage", value: 65, unit: "%" },
    { name: "GPU Temperature", value: 78, unit: "°C" },
    { name: "Disk Space", value: 45, unit: "%" },
  ]

  return (
    <div className="bg-[#1A1A1E] border border-[#2A2A2E] rounded-lg p-6">
      <h3 className="text-sm font-semibold text-white mb-2">Resource Utilization</h3>
      <p className="text-xs text-gray-400 mb-6">Current usage across the core cluster</p>

      <div className="space-y-6">
        {resources.map((resource, idx) => (
          <div key={idx}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-300">{resource.name}</span>
              <span className="text-sm font-semibold text-[#d4cd56]">
                {resource.value}
                {resource.unit}
              </span>
            </div>
            <div className="w-full bg-[#0f0f11] rounded-full h-2 overflow-hidden">
              <div className="bg-[#d4cd56] h-full rounded-full" style={{ width: `${resource.value}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
