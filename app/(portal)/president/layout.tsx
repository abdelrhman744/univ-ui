import type { ReactNode } from "react";
import PortalSidebar from "@/components/portal/sidebar/portal-sidebar";

const presidentItems = [
    {
        label: "Dashboard",
        href: "/president/dashboard",
        icon: "dashboard" as const,
    },
    {
        label: "Analytics",
        href: "/president/analytics",
        icon: "analytics" as const,
    },
    {
        label: "Chatbot",
        href: "/president/chatbot",
        icon: "chatbot" as const,
    },
];

export default function PresidentLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-[#FDFDFE] text-[#000A14]">
            <PortalSidebar
                roleLabel="President"
                items={presidentItems}
                userName="President User"
                userEmail="president@university.edu"
                showSignOut
            />

            <main className="flex-1 bg-[#FDFDFE]">{children}</main>
        </div>
    );
}