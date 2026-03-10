import { Search, Plus, MoreHorizontal, ShieldCheck, UserCheck, UserX } from "lucide-react"

const users = [
    {
        id: 1,
        name: "Alex Admin",
        email: "alex.admin@university.edu",
        role: "Admin",
        department: "Central IT",
        status: "Active",
    },
    {
        id: 2,
        name: "Sara Finance",
        email: "sara.finance@university.edu",
        role: "Finance",
        department: "Finance",
        status: "Active",
    },
    {
        id: 3,
        name: "Omar Media",
        email: "omar.media@university.edu",
        role: "Media Center",
        department: "Media Center",
        status: "Pending",
    },
    {
        id: 4,
        name: "Mona Student",
        email: "mona.student@university.edu",
        role: "Student",
        department: "Computer Science",
        status: "Suspended",
    },
]

function StatusBadge({ status }: { status: string }) {
    const styles =
        status === "Active"
            ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/20"
            : status === "Pending"
                ? "bg-amber-500/10 text-amber-300 border-amber-500/20"
                : "bg-red-500/10 text-red-300 border-red-500/20"

    return (
        <span className={`rounded-full border px-3 py-1 text-xs font-medium ${styles}`}>
            {status}
        </span>
    )
}

export default function UsersPage() {
    return (
        <div className="space-y-6 text-white">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold">User Management</h1>
                    <p className="mt-1 text-sm text-white/60">
                        Manage users, roles, departments, and account status.
                    </p>
                </div>

                <button className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-medium transition hover:bg-sky-400">
                    <Plus size={16} />
                    Add User
                </button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-white/60">Active Users</span>
                        <UserCheck size={18} className="text-emerald-300" />
                    </div>
                    <div className="mt-3 text-3xl font-semibold">8,942</div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-white/60">Pending Invitations</span>
                        <ShieldCheck size={18} className="text-amber-300" />
                    </div>
                    <div className="mt-3 text-3xl font-semibold">124</div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-white/60">Suspended Users</span>
                        <UserX size={18} className="text-red-300" />
                    </div>
                    <div className="mt-3 text-3xl font-semibold">31</div>
                </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div className="relative w-full max-w-md">
                        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                        <input
                            placeholder="Search users by name, email, or role..."
                            className="w-full rounded-xl border border-white/10 bg-[#0b1220] py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-white/35"
                        />
                    </div>

                    <div className="flex gap-3">
                        <select className="rounded-xl border border-white/10 bg-[#0b1220] px-4 py-3 text-sm text-white">
                            <option>All Roles</option>
                            <option>Admin</option>
                            <option>Finance</option>
                            <option>Media Center</option>
                            <option>Student</option>
                        </select>

                        <select className="rounded-xl border border-white/10 bg-[#0b1220] px-4 py-3 text-sm text-white">
                            <option>All Status</option>
                            <option>Active</option>
                            <option>Pending</option>
                            <option>Suspended</option>
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[900px] border-separate border-spacing-y-3">
                        <thead>
                            <tr className="text-left text-xs uppercase tracking-wide text-white/45">
                                <th className="px-4">User</th>
                                <th className="px-4">Role</th>
                                <th className="px-4">Department</th>
                                <th className="px-4">Status</th>
                                <th className="px-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id} className="rounded-2xl bg-[#0b1220]">
                                    <td className="rounded-l-2xl px-4 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-semibold">
                                                {user.name.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="text-sm font-medium">{user.name}</div>
                                                <div className="text-xs text-white/55">{user.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 text-sm">{user.role}</td>
                                    <td className="px-4 py-4 text-sm text-white/70">{user.department}</td>
                                    <td className="px-4 py-4">
                                        <StatusBadge status={user.status} />
                                    </td>
                                    <td className="rounded-r-2xl px-4 py-4">
                                        <button className="rounded-lg border border-white/10 bg-white/[0.03] p-2 hover:bg-white/[0.06]">
                                            <MoreHorizontal size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}