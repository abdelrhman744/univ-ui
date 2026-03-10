import { Search, Download, ShieldAlert, FileText, Users, KeyRound } from "lucide-react"

const logs = [
    {
        id: 1,
        action: "Role permissions updated",
        actor: "Alex Admin",
        target: "Finance Role",
        type: "Security",
        time: "2 min ago",
    },
    {
        id: 2,
        action: "Document approved",
        actor: "Sara Finance",
        target: "Q3 Finance Summary",
        type: "Document",
        time: "15 min ago",
    },
    {
        id: 3,
        action: "New user created",
        actor: "Alex Admin",
        target: "Mona Student",
        type: "User",
        time: "1 hr ago",
    },
    {
        id: 4,
        action: "Failed login attempt",
        actor: "Unknown",
        target: "Student Portal",
        type: "Security",
        time: "2 hrs ago",
    },
]

function LogIcon({ type }: { type: string }) {
    if (type === "Security") return <ShieldAlert size={18} className="text-red-300" />
    if (type === "Document") return <FileText size={18} className="text-sky-300" />
    if (type === "User") return <Users size={18} className="text-emerald-300" />
    return <KeyRound size={18} className="text-amber-300" />
}

export default function AuditPage() {
    return (
        <div className="space-y-6 text-white">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold">Audit Logs</h1>
                    <p className="mt-1 text-sm text-white/60">
                        Track document actions, permission changes, and security events.
                    </p>
                </div>

                <button className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm hover:bg-white/[0.06]">
                    <Download size={16} />
                    Export Logs
                </button>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div className="relative w-full max-w-md">
                        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                        <input
                            placeholder="Search audit logs..."
                            className="w-full rounded-xl border border-white/10 bg-[#0b1220] py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-white/35"
                        />
                    </div>

                    <div className="flex gap-3">
                        <select className="rounded-xl border border-white/10 bg-[#0b1220] px-4 py-3 text-sm text-white">
                            <option>All Types</option>
                            <option>Security</option>
                            <option>Document</option>
                            <option>User</option>
                        </select>

                        <select className="rounded-xl border border-white/10 bg-[#0b1220] px-4 py-3 text-sm text-white">
                            <option>Last 24 Hours</option>
                            <option>Last 7 Days</option>
                            <option>Last 30 Days</option>
                        </select>
                    </div>
                </div>

                <div className="space-y-4">
                    {logs.map((log) => (
                        <div
                            key={log.id}
                            className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0b1220] p-5 md:flex-row md:items-center md:justify-between"
                        >
                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
                                    <LogIcon type={log.type} />
                                </div>

                                <div>
                                    <div className="text-sm font-medium">{log.action}</div>
                                    <div className="mt-1 text-xs text-white/60">
                                        Actor: {log.actor} • Target: {log.target}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 text-sm">
                                <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/70">
                                    {log.type}
                                </span>
                                <span className="text-white/50">{log.time}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}