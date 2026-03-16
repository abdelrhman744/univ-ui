"use client";

import PortalPageHeader from "@/components/portal/shared/portal-page-header";
import {
    BarChart,
    Bar,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    LineChart,
    Line,
} from "recharts";

const departmentData = [
    { name: "Engineering", value: 6200 },
    { name: "Finance", value: 1800 },
    { name: "Media", value: 1200 },
    { name: "Youth Care", value: 950 },
    { name: "Student Union", value: 760 },
];

const uploadsData = [
    { month: "Jan", value: 95 },
    { month: "Feb", value: 120 },
    { month: "Mar", value: 140 },
    { month: "Apr", value: 132 },
    { month: "May", value: 168 },
    { month: "Jun", value: 190 },
];

export default function PresidentAnalyticsPage() {
    return (
        <div className="px-8 py-7">
            <PortalPageHeader
                title="Analytics"
                subtitle="Track university-wide performance and platform activity"
            />

            <div className="mt-7 grid gap-6 xl:grid-cols-2">
                <div className="rounded-[22px] border border-[#000A14]/10 bg-white p-6 shadow-[0_10px_26px_rgba(0,10,20,0.05)]">
                    <h3 className="text-[18px] font-semibold text-[#000A14]">
                        Student Distribution by Department
                    </h3>

                    <div className="mt-6 h-[320px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={departmentData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E8ECF3" />
                                <XAxis dataKey="name" stroke="#000A14" fontSize={12} />
                                <YAxis stroke="#000A14" fontSize={12} />
                                <Tooltip />
                                <Bar dataKey="value" fill="#212F8A" radius={[10, 10, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="rounded-[22px] border border-[#000A14]/10 bg-white p-6 shadow-[0_10px_26px_rgba(0,10,20,0.05)]">
                    <h3 className="text-[18px] font-semibold text-[#000A14]">
                        Document Uploads Over Time
                    </h3>

                    <div className="mt-6 h-[320px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={uploadsData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E8ECF3" />
                                <XAxis dataKey="month" stroke="#000A14" fontSize={12} />
                                <YAxis stroke="#000A14" fontSize={12} />
                                <Tooltip />
                                <Line
                                    type="monotone"
                                    dataKey="value"
                                    stroke="#212F8A"
                                    strokeWidth={3}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}