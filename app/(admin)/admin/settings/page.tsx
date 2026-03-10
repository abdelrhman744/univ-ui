import {
    User,
    Shield,
    Bell,
    Monitor,
    Bot,
    KeyRound,
    TriangleAlert,
    Save,
    Globe,
    Clock3,
    FileText,
    Lock,
} from "lucide-react"

function SectionCard({
    title,
    description,
    icon,
    children,
}: {
    title: string
    description: string
    icon: React.ReactNode
    children: React.ReactNode
}) {
    return (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-white">
            <div className="mb-5 flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-sky-300">
                    {icon}
                </div>

                <div>
                    <h2 className="text-lg font-semibold">{title}</h2>
                    <p className="mt-1 text-sm text-white/60">{description}</p>
                </div>
            </div>

            {children}
        </div>
    )
}

function Input({
    placeholder,
    type = "text",
    defaultValue,
}: {
    placeholder: string
    type?: string
    defaultValue?: string
}) {
    return (
        <input
            type={type}
            defaultValue={defaultValue}
            placeholder={placeholder}
            className="w-full rounded-xl border border-white/10 bg-[#0b1220] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-sky-400/50"
        />
    )
}

function Select({
    defaultValue,
    options,
    label = "Select option",
}: {
    defaultValue?: string
    options: string[]
    label?: string
}) {
    return (
        <select
            defaultValue={defaultValue}
            aria-label={label}
            className="w-full rounded-xl border border-white/10 bg-[#0b1220] px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/50"
        >
            {options.map((option) => (
                <option key={option} value={option} className="bg-[#0b1220] text-white">
                    {option}
                </option>
            ))}
        </select>
    )
}

function ToggleRow({
    title,
    subtitle,
    defaultChecked = false,
}: {
    title: string
    subtitle: string
    defaultChecked?: boolean
}) {
    return (
        <label className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0b1220] px-4 py-4">
            <div>
                <div className="text-sm font-medium text-white">{title}</div>
                <div className="mt-1 text-xs text-white/55">{subtitle}</div>
            </div>

            <input
                type="checkbox"
                defaultChecked={defaultChecked}
                className="h-4 w-4 accent-sky-400"
            />
        </label>
    )
}

export default function SettingsPage() {
    return (
        <div className="space-y-8 text-white">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold">Settings</h1>
                    <p className="mt-1 text-sm text-white/60">
                        Manage administrator profile, security, notifications, AI behavior,
                        and system preferences.
                    </p>
                </div>

                <button className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-sky-400">
                    <Save size={16} />
                    Save Changes
                </button>
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
                <SectionCard
                    title="Admin Profile"
                    description="Manage basic administrator account information."
                    icon={<User size={20} />}
                >
                    <div className="grid gap-4 md:grid-cols-2">
                        <Input placeholder="Full Name" defaultValue="Alex Admin" />
                        <Input
                            placeholder="Email Address"
                            defaultValue="alex.admin@university.edu"
                        />
                        <Input
                            placeholder="Job Title"
                            defaultValue="System Administrator"
                        />
                        <Input placeholder="Department" defaultValue="Central IT" />
                    </div>

                    <div className="mt-4">
                        <Input
                            placeholder="Short Bio"
                            defaultValue="Responsible for university platform configuration, access control, and approval workflows."
                        />
                    </div>
                </SectionCard>

                <SectionCard
                    title="Security"
                    description="Update password and manage account protection."
                    icon={<Shield size={20} />}
                >
                    <div className="grid gap-4">
                        <Input type="password" placeholder="Current Password" />
                        <Input type="password" placeholder="New Password" />
                        <Input type="password" placeholder="Confirm New Password" />
                    </div>

                    <div className="mt-4 grid gap-3">
                        <ToggleRow
                            title="Enable Two-Factor Authentication"
                            subtitle="Require an extra verification step during login."
                            defaultChecked
                        />
                        <ToggleRow
                            title="Sign out from other devices"
                            subtitle="End all active sessions except the current session."
                        />
                    </div>

                    <div className="mt-4 rounded-xl border border-white/10 bg-[#0b1220] p-4">
                        <div className="text-sm font-medium">Last login activity</div>
                        <div className="mt-2 text-xs text-white/55">
                            Last successful login: Today, 9:42 AM
                        </div>
                        <div className="mt-1 text-xs text-white/55">
                            IP address: 192.168.1.24
                        </div>
                    </div>
                </SectionCard>

                <SectionCard
                    title="Notifications"
                    description="Choose how you receive alerts and activity updates."
                    icon={<Bell size={20} />}
                >
                    <div className="grid gap-3">
                        <ToggleRow
                            title="In-app notifications"
                            subtitle="Show notifications inside the admin dashboard."
                            defaultChecked
                        />
                        <ToggleRow
                            title="Email notifications"
                            subtitle="Receive important alerts via email."
                            defaultChecked
                        />
                        <ToggleRow
                            title="Approval alerts"
                            subtitle="Notify when new documents require review."
                            defaultChecked
                        />
                        <ToggleRow
                            title="Security alerts"
                            subtitle="Warn about suspicious logins and permission changes."
                            defaultChecked
                        />
                        <ToggleRow
                            title="Weekly system summary"
                            subtitle="Receive a weekly digest of system activity."
                        />
                    </div>
                </SectionCard>

                <SectionCard
                    title="System Preferences"
                    description="Control dashboard behavior and display preferences."
                    icon={<Monitor size={20} />}
                >
                    <div className="grid gap-4 md:grid-cols-2">
                        <Select defaultValue="Dark" options={["Dark", "Light", "System"]} />
                        <Select
                            defaultValue="English"
                            options={["English", "Arabic", "German"]}
                        />
                        <Select
                            defaultValue="Overview Dashboard"
                            options={[
                                "Overview Dashboard",
                                "Analytics Dashboard",
                                "Approvals Dashboard",
                            ]}
                        />
                        <Select
                            defaultValue="Africa/Cairo"
                            options={[
                                "Africa/Cairo",
                                "UTC",
                                "Europe/Berlin",
                                "Asia/Riyadh",
                            ]}
                        />
                        <Select
                            defaultValue="DD/MM/YYYY"
                            options={["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"]}
                        />
                        <Select
                            defaultValue="Auto Refresh: 30 sec"
                            options={[
                                "Off",
                                "Auto Refresh: 15 sec",
                                "Auto Refresh: 30 sec",
                                "Auto Refresh: 1 min",
                            ]}
                        />
                    </div>
                </SectionCard>

                <SectionCard
                    title="AI & Document Settings"
                    description="Configure OCR, AI responses, and document behavior."
                    icon={<Bot size={20} />}
                >
                    <div className="grid gap-4 md:grid-cols-2">
                        <Select
                            defaultValue="Internal"
                            options={["Public", "Internal", "Confidential"]}
                        />
                        <Select
                            defaultValue="English + Arabic OCR"
                            options={[
                                "English OCR",
                                "Arabic OCR",
                                "English + Arabic OCR",
                            ]}
                        />
                        <Select
                            defaultValue="Detailed"
                            options={["Concise", "Balanced", "Detailed"]}
                        />
                        <Select
                            defaultValue="Approved documents only"
                            options={[
                                "Approved documents only",
                                "All accessible documents",
                            ]}
                        />
                        <Select
                            defaultValue="180 days"
                            options={["30 days", "90 days", "180 days", "365 days"]}
                        />
                        <Select
                            defaultValue="Versioning enabled"
                            options={[
                                "Versioning enabled",
                                "Versioning disabled",
                            ]}
                        />
                    </div>

                    <div className="mt-4 grid gap-3">
                        <ToggleRow
                            title="Allow OCR on uploaded images"
                            subtitle="Convert image-based files into searchable text."
                            defaultChecked
                        />
                        <ToggleRow
                            title="Store extracted text"
                            subtitle="Keep OCR output for chatbot retrieval and search."
                            defaultChecked
                        />
                        <ToggleRow
                            title="Allow AI-generated summaries"
                            subtitle="Generate summaries for approved documents."
                            defaultChecked
                        />
                    </div>
                </SectionCard>

                <SectionCard
                    title="Access Control"
                    description="Set administrative scope and visibility preferences."
                    icon={<KeyRound size={20} />}
                >
                    <div className="grid gap-4 md:grid-cols-2">
                        <Select
                            defaultValue="Admin"
                            options={[
                                "Admin",
                                "University President",
                                "Finance",
                                "Media Center",
                                "Youth Care",
                                "Student",
                                "Guest",
                            ]}
                        />
                        <Select
                            defaultValue="All Departments"
                            options={[
                                "All Departments",
                                "Finance",
                                "Media Center",
                                "Youth Care",
                                "Student Affairs",
                            ]}
                        />
                        <Select
                            defaultValue="Full audit visibility"
                            options={[
                                "Full audit visibility",
                                "Limited audit visibility",
                            ]}
                        />
                        <Select
                            defaultValue="High approval authority"
                            options={[
                                "Low approval authority",
                                "Medium approval authority",
                                "High approval authority",
                            ]}
                        />
                    </div>

                    <div className="mt-4 grid gap-3">
                        <ToggleRow
                            title="View restricted audit history"
                            subtitle="Allow viewing high-sensitivity system events."
                            defaultChecked
                        />
                        <ToggleRow
                            title="Simulate other roles"
                            subtitle="Preview UI and access scope for other roles."
                            defaultChecked
                        />
                    </div>
                </SectionCard>
            </div>

            <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6 text-white">
                <div className="mb-5 flex items-start gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/10 text-red-400">
                        <TriangleAlert size={20} />
                    </div>

                    <div>
                        <h2 className="text-lg font-semibold text-red-400">Danger Zone</h2>
                        <p className="mt-1 text-sm text-white/60">
                            High-impact actions. Use carefully.
                        </p>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    <button className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-300 transition hover:bg-red-500/20">
                        Reset System Logs
                    </button>

                    <button className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-300 transition hover:bg-red-500/20">
                        Archive Inactive Users
                    </button>

                    <button className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-300 transition hover:bg-red-500/20">
                        Disable AI Assistant
                    </button>

                    <button className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-300 transition hover:bg-red-500/20">
                        Delete Test Data
                    </button>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-white">
                    <div className="mb-3 flex items-center gap-3">
                        <Globe size={18} className="text-sky-300" />
                        <h3 className="text-sm font-semibold">Environment</h3>
                    </div>
                    <div className="space-y-2 text-sm text-white/60">
                        <p>Production Cluster</p>
                        <p>Region: Europe West</p>
                        <p>Build: v1.0.8</p>
                    </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-white">
                    <div className="mb-3 flex items-center gap-3">
                        <Clock3 size={18} className="text-sky-300" />
                        <h3 className="text-sm font-semibold">Retention</h3>
                    </div>
                    <div className="space-y-2 text-sm text-white/60">
                        <p>Audit logs: 365 days</p>
                        <p>Extracted text: 180 days</p>
                        <p>Notification history: 90 days</p>
                    </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-white">
                    <div className="mb-3 flex items-center gap-3">
                        <FileText size={18} className="text-sky-300" />
                        <h3 className="text-sm font-semibold">Document Policy</h3>
                    </div>
                    <div className="space-y-2 text-sm text-white/60">
                        <p>Default classification: Internal</p>
                        <p>OCR: Enabled</p>
                        <p>Restricted docs require approval</p>
                    </div>
                </div>
            </div>
        </div>
    )
}