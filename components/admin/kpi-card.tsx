import { ReactNode } from "react"

type Props = {
    title: string
    value: string
    sub?: string
    icon?: ReactNode
}

export function KpiCard({ title, value, sub, icon }: Props) {
    return (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.02)]">
            <div className="flex items-center justify-between">
                <div className="text-xs font-medium uppercase tracking-wide text-white/60">
                    {title}
                </div>

                {icon ? (
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-sky-300">
                        {icon}
                    </div>
                ) : null}
            </div>

            <div className="mt-2 text-3xl font-semibold">{value}</div>

            {sub ? <div className="mt-2 text-sm text-white/60">{sub}</div> : null}
        </div>
    )
}