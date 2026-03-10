import Link from "next/link";
import { LogOut, User } from "lucide-react";

type PortalUserCardProps = {
    name: string;
    email?: string;
    showSignOut?: boolean;
};

export default function PortalUserCard({
    name,
    email,
    showSignOut = false,
}: PortalUserCardProps) {
    return (
        <div className="rounded-2xl border border-[#000A14]/10 bg-white p-4 shadow-[0_12px_30px_rgba(0,10,20,0.06)]">
            <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#212F8A] text-white">
                    <User size={20} />
                </div>

                <div>
                    <p className="text-[16px] font-semibold text-[#000A14]">{name}</p>
                    {email ? (
                        <p className="text-sm text-[#000A14]/55">{email}</p>
                    ) : null}
                </div>
            </div>

            {showSignOut ? (
                <Link
                    href="/login"
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[#212F8A]/15 bg-[#212F8A]/[0.04] px-4 py-2.5 text-sm font-medium text-[#212F8A] transition hover:bg-[#212F8A]/[0.08]"
                >
                    <LogOut size={16} />
                    Sign Out
                </Link>
            ) : null}
        </div>
    );
}