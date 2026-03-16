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
} from "recharts";

const paymentsData = [
    { semester: "Sem 1", value: 2.1 },
    { semester: "Sem 2", value: 2.8 },
    { semester: "Sem 3", value: 3.4 },
    { semester: "Sem 4", value: 4.1 },
];

const reports = [
    {
        title: "Semester Tuition Summary",
        meta: "PDF • March 8, 2026 • 2.3 MB",
    },
    {
        title: "Department Budget Overview",
        meta: "PDF • March 4, 2026 • 1.9 MB",
    },
    {
        title: "Pending Payment Report",
        meta: "PDF • February 27, 2026 • 1.5 MB",
    },
];

export default function FinanceReportsPage() {
    return (
        <div className="px-8 py-7">
            <PortalPageHeader
                title="Reports"
                subtitle="Review payment summaries, budgets, and financial documents"
            />

            <div className="mt-7 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                <div className="rounded-[22px] border border-[#000A14]/10 bg-white p-6 shadow-[0_10px_26px_rgba(0,10,20,0.05)]">
                    <h3 className="text-[18px] font-semibold text-[#000A14]">
                        Tuition Payments by Semester
                    </h3>

                    <div className="mt-6 h-[320px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={paymentsData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E8ECF3" />
                                <XAxis dataKey="semester" stroke="#000A14" fontSize={12} />
                                <YAxis stroke="#000A14" fontSize={12} />
                                <Tooltip />
                                <Bar dataKey="value" fill="#212F8A" radius={[10, 10, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="rounded-[22px] border border-[#000A14]/10 bg-white p-6 shadow-[0_10px_26px_rgba(0,10,20,0.05)]">
                    <h3 className="text-[18px] font-semibold text-[#000A14]">
                        Financial Documents
                    </h3>

                    <div className="mt-5 space-y-4">
                        {reports.map((item) => (
                            <div
                                key={item.title}
                                className="rounded-2xl border border-[#000A14]/8 bg-[#F7F8FC] px-5 py-4"
                            >
                                <p className="text-[15px] font-semibold text-[#000A14]">
                                    {item.title}
                                </p>
                                <p className="mt-1 text-sm text-[#000A14]/55">{item.meta}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}