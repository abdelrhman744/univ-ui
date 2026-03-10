import type { ReactNode } from "react";
import PortalSidebar from "@/components/portal/sidebar/portal-sidebar";

const studentItems = [
    {
        label: "Dashboard",
        href: "/student/dashboard",
        icon: "dashboard" as const,
    },
    {
        label: "Documents",
        href: "/student/documents",
        icon: "documents" as const,
    },
    {
        label: "Chatbot",
        href: "/student/chatbot",
        icon: "chatbot" as const,
    },
];

export default function StudentLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-[#FDFDFE] text-[#000A14]">
            <PortalSidebar
                roleLabel="Student"
                items={studentItems}
                userName="Student User"
                userEmail="student@university.edu"
                showSignOut
            />

            <main className="flex-1 bg-[#FDFDFE]">{children}</main>
        </div>
    );
}