import type { ReactNode } from "react";
import PortalSidebar from "@/components/portal/sidebar/portal-sidebar";

const financeItems = [
    {
        label: "Dashboard",
        href: "/finance/dashboard",
        icon: "dashboard" as const,
    },
    {
        label: "Reports",
        href: "/finance/reports",
        icon: "reports" as const,
    },
    {
        label: "Chatbot",
        href: "/finance/chatbot",
        icon: "chatbot" as const,
    },
];

export default function FinanceLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-[#FDFDFE] text-[#000A14]">
            <PortalSidebar
                roleLabel="Finance"
                items={financeItems}
                userName="Finance User"
                userEmail="finance@university.edu"
                showSignOut
            />

            <main className="flex-1 bg-[#FDFDFE]">{children}</main>
        </div>
    );
}