import type { ReactNode } from "react";
import PortalSidebar from "@/components/portal/sidebar/portal-sidebar";

const mediaItems = [
    {
        label: "Dashboard",
        href: "/media-center/dashboard",
        icon: "dashboard" as const,
    },
    {
        label: "Facebook",
        href: "/media-center/facebook",
        icon: "facebook" as const,
    },
    {
        label: "Chatbot",
        href: "/media-center/chatbot",
        icon: "chatbot" as const,
    },
];

export default function MediaCenterLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-[#FDFDFE] text-[#000A14]">
            <PortalSidebar
                roleLabel="Media Center"
                items={mediaItems}
                userName="Media Center User"
                userEmail="media@university.edu"
                showSignOut
            />

            <main className="flex-1 bg-[#FDFDFE]">{children}</main>
        </div>
    );
}