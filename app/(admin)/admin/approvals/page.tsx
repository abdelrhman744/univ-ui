import { CheckCircle2, XCircle, Search, Eye, Clock3 } from "lucide-react"

const approvals = [
    {
        id: 1,
        document: "Computer Science Program Regulations",
        uploader: "Dr. Ahmed",
        department: "Academic Affairs",
        classification: "Internal",
        submitted: "Today, 10:30 AM",
        status: "Pending",
    },
    {
        id: 2,
        document: "Q3 Finance Summary",
        uploader: "Sara Finance",
        department: "Finance",
        classification: "Confidential",
        submitted: "Today, 09:10 AM",
        status: "Pending",
    },
    {
        id: 3,
        document: "Media Event Coverage Plan",
        uploader: "Omar Media",
        department: "Media Center",
        classification: "Internal",
        submitted: "Yesterday, 04:45 PM",
        status: "Pending",
    },
]

export default function ApprovalsPage() {
    return (
        <div className="space-y-6 text-white">
            <div>
                <h1 className="text-2xl font-semibold">Approvals</h1>
                <p className="mt-1 text-sm text-white/60">
                    Review uploaded documents before they become searchable and accessible.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-white/60">Pending Reviews</span>
                        <Clock3 size={18} className="text-amber-300" />
                    </div>
                    <div className="mt-3 text-3xl font-semibold">24</div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-white/60">Approved Today</span>
                        <CheckCircle2 size={18} className="text-emerald-300" />
                    </div>
                    <div className="mt-3 text-3xl font-semibold">18</div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-white/60">Rejected Today</span>
                        <XCircle size={18} className="text-red-300" />
                    </div>
                    <div className="mt-3 text-3xl font-semibold">3</div>
                </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div className="relative w-full max-w-md">
                        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                        <input
                            placeholder="Search pending approvals..."
                            className="w-full rounded-xl border border-white/10 bg-[#0b1220] py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-white/35"
                        />
                    </div>

                    <select className="rounded-xl border border-white/10 bg-[#0b1220] px-4 py-3 text-sm text-white">
                        <option>All Classifications</option>
                        <option>Public</option>
                        <option>Internal</option>
                        <option>Confidential</option>
                    </select>
                </div>

                <div className="space-y-4">
                    {approvals.map((item) => (
                        <div
                            key={item.id}
                            className="rounded-2xl border border-white/10 bg-[#0b1220] p-5"
                        >
                            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                                <div>
                                    <h3 className="text-base font-semibold">{item.document}</h3>
                                    <div className="mt-2 flex flex-wrap gap-3 text-sm text-white/60">
                                        <span>Uploader: {item.uploader}</span>
                                        <span>Department: {item.department}</span>
                                        <span>Classification: {item.classification}</span>
                                        <span>Submitted: {item.submitted}</span>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-3">
                                    <button className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm hover:bg-white/[0.06]">
                                        <Eye size={16} />
                                        Preview
                                    </button>

                                    <button className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/15 px-4 py-2 text-sm text-emerald-300 hover:bg-emerald-500/20">
                                        <CheckCircle2 size={16} />
                                        Approve
                                    </button>

                                    <button className="inline-flex items-center gap-2 rounded-xl bg-red-500/15 px-4 py-2 text-sm text-red-300 hover:bg-red-500/20">
                                        <XCircle size={16} />
                                        Reject
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}