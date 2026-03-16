import { CalendarDays, Trophy, Users, FileText } from "lucide-react";
import PortalPageHeader from "@/components/portal/shared/portal-page-header";
import StatCard from "@/components/portal/shared/stat-card";
import Link from "next/link";

const cards = [
    {
        title: "Upcoming Events",
        description: "6 events planned during the current month.",
        icon: CalendarDays,
    },
    {
        title: "Participants",
        description: "1,480 students joined activities this semester.",
        icon: Users,
    },
    {
        title: "Completed Activities",
        description: "18 programs completed successfully this year.",
        icon: Trophy,
    },
    {
        title: "Event Documents",
        description: "Participation forms and guidelines available.",
        icon: FileText,
    },
];

const upcoming = [
    {
        title: "Sports Event",
        meta: "March 20, 2026 • Main Stadium",
    },
    {
        title: "Cultural Festival",
        meta: "March 24, 2026 • University Hall",
    },
    {
        title: "Student Conference",
        meta: "April 2, 2026 • Conference Center",
    },
];

export default function YouthCareDashboardPage() {
    return (
        <div className="px-8 py-7">
            <PortalPageHeader
                title="Youth Care Dashboard"
                subtitle="Manage activities, student engagement, and upcoming university events"
            />

            <div className="mt-7 rounded-[26px] border border-[#000A14]/10 bg-white p-8 shadow-[0_14px_34px_rgba(0,10,20,0.06)]">
                <h2 className="text-[20px] font-bold text-[#000A14]">
                    Youth Care Overview
                </h2>
                <p className="mt-3 max-w-3xl text-[15px] leading-7 text-[#000A14]/60">
                    Track activities, manage events, and support student participation in
                    university programs.
                </p>

                <div className="mt-7 flex flex-wrap gap-4">
                    <Link
                        href="/youth-care/events"
                        className="rounded-2xl bg-[#212F8A] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(33,47,138,0.22)]"
                    >
                        View Events
                    </Link>

                    <Link
                        href="/youth-care/chatbot"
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
                    Upcoming Events
                </h3>

                <div className="mt-5 space-y-4">
                    {upcoming.map((item) => (
                        <div
                            key={item.title}
                            className="rounded-2xl border border-[#000A14]/8 bg-[#F7F8FC] px-5 py-4"
                        >
                            <p className="text-[16px] font-semibold text-[#000A14]">
                                {item.title}
                            </p>
                            <p className="mt-1 text-sm text-[#000A14]/55">{item.meta}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}