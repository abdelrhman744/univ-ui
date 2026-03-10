"use client"

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid
} from "recharts"

const data = [
    { name: "Mon", traffic: 120 },
    { name: "Tue", traffic: 210 },
    { name: "Wed", traffic: 180 },
    { name: "Thu", traffic: 260 },
    { name: "Fri", traffic: 200 },
    { name: "Sat", traffic: 240 },
    { name: "Sun", traffic: 190 },
]

// Tooltip شكله احترافي بدل المربع الأبيض
interface TooltipProps {
    active?: boolean
    payload?: Array<{ value: number }>
    label?: string
}

function CustomTooltip({ active, payload, label }: TooltipProps) {
    if (active && payload && payload.length) {
        return (
            <div className="rounded-xl border border-white/10 bg-[#0b1220] px-4 py-3 shadow-xl backdrop-blur">
                <p className="text-xs text-white/60">{label}</p>

                <p className="text-sm font-semibold text-sky-400">
                    {payload[0].value} requests
                </p>
            </div>
        )
    }

    return null
}

export function SystemTrafficChart() {
    return (
        <ResponsiveContainer width="100%" height={320}>
            <LineChart data={data}>
                <CartesianGrid stroke="#1f2937" strokeDasharray="3 3" />

                <XAxis dataKey="name" stroke="#9ca3af" />

                <YAxis stroke="#9ca3af" />

                <Tooltip
                    content={<CustomTooltip />}
                    cursor={{ stroke: "#38bdf8", strokeWidth: 1 }}
                />

                <Line
                    type="monotone"
                    dataKey="traffic"
                    stroke="#38bdf8"
                    strokeWidth={3}
                    dot={{ r: 4, fill: "#38bdf8" }}
                />
            </LineChart>
        </ResponsiveContainer>
    )
}