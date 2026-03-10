"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, LogIn, User } from "lucide-react";
import PortalSidebarItem from "./portal-sidebar-item";
import PortalUserCard from "./portal-user-card";

type SidebarItem = {
    label: string;
    href: string;
    icon: "dashboard" | "documents" | "chatbot" | "user";
};

type PortalSidebarProps = {
    roleLabel: string;
    items: SidebarItem[];
    userName: string;
    userEmail?: string;
    showSignOut?: boolean;
    guestLoginCard?: boolean;
};

export default function PortalSidebar({
    roleLabel,
    items,
    userName,
    userEmail,
    showSignOut = false,
    guestLoginCard = false,
}: PortalSidebarProps) {
    const pathname = usePathname();

    return (
        <aside className="flex w-[255px] flex-col justify-between border-r border-[#000A14]/10 bg-[#FDFDFE]">
            <div>
                <div className="border-b border-[#000A14]/10 px-6 py-7">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#212F8A] to-[#4053E6] text-white shadow-[0_10px_24px_rgba(33,47,138,0.20)]">
                            <Sparkles size={18} />
                        </div>

                        <div>
                            <h1 className="text-[18px] font-semibold text-[#212F8A]">
                                Nigine
                            </h1>
                            <p className="text-xs text-[#000A14]/55">
                                University Intelligence System
                            </p>
                        </div>
                    </Link>
                </div>

                <div className="px-6 py-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#212F8A]/8 px-4 py-2 text-sm font-medium text-[#212F8A]">
                        <User size={14} />
                        {roleLabel}
                    </span>
                </div>

                <nav className="space-y-2 px-4 py-3">
                    {items.map((item) => (
                        <PortalSidebarItem
                            key={item.href}
                            href={item.href}
                            label={item.label}
                            icon={item.icon}
                            active={pathname === item.href}
                        />
                    ))}
                </nav>
            </div>

            <div className="p-4">
                {guestLoginCard ? (
                    <div className="rounded-2xl bg-gradient-to-b from-[#212F8A] to-[#3A4FE0] p-5 text-white">
                        <p className="mb-2 text-sm font-semibold">Want more features?</p>
                        <p className="mb-4 text-xs opacity-90">
                            Login to access full university features.
                        </p>

                        <Link
                            href="/login"
                            className="flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-[#212F8A]"
                        >
                            <LogIn size={16} />
                            Login Now
                        </Link>
                    </div>
                ) : (
                    <PortalUserCard
                        name={userName}
                        email={userEmail}
                        showSignOut={showSignOut}
                    />
                )}
            </div>
        </aside>
    );
}