import { Sparkles } from "lucide-react";

type AssistantIntroCardProps = {
    title: string;
    description: string;
};

export default function AssistantIntroCard({
    title,
    description,
}: AssistantIntroCardProps) {
    return (
        <section className="rounded-[22px] border border-[#000A14]/10 bg-white p-6 shadow-[0_10px_26px_rgba(0,10,20,0.05)]">
            <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#212F8A]/8 text-[#212F8A]">
                    <Sparkles size={22} />
                </div>

                <div>
                    <h2 className="text-[18px] font-semibold text-[#000A14]">{title}</h2>
                    <p className="mt-2 max-w-4xl text-[15px] leading-7 text-[#000A14]/60">
                        {description}
                    </p>
                </div>
            </div>
        </section>
    );
}