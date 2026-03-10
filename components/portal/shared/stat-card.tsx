import type { LucideIcon } from "lucide-react";

type StatCardProps = {
    title: string;
    description: string;
    icon: LucideIcon;
};

export default function StatCard({
    title,
    description,
    icon: Icon,
}: StatCardProps) {
    return (
        <div className="rounded-[22px] border border-[#000A14]/10 bg-white p-5 shadow-[0_10px_26px_rgba(0,10,20,0.05)]">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#212F8A]/8 text-[#212F8A]">
                <Icon size={24} />
            </div>

            <h4 className="mt-5 text-[16px] font-semibold text-[#000A14]">
                {title}
            </h4>
            <p className="mt-2 text-sm leading-6 text-[#000A14]/55">
                {description}
            </p>
        </div>
    );
}