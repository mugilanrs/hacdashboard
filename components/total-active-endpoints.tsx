export default function TotalActiveEndpoints() {
  return (
    <div className="bg-[#1A1A1E] border border-[#2A2A2E] rounded-lg p-6 flex flex-col justify-center">
      <h3 className="text-xs font-semibold text-gray-400 mb-2">Running Instances</h3>
      <div>
        <div className="text-2xl font-bold text-[#953984]">24</div>
        <p className="text-xs text-gray-400">Active endpoints</p>
      </div>
    </div>
  )
}
