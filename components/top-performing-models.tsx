export default function TopPerformingModels() {
  const models = [
    { name: "Model X-Pro", successRate: 99.2 },
    { name: "Model Y-Advanced", successRate: 98.8 },
    { name: "Model Z-Standard", successRate: 97.5 },
    { name: "Model Legacy-V1", successRate: 95.1 },
  ]

  return (
    <div className="bg-[#1A1A1E] border border-[#2A2A2E] rounded-lg p-6">
      <h3 className="text-sm font-semibold text-white mb-2">Top Performing Models</h3>
      <p className="text-xs text-gray-400 mb-6">Success rate and latency for primary models</p>

      <div className="space-y-6">
        {models.map((model, idx) => (
          <div key={idx}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-300">{model.name}</span>
              <span className="text-sm font-semibold text-[#953984]">{model.successRate}%</span>
            </div>
            <div className="w-full bg-[#0f0f11] rounded-full h-2 overflow-hidden">
              <div className="bg-[#953984] h-full rounded-full" style={{ width: `${model.successRate}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
