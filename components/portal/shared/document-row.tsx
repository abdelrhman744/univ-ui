import { ArrowRight, FileText } from "lucide-react";

type DocumentRowProps = {
    title: string;
    meta: string;
};

export default function DocumentRow({ title, meta }: DocumentRowProps) {
    return (
        <div className="flex items-center justify-between rounded-2xl border border-[#000A14]/8 bg-[#FDFDFE] px-4 py-4">
            <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#212F8A]/8 text-[#212F8A]">
                    <FileText size={20} />
                </div>

                <div>
                    <p className="text-[16px] font-semibold text-[#000A14]">{title}</p>
                    <p className="text-sm text-[#000A14]/55">{meta}</p>
                </div>
            </div>

            <ArrowRight className="text-[#000A14]/45" size={20} />
        </div>
    );
}