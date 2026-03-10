"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Users,
    CheckCircle,
    BarChart3,
    ClipboardList,
    Settings,
} from "lucide-react";

const items = [
    { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "User Management", href: "/admin/users", icon: Users },
    { name: "Approvals", href: "/admin/approvals", icon: CheckCircle },
    { name: "System Analytics", href: "/admin/analytics", icon: BarChart3 },
    { name: "Audit Logs", href: "/admin/audit", icon: ClipboardList },
    { name: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminSidebar() {
    const pathname = usePathname();

    return (
        <aside className="h-screen w-[260px] border-r border-white/10 bg-[#0b1220] text-white">
            <div className="px-6 py-6 text-lg font-semibold">Nigine</div>

            <nav className="px-3">
                <ul className="space-y-1">
                    {items.map((item) => {
                        const Icon = item.icon;
                        const active = pathname === item.href;

                        return (
                            <li key={item.name}>
                                <Link
                                    href={item.href}
                                    className={`flex items-center gap-3 rounded-xl px-4 py-2 text-sm transition
                  
                  ${active
                                            ? "bg-white/10 text-white border border-white/10"
                                            : "text-white/70 hover:bg-white/5 hover:text-white"
                                        }
                  
                  `}
                                >
                                    <Icon size={18} />
                                    {item.name}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </aside>
    );
}
