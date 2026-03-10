const logs = [
    { title: "Admin Updated Role Permissions", time: "2 min ago" },
    { title: "Finance Uploaded Q3 Report", time: "15 min ago" },
    { title: "System Auto Backup Completed", time: "1 hr ago" },
    { title: "Student Failed Login Attempt", time: "2 hrs ago" },
]

export function AuditList() {
    return (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-white">
            <div className="text-sm font-semibold">Recent Audit Logs</div>
            <div className="mt-4 space-y-4">
                {logs.map((l) => (
                    <div key={l.title} className="flex items-start gap-3">
                        <div className="mt-1 h-2 w-2 rounded-full bg-sky-400" />
                        <div className="min-w-0">
                            <div className="truncate text-sm">{l.title}</div>
                            <div className="text-xs text-white/60">{l.time}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}