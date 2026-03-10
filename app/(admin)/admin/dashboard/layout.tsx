import type { ReactNode } from "react"
import { AdminSidebar } from "@/components/admin/sidebar"
import { AdminTopbar } from "@/components/admin/topbar"

export default function AdminLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-[#070c16]">
            <div className="flex">
                <AdminSidebar />
                <div className="flex min-h-screen flex-1 flex-col">
                    <AdminTopbar />
                    <main className="flex-1 p-6">{children}</main>
                </div>
            </div>
        </div>
    )
}