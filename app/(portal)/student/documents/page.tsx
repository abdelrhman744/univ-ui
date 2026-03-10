"use client";

import { useState } from "react";
import { Eye, Download, FileText, SlidersHorizontal } from "lucide-react";
import PortalPageHeader from "@/components/portal/shared/portal-page-header";

const filters = [
    "All",
    "Regulations",
    "Academic",
    "Courses",
    "Announcements",
];

const documents = [
    {
        title: "Program Regulations",
        category: "Regulations",
        meta: "PDF • March 5, 2026 • 2.4 MB",
    },
    {
        title: "Academic Calendar 2025-2026",
        category: "Academic",
        meta: "PDF • March 3, 2026 • 1.8 MB",
    },
    {
        title: "Student Handbook",
        category: "Academic",
        meta: "PDF • February 28, 2026 • 2.1 MB",
    },
    {
        title: "Course Outline",
        category: "Courses",
        meta: "PDF • February 25, 2026 • 1.2 MB",
    },
    {
        title: "University Announcement",
        category: "Announcements",
        meta: "PDF • February 20, 2026 • 1.0 MB",
    },
];

export default function StudentDocumentsPage() {
    const [activeFilter, setActiveFilter] = useState("All");

    const filteredDocuments =
        activeFilter === "All"
            ? documents
            : documents.filter((doc) => doc.category === activeFilter);

    return (
        <div className="px-8 py-7">
            <PortalPageHeader
                title="Documents"
                subtitle="Browse academic and university documents available to you"
            />

            {/* Filters */}
            <section className="mt-7">
                <div className="flex flex-wrap items-center gap-3">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`rounded-2xl px-5 py-3 text-sm font-semibold transition ${activeFilter === filter
                                    ? "bg-[#212F8A] text-white shadow-[0_10px_22px_rgba(33,47,138,0.20)]"
                                    : "bg-transparent text-[#000A14]/62 hover:bg-[#212F8A]/[0.04]"
                                }`}
                        >
                            {filter}
                        </button>
                    ))}

                    <button className="ml-auto inline-flex items-center gap-2 rounded-2xl border border-[#000A14]/10 bg-white px-5 py-3 text-sm font-semibold text-[#000A14]">
                        <SlidersHorizontal size={18} />
                        Filter
                    </button>
                </div>

                {/* Helper */}
                <div className="mt-6 rounded-2xl border border-[#212F8A]/10 bg-[#212F8A]/[0.04] px-4 py-4 text-[15px] text-[#212F8A]">
                    Use filters to quickly find your academic documents.
                </div>

                {/* Documents */}
                <div className="mt-6 space-y-4">
                    {filteredDocuments.map((doc) => (
                        <div
                            key={doc.title}
                            className="flex items-center justify-between rounded-[22px] border border-[#000A14]/10 bg-white px-5 py-5 shadow-[0_10px_26px_rgba(0,10,20,0.05)]"
                        >
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#212F8A]/8 text-[#212F8A]">
                                    <FileText size={22} />
                                </div>

                                <div>
                                    <h3 className="text-[16px] font-semibold text-[#000A14]">
                                        {doc.title}
                                    </h3>

                                    <div className="mt-2 flex items-center gap-3 text-sm text-[#000A14]/55">
                                        <span className="rounded-lg bg-[#212F8A]/8 px-2.5 py-1 text-[#212F8A]">
                                            {doc.category}
                                        </span>
                                        <span>{doc.meta}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 text-[#000A14]/55">
                                <button className="transition hover:text-[#212F8A]">
                                    <Eye size={20} />
                                </button>

                                <button className="transition hover:text-[#212F8A]">
                                    <Download size={20} />
                                </button>
                            </div>
                        </div>
                    ))}

                    {filteredDocuments.length === 0 && (
                        <p className="text-center text-[#000A14]/50 mt-8">
                            No documents found.
                        </p>
                    )}
                </div>
            </section>
        </div>
    );
}