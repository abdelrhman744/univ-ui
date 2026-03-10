"use client"

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    PieChart,
    Pie,
    Cell,
} from "recharts"

const uploadsData = [
    { name: "Jan", uploads: 120 },
    { name: "Feb", uploads: 180 },
    { name: "Mar", uploads: 240 },
    { name: "Apr", uploads: 210 },
    { name: "May", uploads: 290 },
    { name: "Jun", uploads: 260 },
]

const usageData = [
    { name: "Finance", value: 28 },
    { name: "Media", value: 18 },
    { name: "Youth Care", value: 14 },
    { name: "Students", value: 40 },
]

const COLORS = ["#38bdf8", "#8b5cf6", "#22c55e", "#f59e0b"]

function CustomTooltip({ active, payload, label }: any) {
    if (active && payload && payload.length) {
        return (
            <div className="rounded-xl border border-white/10 bg-[#0b1220] px-4 py-3 shadow-xl">
                <p className="text-xs text-white/60">{label}</p>
                <p className="text-sm font-semibold text-sky-400">{payload[0].value}</p>
            </div>
        )
    }

    return null
}

export default function AnalyticsPage() {
    return (
        <div className="space-y-6 text-white">
            <div>
                <h1 className="text-2xl font-semibold">System Analytics</h1>
                <p className="mt-1 text-sm text-white/60">
                    Monitor platform usage, document activity, and department engagement.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <div className="text-sm text-white/60">Total Documents</div>
                    <div className="mt-3 text-3xl font-semibold">15,240</div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <div className="text-sm text-white/60">AI Queries Today</div>
                    <div className="mt-3 text-3xl font-semibold">1,384</div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <div className="text-sm text-white/60">OCR Jobs</div>
                    <div className="mt-3 text-3xl font-semibold">328</div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <div className="text-sm text-white/60">Active Departments</div>
                    <div className="mt-3 text-3xl font-semibold">12</div>
                </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-3">
                <div className="xl:col-span-2 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <h2 className="text-sm font-semibold">Monthly Document Uploads</h2>
                    <div className="mt-4 h-[340px] rounded-xl border border-white/10 p-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={uploadsData}>
                                <CartesianGrid stroke="#1f2937" strokeDasharray="3 3" />
                                <XAxis dataKey="name" stroke="#9ca3af" />
                                <YAxis stroke="#9ca3af" />
                                <Tooltip content={<CustomTooltip />} />
                                <Bar dataKey="uploads" fill="#38bdf8" radius={[8, 8, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <h2 className="text-sm font-semibold">Usage by Department</h2>
                    <div className="mt-4 h-[340px] rounded-xl border border-white/10 p-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={usageData}
                                    dataKey="value"
                                    nameKey="name"
                                    outerRadius={100}
                                    innerRadius={55}
                                    paddingAngle={4}
                                >
                                    {usageData.map((entry, index) => (
                                        <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="mt-4 space-y-2">
                        {usageData.map((item, index) => (
                            <div key={item.name} className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2">
                                    <span
                                        className="h-2.5 w-2.5 rounded-full"
                                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                                    />
                                    <span className="text-white/70">{item.name}</span>
                                </div>
                                <span>{item.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}