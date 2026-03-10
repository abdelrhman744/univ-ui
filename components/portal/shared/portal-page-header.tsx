type PortalPageHeaderProps = {
    title: string;
    subtitle: string;
};

export default function PortalPageHeader({
    title,
    subtitle,
}: PortalPageHeaderProps) {
    return (
        <header className="border-b border-[#000A14]/10 pb-6">
            <h1 className="text-[22px] font-bold text-[#000A14]">{title}</h1>
            <p className="mt-1 max-w-2xl text-[15px] text-[#000A14]/60">
                {subtitle}
            </p>
        </header>
    );
}