import type { ReactNode } from "react";
import PortalSidebar from "@/components/portal/sidebar/portal-sidebar";

const youthCareItems = [
    {
        label: "Dashboard",
        href: "/youth-care/dashboard",
        icon: "dashboard" as const,
    },
    {
        label: "Events",
        href: "/youth-care/events",
        icon: "events" as const,
    },
    {
        label: "Chatbot",
        href: "/youth-care/chatbot",
        icon: "chatbot" as const,
    },
];

export default function YouthCareLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-[#FDFDFE] text-[#000A14]">
            <PortalSidebar
                roleLabel="Youth Care"
                items={youthCareItems}
                userName="Youth Care User"
                userEmail="youthcare@university.edu"
                showSignOut
            />

            <main className="flex-1 bg-[#FDFDFE]">{children}</main>
        </div>
    );
}