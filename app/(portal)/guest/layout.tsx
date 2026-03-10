import type { ReactNode } from "react";
import PortalSidebar from "@/components/portal/sidebar/portal-sidebar";

const guestItems = [
    {
        label: "Chatbot",
        href: "/guest",
        icon: "chatbot" as const,
    },
];

export default function GuestLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-[#FDFDFE] text-[#000A14]">
            <PortalSidebar
                roleLabel="Guest"
                items={guestItems}
                userName="Guest User"
                guestLoginCard
            />

            <main className="flex-1 p-10">{children}</main>
        </div>
    );
}