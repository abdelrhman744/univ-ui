"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Bell, Settings, ChevronDown, LogOut } from "lucide-react"

type Noti = { id: number; title: string; time: string }

const notifications: Noti[] = [
    { id: 1, title: "New document uploaded", time: "2 min ago" },
    { id: 2, title: "Finance approved Q3 report", time: "10 min ago" },
    { id: 3, title: "Student failed login attempt", time: "1 hr ago" },
]

export function AdminTopbar() {
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)
    const router = useRouter()

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    const handleLogout = () => {
        document.cookie =
            "admin-session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
        router.push("/admin/login")
    }

    return (
        <header className="flex h-16 items-center justify-between border-b border-white/10 bg-[#0b1220] px-6 text-white">
            <div className="flex items-center gap-3">
                <h1 className="text-lg font-semibold">Dashboard</h1>
                <span className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs text-white/70">
                    SECURE
                </span>
            </div>

            <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 hover:bg-white/10">
                    <span className="text-white/60">Simulate role:</span>
                    <span className="font-medium text-white">Admin</span>
                    <ChevronDown size={16} />
                </button>

                <div className="relative" ref={ref}>
                    <button
                        onClick={() => setOpen((v) => !v)}
                        className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 hover:bg-white/10"
                    >
                        <Bell size={18} />
                        <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-purple-500" />
                    </button>

                    {open && (
                        <div className="absolute right-0 mt-3 w-80 rounded-2xl border border-white/10 bg-[#0b1220] p-4 shadow-xl">
                            <div className="mb-3 text-sm font-semibold">Notifications</div>

                            <div className="space-y-3">
                                {notifications.map((n) => (
                                    <div
                                        key={n.id}
                                        className="rounded-xl border border-white/10 bg-white/[0.03] p-3 hover:bg-white/[0.06]"
                                    >
                                        <div className="text-sm">{n.title}</div>
                                        <div className="text-xs text-white/60">{n.time}</div>
                                    </div>
                                ))}
                            </div>

                            <Link
                                href="/admin/notifications"
                                className="mt-3 block text-center text-sm text-sky-400 hover:underline"
                                onClick={() => setOpen(false)}
                            >
                                View all
                            </Link>
                        </div>
                    )}
                </div>

                <Link
                    href="/admin/settings"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 hover:bg-white/10"
                >
                    <Settings size={18} />
                </Link>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm text-red-300 hover:bg-red-500/20"
                >
                    <LogOut size={16} />
                    Logout
                </button>
            </div>
        </header>
    )
}