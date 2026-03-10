import { Users, Clock, Cpu, ShieldAlert } from "lucide-react"
import { KpiCard } from "@/components/admin/kpi-card"
import { AuditList } from "@/components/admin/audit-list"
import { SystemTrafficChart } from "@/components/admin/system-traffic-chart"

export default function AdminDashboardPage() {
    return (
        <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <KpiCard
                    title="Total Users"
                    value="12,450"
                    sub="+12%"
                    icon={<Users size={18} />}
                />

                <KpiCard
                    title="Pending Approvals"
                    value="24"
                    sub="High priority"
                    icon={<Clock size={18} />}
                />

                <KpiCard
                    title="System Load"
                    value="45%"
                    sub="Normal"
                    icon={<Cpu size={18} />}
                />

                <KpiCard
                    title="Security Alerts"
                    value="3"
                    sub="Action needed"
                    icon={<ShieldAlert size={18} />}
                />
            </div>

            <div className="grid gap-6 xl:grid-cols-3">
                <div className="xl:col-span-2 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-white">
                    <div className="text-sm font-semibold">System Traffic</div>
                    <div className="mt-4 h-[360px] rounded-xl border border-white/10 p-4">
                        <SystemTrafficChart />
                    </div>
                </div>

                <AuditList />
            </div>
        </div>
    )
}