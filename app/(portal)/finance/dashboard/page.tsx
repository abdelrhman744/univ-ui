import { BadgeDollarSign, Receipt, Clock3, FileText } from "lucide-react";
import PortalPageHeader from "@/components/portal/shared/portal-page-header";
import StatCard from "@/components/portal/shared/stat-card";
import Link from "next/link";

const cards = [
    {
        title: "Tuition Revenue",
        description: "EGP 8.4M collected during the current semester.",
        icon: BadgeDollarSign,
    },
    {
        title: "Student Payments",
        description: "2,130 student payments successfully recorded.",
        icon: Receipt,
    },
    {
        title: "Pending Payments",
        description: "328 payments still pending confirmation.",
        icon: Clock3,
    },
    {
        title: "Financial Reports",
        description: "Monthly summaries and budget reports ready.",
        icon: FileText,
    },
];

const reports = [
    "Semester Tuition Summary",
    "Department Budget Overview",
    "Pending Payment Report",
];

export default function FinanceDashboardPage() {
    return (
        <div className="px-8 py-7">
            <PortalPageHeader
                title="Finance Dashboard"
                subtitle="Track payments, revenue, and financial reporting across the university"
            />

            <div className="mt-7 rounded-[26px] border border-[#000A14]/10 bg-white p-8 shadow-[0_14px_34px_rgba(0,10,20,0.06)]">
                <h2 className="text-[20px] font-bold text-[#000A14]">
                    Financial Overview
                </h2>
                <p className="mt-3 max-w-3xl text-[15px] leading-7 text-[#000A14]/60">
                    Monitor tuition collection, payment status, and department-level
                    reporting in one place.
                </p>

                <div className="mt-7 flex flex-wrap gap-4">
                    <Link
                        href="/finance/reports"
                        className="rounded-2xl bg-[#212F8A] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(33,47,138,0.22)]"
                    >
                        View Reports
                    </Link>

                    <Link
                        href="/finance/chatbot"
                        className="rounded-2xl border border-[#212F8A] bg-white px-6 py-3 text-sm font-semibold text-[#212F8A]"
                    >
                        Ask AI Assistant
                    </Link>
                </div>
            </div>

            <section className="mt-9">
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    {cards.map((card) => (
                        <StatCard
                            key={card.title}
                            title={card.title}
                            description={card.description}
                            icon={card.icon}
                        />
                    ))}
                </div>
            </section>

            <section className="mt-9 rounded-[22px] border border-[#000A14]/10 bg-white p-6 shadow-[0_10px_26px_rgba(0,10,20,0.05)]">
                <h3 className="text-[18px] font-semibold text-[#000A14]">
                    Recent Reports
                </h3>

                <div className="mt-5 space-y-4">
                    {reports.map((item) => (
                        <div
                            key={item}
                            className="rounded-2xl border border-[#000A14]/8 bg-[#F7F8FC] px-5 py-4 text-[15px] text-[#000A14]"
                        >
                            {item}
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}