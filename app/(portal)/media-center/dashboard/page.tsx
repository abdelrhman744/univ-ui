import { Facebook, Megaphone, MessageCircleMore, Eye } from "lucide-react";
import PortalPageHeader from "@/components/portal/shared/portal-page-header";
import StatCard from "@/components/portal/shared/stat-card";
import Link from "next/link";

const cards = [
    {
        title: "Total Posts",
        description: "148 media posts published this month.",
        icon: Facebook,
    },
    {
        title: "Reach",
        description: "Estimated reach exceeded 78,000 users.",
        icon: Eye,
    },
    {
        title: "Comments",
        description: "2,430 comments tracked across recent posts.",
        icon: MessageCircleMore,
    },
    {
        title: "Announcements",
        description: "12 important university announcements shared.",
        icon: Megaphone,
    },
];

const posts = [
    "University Open Day announcement",
    "Cultural Festival photo coverage",
    "Sports Event official highlights",
];

export default function MediaCenterDashboardPage() {
    return (
        <div className="px-8 py-7">
            <PortalPageHeader
                title="Media Center Dashboard"
                subtitle="Track media content, announcements, and social engagement"
            />

            <div className="mt-7 rounded-[26px] border border-[#000A14]/10 bg-white p-8 shadow-[0_14px_34px_rgba(0,10,20,0.06)]">
                <h2 className="text-[20px] font-bold text-[#000A14]">
                    Media Overview
                </h2>
                <p className="mt-3 max-w-3xl text-[15px] leading-7 text-[#000A14]/60">
                    Manage announcements, track reach, and monitor social media activity
                    across university communication channels.
                </p>

                <div className="mt-7 flex flex-wrap gap-4">
                    <Link
                        href="/media-center/facebook"
                        className="rounded-2xl bg-[#212F8A] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(33,47,138,0.22)]"
                    >
                        View Facebook Content
                    </Link>

                    <Link
                        href="/media-center/chatbot"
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
                    Recent Media Highlights
                </h3>

                <div className="mt-5 space-y-4">
                    {posts.map((item) => (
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