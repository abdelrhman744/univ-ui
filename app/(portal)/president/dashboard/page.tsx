import { Building2, FileText, MessageSquare, Users } from "lucide-react";
import Link from "next/link";
import PortalPageHeader from "@/components/portal/shared/portal-page-header";
import StatCard from "@/components/portal/shared/stat-card";

const stats = [
    {
        title: "Total Students",
        description: "24,850 active students across university departments.",
        icon: Users,
    },
    {
        title: "Total Departments",
        description: "12 academic and administrative departments connected.",
        icon: Building2,
    },
    {
        title: "Active Documents",
        description: "1,248 indexed files available across the platform.",
        icon: FileText,
    },
    {
        title: "AI Queries Today",
        description: "856 assistant requests processed today.",
        icon: MessageSquare,
    },
];

const insights = [
    "Engineering department uploaded 24 new documents this week.",
    "Youth Care events engagement increased by 18% this month.",
    "Finance reports were among the most accessed documents yesterday.",
];

export default function PresidentDashboardPage() {
    return (
        <div className="px-8 py-7">
            <PortalPageHeader
                title="President Dashboard"
                subtitle="Monitor university activity, documents, and system-wide insights"
            />

            <div className="mt-7 rounded-[26px] border border-[#000A14]/10 bg-white p-8 shadow-[0_14px_34px_rgba(0,10,20,0.06)]">
                <h2 className="text-[20px] font-bold text-[#000A14]">
                    Executive Overview
                </h2>
                <p className="mt-3 max-w-3xl text-[15px] leading-7 text-[#000A14]/60">
                    Access high-level analytics, department activity, and AI-powered
                    insights to support better institutional decisions.
                </p>

                <div className="mt-7 flex flex-wrap gap-4">
                    <Link
                        href="/president/analytics"
                        className="inline-flex items-center gap-2 rounded-2xl bg-[#212F8A] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(33,47,138,0.22)] transition hover:brightness-105"
                    >
                        View Analytics
                    </Link>

                    <Link
                        href="/president/chatbot"
                        className="inline-flex items-center gap-2 rounded-2xl border border-[#212F8A] bg-white px-6 py-3 text-sm font-semibold text-[#212F8A] transition hover:bg-[#212F8A]/[0.04]"
                    >
                        Ask AI Assistant
                    </Link>
                </div>
            </div>

            <section className="mt-9">
                <h3 className="text-[18px] font-semibold text-[#000A14]">
                    Executive Metrics
                </h3>

                <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    {stats.map((card) => (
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
                    Quick Insights
                </h3>

                <div className="mt-5 space-y-4">
                    {insights.map((item) => (
                        <div
                            key={item}
                            className="rounded-2xl border border-[#000A14]/8 bg-[#F7F8FC] px-5 py-4 text-[15px] text-[#000A14]/80"
                        >
                            {item}
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}