"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function LoginPage() {

    const router = useRouter()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const handleLogin = () => {

        const adminEmail = "admin@nigine.com"
        const adminPassword = "123456"

        if (email === adminEmail && password === adminPassword) {

            document.cookie = "admin-session=true"

            router.push("/admin/dashboard")

        } else {

            setError("Invalid email or password")

        }
    }

    return (
        <div className="min-h-screen bg-[#070c16] text-white flex items-center justify-center">

            <div className="w-[520px] rounded-2xl border border-white/10 bg-white/[0.03] p-8">

                <div className="text-2xl font-semibold">Nigine</div>

                <div className="mt-1 text-sm text-white/60">
                    University Intelligence System
                </div>

                <div className="mt-8 space-y-4">

                    <div>
                        <label className="text-xs text-white/60">EMAIL</label>

                        <input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none focus:border-white/20"
                            placeholder="admin@nigine.com"
                        />
                    </div>

                    <div>
                        <label className="text-xs text-white/60">PASSWORD</label>

                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none focus:border-white/20"
                            placeholder="123456"
                        />
                    </div>

                    {error && (
                        <div className="text-sm text-red-400">
                            {error}
                        </div>
                    )}

                    <button
                        onClick={handleLogin}
                        className="mt-2 w-full rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 px-4 py-3 text-sm font-semibold hover:opacity-90"
                    >
                        Access System
                    </button>

                </div>
            </div>

        </div>
    )
}