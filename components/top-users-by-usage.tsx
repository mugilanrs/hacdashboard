"use client"

import { MoreVertical } from "lucide-react"

const users = [
  {
    id: 1,
    clientId: "CLIENT-001",
    hits: 15000,
    lastSeen: "2 mins ago",
    status: "active",
  },
  {
    id: 2,
    clientId: "CLIENT-002",
    hits: 12500,
    lastSeen: "10 mins ago",
    status: "active",
  },
  {
    id: 3,
    clientId: "CLIENT-003",
    hits: 8200,
    lastSeen: "1 hour ago",
    status: "review",
  },
  {
    id: 4,
    clientId: "CLIENT-004",
    hits: 5100,
    lastSeen: "3 hours ago",
    status: "suspended",
  },
  {
    id: 5,
    clientId: "CLIENT-005",
    hits: 3500,
    lastSeen: "1 day ago",
    status: "active",
  },
]

const statusStyles = {
  active: "bg-[#d4cd56] text-[#060607]",
  review: "bg-[#FFD700] text-[#060607]",
  suspended: "bg-[#FF4500] text-white",
}

export default function TopUsersByUsage() {
  return (
    <div className="bg-[#1A1A1E] border border-[#2A2A2E] rounded-lg p-6">
      <h3 className="text-sm font-semibold text-white mb-6">Top Users by Usage</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#2A2A2E]">
              <th className="text-left text-xs font-semibold text-gray-400 pb-4 px-4">CLIENT ID</th>
              <th className="text-left text-xs font-semibold text-gray-400 pb-4 px-4">API HITS</th>
              <th className="text-left text-xs font-semibold text-gray-400 pb-4 px-4">LAST SEEN</th>
              <th className="text-left text-xs font-semibold text-gray-400 pb-4 px-4">STATUS</th>
              <th className="text-left text-xs font-semibold text-gray-400 pb-4 px-4">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-[#2A2A2E] hover:bg-[#242428] transition">
                <td className="py-4 px-4 text-white">{user.clientId}</td>
                <td className="py-4 px-4 text-white">{user.hits.toLocaleString()}</td>
                <td className="py-4 px-4 text-gray-400">{user.lastSeen}</td>
                <td className="py-4 px-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                      statusStyles[user.status as keyof typeof statusStyles]
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <button className="p-1 hover:bg-[#2A2A2E] rounded transition">
                    <MoreVertical className="w-4 h-4 text-gray-400" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
