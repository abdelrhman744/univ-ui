import Link from "next/link";
import {
    FileText,
    BookOpen,
    GraduationCap,
    MessageSquare,
} from "lucide-react";
import PortalPageHeader from "@/components/portal/shared/portal-page-header";
import StatCard from "@/components/portal/shared/stat-card";
import DocumentRow from "@/components/portal/shared/document-row";

const quickAccessCards = [
    {
        title: "Academic Documents",
        description: "Browse important student academic files.",
        icon: FileText,
    },
    {
        title: "Program Regulations",
        description: "Check your program rules and policies.",
        icon: BookOpen,
    },
    {
        title: "Course Materials",
        description: "Open course outlines and related documents.",
        icon: GraduationCap,
    },
    {
        title: "AI Assistant",
        description: "Ask questions about university information.",
        icon: MessageSquare,
    },
];

const recentDocuments = [
    {
        title: "Program Regulations",
        meta: "PDF • March 5, 2026",
    },
    {
        title: "Academic Calendar",
        meta: "PDF • March 3, 2026",
    },
    {
        title: "Student Handbook",
        meta: "PDF • February 28, 2026",
    },
    {
        title: "Course Outline",
        meta: "PDF • February 25, 2026",
    },
];

const prompts = [
    "Show my program regulations",
    "What is the academic calendar?",
    "Explain course requirements",
];

export default function StudentDashboardPage() {
    return (
        <div className="px-8 py-7">
            <PortalPageHeader
                title="Student Dashboard"
                subtitle="Access your academic information and university documents"
            />

            <div className="mt-7 rounded-[26px] border border-[#000A14]/10 bg-white p-8 shadow-[0_14px_34px_rgba(0,10,20,0.06)]">
                <h2 className="text-[20px] font-bold text-[#000A14]">
                    Welcome back, Student
                </h2>

                <p className="mt-3 max-w-3xl text-[15px] leading-7 text-[#000A14]/60">
                    Access your academic documents, explore university information, and
                    ask the AI assistant for help.
                </p>

                <div className="mt-7 flex flex-wrap gap-4">
                    <Link
                        href="/student/documents"
                        className="inline-flex items-center gap-2 rounded-2xl bg-[#212F8A] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(33,47,138,0.22)] transition hover:brightness-105"
                    >
                        <FileText size={18} />
                        View Documents
                    </Link>

                    <Link
                        href="/student/chatbot"
                        className="inline-flex items-center gap-2 rounded-2xl border border-[#212F8A] bg-white px-6 py-3 text-sm font-semibold text-[#212F8A] transition hover:bg-[#212F8A]/[0.04]"
                    >
                        <MessageSquare size={18} />
                        Open Chatbot
                    </Link>
                </div>
            </div>

            <section className="mt-9">
                <h3 className="text-[18px] font-semibold text-[#000A14]">
                    Quick Access
                </h3>

                <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    {quickAccessCards.map((card) => (
                        <StatCard
                            key={card.title}
                            title={card.title}
                            description={card.description}
                            icon={card.icon}
                        />
                    ))}
                </div>
            </section>

            <section className="mt-9 grid gap-6 xl:grid-cols-[1.7fr_0.8fr]">
                <div className="rounded-[22px] border border-[#000A14]/10 bg-white p-6 shadow-[0_10px_26px_rgba(0,10,20,0.05)]">
                    <h3 className="text-[18px] font-semibold text-[#000A14]">
                        Recent Documents
                    </h3>

                    <div className="mt-5 space-y-4">
                        {recentDocuments.map((doc) => (
                            <DocumentRow
                                key={doc.title}
                                title={doc.title}
                                meta={doc.meta}
                            />
                        ))}
                    </div>
                </div>

                <div className="rounded-[22px] border border-[#000A14]/10 bg-white p-6 shadow-[0_10px_26px_rgba(0,10,20,0.05)]">
                    <h3 className="text-[18px] font-semibold text-[#000A14]">
                        Ask Nigine AI
                    </h3>

                    <p className="mt-3 text-[15px] leading-7 text-[#000A14]/60">
                        Get instant answers about your documents, regulations, and
                        university information.
                    </p>

                    <p className="mt-6 text-xs font-semibold uppercase tracking-[0.12em] text-[#000A14]/45">
                        Suggested Prompts
                    </p>

                    <div className="mt-3 space-y-3">
                        {prompts.map((prompt) => (
                            <div
                                key={prompt}
                                className="rounded-2xl border border-[#000A14]/8 bg-[#FDFDFE] px-4 py-3 text-[15px] text-[#000A14]"
                            >
                                {prompt}
                            </div>
                        ))}
                    </div>

                    <Link
                        href="/student/chatbot"
                        className="mt-5 inline-flex w-full items-center justify-center rounded-2xl bg-[#212F8A] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(33,47,138,0.22)] transition hover:brightness-105"
                    >
                        Open Chatbot
                    </Link>
                </div>
            </section>
        </div>
    );
}