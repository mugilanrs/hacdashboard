export default function SlowestAPIEndpoints() {
  const endpoints = [
    { path: "/api/v1/generate/image", latency: 980, calls: 1240 },
    { path: "/api/v1/analyze/text", latency: 850, calls: 2100 },
    { path: "/api/v1/process/video", latency: 1200, calls: 340 },
  ]

  return (
    <div className="bg-[#1A1A1E] border border-[#2A2A2E] rounded-lg p-6">
      <h3 className="text-sm font-semibold text-white mb-6">SLOWEST API ENDPOINTS</h3>
      <div className="space-y-4">
        {endpoints.map((endpoint, idx) => (
          <div key={idx} className="pb-4 border-b border-[#2A2A2E] last:border-b-0">
            <p className="text-xs font-mono text-[#d4cd56] mb-2">{endpoint.path}</p>
            <div className="flex justify-between text-xs text-gray-400">
              <span>{endpoint.latency}ms avg latency</span>
              <span>{endpoint.calls} calls</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
