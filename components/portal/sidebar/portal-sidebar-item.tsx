import Link from "next/link";
import {
    LayoutGrid,
    FileText,
    MessageSquare,
    User,
    CalendarDays,
    BarChart3,
    BadgeDollarSign,
    Facebook,
    type LucideIcon,
} from "lucide-react";

export type IconName =
    | "dashboard"
    | "documents"
    | "chatbot"
    | "user"
    | "events"
    | "analytics"
    | "reports"
    | "facebook";

type PortalSidebarItemProps = {
    href: string;
    label: string;
    icon: IconName;
    active?: boolean;
};

const iconMap: Record<IconName, LucideIcon> = {
    dashboard: LayoutGrid,
    documents: FileText,
    chatbot: MessageSquare,
    user: User,
    events: CalendarDays,
    analytics: BarChart3,
    reports: BadgeDollarSign,
    facebook: Facebook,
};

export default function PortalSidebarItem({
    href,
    label,
    icon,
    active = false,
}: PortalSidebarItemProps) {
    const Icon = iconMap[icon];

    return (
        <Link
            href={href}
            className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-[15px] font-medium transition ${active
                    ? "bg-[#212F8A] text-white shadow-[0_10px_24px_rgba(33,47,138,0.18)]"
                    : "text-[#000A14] hover:bg-[#212F8A]/[0.05]"
                }`}
        >
            <Icon size={19} />
            {label}
        </Link>
    );
}