import { Mail, Bell } from "lucide-react"

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-[#0a0a0b] border-b border-[#2A2A2E] flex items-center justify-between px-6 z-40">
      <h1 className="text-xl font-semibold">Admin</h1>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-[#1A1A1E] rounded-lg transition">
          <Mail className="w-5 h-5 text-gray-400" />
        </button>
        <button className="p-2 hover:bg-[#1A1A1E] rounded-lg transition">
          <Bell className="w-5 h-5 text-gray-400" />
        </button>
      </div>
    </header>
  )
}
