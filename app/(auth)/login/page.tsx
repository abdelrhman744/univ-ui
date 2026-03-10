import Link from "next/link";
import {
    Bot,
    KeyRound,
    Lock,
    Mail,
    Search,
    ShieldCheck,
    Sparkles,
    UserCircle2,
} from "lucide-react";

const roles = [
    "Guest",
    "Student",
    "Youth Care",
    "Finance",
    "Media Center",
    "President",
];

const features = [
    {
        title: "Secure Access",
        description: "Enterprise-grade security",
        icon: ShieldCheck,
    },
    {
        title: "AI Chatbot",
        description: "Intelligent document assistant",
        icon: Bot,
    },
    {
        title: "Smart Document Search",
        description: "Find information instantly",
        icon: Search,
    },
    {
        title: "Role-Based Permissions",
        description: "Customized access control",
        icon: Lock,
    },
];

const highlights = [
    "Upload and analyze university documents with OCR",
    "AI-powered chatbot for instant answers",
    "Role-based access for all stakeholders",
];

export default function LoginPage() {
    return (
        <main className="relative min-h-screen overflow-hidden bg-[#FDFDFE] text-[#000A14]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_22%,rgba(33,47,138,0.08),transparent_22%),radial-gradient(circle_at_45%_56%,rgba(33,47,138,0.06),transparent_26%),linear-gradient(135deg,#FDFDFE_0%,#F7F8FC_45%,#F3F5FB_100%)]" />

            <section className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 py-10 lg:px-8">
                <div className="grid w-full gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
                    <div className="flex flex-col justify-center">
                        <div className="mb-8 flex items-center gap-4">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#212F8A] to-[#3A4FE0] shadow-[0_12px_28px_rgba(33,47,138,0.24)]">
                                <Sparkles className="h-7 w-7 text-[#FDFDFE]" />
                            </div>

                            <div>
                                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                                    Nigine
                                </h1>
                                <p className="text-sm font-medium text-[#212F8A] sm:text-base">
                                    University Intelligence System
                                </p>
                            </div>
                        </div>

                        <div className="max-w-xl">
                            <p className="text-2xl font-medium leading-relaxed text-[#000A14]/72 sm:text-3xl">
                                Connect students, departments, and administration through an
                                intelligent document and data management platform.
                            </p>
                        </div>

                        <div className="mt-10 grid gap-4 sm:grid-cols-2">
                            {features.map((feature) => {
                                const Icon = feature.icon;

                                return (
                                    <div
                                        key={feature.title}
                                        className="rounded-[22px] border border-[#000A14]/10 bg-white p-5 shadow-[0_12px_28px_rgba(0,10,20,0.06)] transition duration-300 hover:border-[#212F8A]/25 hover:shadow-[0_14px_30px_rgba(33,47,138,0.10)]"
                                    >
                                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#212F8A]/10 text-[#212F8A]">
                                            <Icon className="h-6 w-6" />
                                        </div>

                                        <h2 className="text-lg font-semibold text-[#000A14]">
                                            {feature.title}
                                        </h2>
                                        <p className="mt-2 text-sm leading-6 text-[#000A14]/55">
                                            {feature.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>

                        <ul className="mt-12 space-y-4">
                            {highlights.map((item) => (
                                <li
                                    key={item}
                                    className="flex items-start gap-3 text-base text-[#000A14]/68"
                                >
                                    <span className="mt-2 h-2 w-2 rounded-full bg-[#212F8A]" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex items-center justify-center">
                        <div className="w-full max-w-[520px] rounded-[28px] border border-[#000A14]/10 bg-white p-7 shadow-[0_20px_60px_rgba(0,10,20,0.10)] sm:p-9">
                            <div className="text-center">
                                <h2 className="text-4xl font-bold tracking-tight text-[#000A14]">
                                    Welcome Back
                                </h2>
                                <p className="mt-3 text-base text-[#000A14]/55">
                                    Sign in to access your dashboard
                                </p>
                            </div>

                            <form className="mt-10 space-y-6">
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-3 block text-sm font-semibold text-[#000A14]"
                                    >
                                        University Email
                                    </label>

                                    <div className="flex h-14 items-center gap-3 rounded-2xl border border-[#000A14]/14 bg-[#FDFDFE] px-4 text-[#000A14]/60 transition focus-within:border-[#212F8A]/45">
                                        <Mail className="h-5 w-5 text-[#000A14]/38" />
                                        <input
                                            id="email"
                                            type="email"
                                            placeholder="student@university.edu"
                                            className="h-full w-full bg-transparent text-sm text-[#000A14] outline-none placeholder:text-[#000A14]/35"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="password"
                                        className="mb-3 block text-sm font-semibold text-[#000A14]"
                                    >
                                        Password or Student ID
                                    </label>

                                    <div className="flex h-14 items-center gap-3 rounded-2xl border border-[#000A14]/14 bg-[#FDFDFE] px-4 text-[#000A14]/60 transition focus-within:border-[#212F8A]/45">
                                        <KeyRound className="h-5 w-5 text-[#000A14]/38" />
                                        <input
                                            id="password"
                                            type="password"
                                            placeholder="Enter your password or student ID"
                                            className="h-full w-full bg-transparent text-sm text-[#000A14] outline-none placeholder:text-[#000A14]/35"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="h-14 w-full rounded-2xl bg-gradient-to-r from-[#212F8A] to-[#4053E6] text-base font-semibold text-[#FDFDFE] shadow-[0_12px_24px_rgba(33,47,138,0.28)] transition hover:scale-[1.01] hover:brightness-105"
                                >
                                    Sign In
                                </button>
                            </form>

                            <div className="my-7 flex items-center gap-4">
                                <div className="h-px flex-1 bg-[#000A14]/10" />
                                <span className="text-sm text-[#000A14]/45">or</span>
                                <div className="h-px flex-1 bg-[#000A14]/10" />
                            </div>

                            <Link
                                href="/guest"
                                className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl border border-[#000A14]/16 bg-white text-base font-semibold text-[#000A14] transition hover:border-[#212F8A]/35 hover:bg-[#212F8A]/[0.03]"
                            >
                                <UserCircle2 className="h-5 w-5" />
                                Continue as Guest
                            </Link>

                            <p className="mt-8 text-center text-sm text-[#000A14]/42">
                                Each user sees a different interface based on their role.
                            </p>

                            <div className="mt-8 flex items-center justify-center gap-4 text-sm font-medium">
                                <button className="text-[#212F8A] transition hover:opacity-80">
                                    Forgot Password?
                                </button>
                                <span className="text-[#000A14]/18">•</span>
                                <button className="text-[#212F8A] transition hover:opacity-80">
                                    Help &amp; Support
                                </button>
                            </div>

                            <div className="mt-10 text-center">
                                <p className="text-sm text-[#000A14]/42">
                                    System supports multiple roles:
                                </p>

                                <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                                    {roles.map((role) => (
                                        <span
                                            key={role}
                                            className="rounded-full border border-[#000A14]/10 bg-[#FDFDFE] px-4 py-2 text-sm text-[#000A14]/70"
                                        >
                                            {role}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}