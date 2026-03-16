"use client";

import { useEffect, useMemo, useState } from "react";
import PortalPageHeader from "@/components/portal/shared/portal-page-header";
import {
    BarChart,
    Bar,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import type { FacebookOverviewResponse } from "@/lib/types/media";

export default function MediaCenterFacebookPage() {
    const [data, setData] = useState<FacebookOverviewResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadFacebookOverview = async () => {
            try {
                setLoading(true);
                setError("");

                const res = await fetch("/api/media/facebook/overview", {
                    cache: "no-store",
                });

                if (!res.ok) {
                    throw new Error("Failed to fetch Facebook overview.");
                }

                const json: FacebookOverviewResponse = await res.json();
                setData(json);
            } catch (err) {
                console.error(err);
                setError("Unable to load Facebook insights right now.");
            } finally {
                setLoading(false);
            }
        };

        loadFacebookOverview();
    }, []);

    const totalReach = useMemo(() => {
        if (!data?.summary) return 0;
        return data.summary.totalReach;
    }, [data]);

    const totalEngagement = useMemo(() => {
        if (!data?.summary) return 0;
        return data.summary.totalEngagement;
    }, [data]);

    const totalPosts = useMemo(() => {
        if (!data?.summary) return 0;
        return data.summary.totalPosts;
    }, [data]);

    return (
        <div className="px-8 py-7">
            <PortalPageHeader
                title="Facebook"
                subtitle="Review engagement, reach, and recent published content"
            />

            {loading ? (
                <div className="mt-6 rounded-[22px] border border-[#000A14]/10 bg-white p-6 shadow-[0_10px_26px_rgba(0,10,20,0.05)]">
                    <p className="text-sm text-[#000A14]/60">Loading Facebook insights...</p>
                </div>
            ) : error ? (
                <div className="mt-6 rounded-[22px] border border-red-200 bg-red-50 p-6 shadow-[0_10px_26px_rgba(0,10,20,0.05)]">
                    <p className="text-sm font-medium text-red-700">{error}</p>
                </div>
            ) : !data ? (
                <div className="mt-6 rounded-[22px] border border-[#000A14]/10 bg-white p-6 shadow-[0_10px_26px_rgba(0,10,20,0.05)]">
                    <p className="text-sm text-[#000A14]/60">No data available.</p>
                </div>
            ) : (
                <>
                    <div className="mt-7 grid gap-6 md:grid-cols-3">
                        <div className="rounded-[22px] border border-[#000A14]/10 bg-white p-6 shadow-[0_10px_26px_rgba(0,10,20,0.05)]">
                            <p className="text-sm text-[#000A14]/55">Total Reach</p>
                            <h3 className="mt-2 text-[28px] font-semibold text-[#000A14]">
                                {totalReach.toLocaleString()}
                            </h3>
                        </div>

                        <div className="rounded-[22px] border border-[#000A14]/10 bg-white p-6 shadow-[0_10px_26px_rgba(0,10,20,0.05)]">
                            <p className="text-sm text-[#000A14]/55">Total Engagement</p>
                            <h3 className="mt-2 text-[28px] font-semibold text-[#000A14]">
                                {totalEngagement.toLocaleString()}
                            </h3>
                        </div>

                        <div className="rounded-[22px] border border-[#000A14]/10 bg-white p-6 shadow-[0_10px_26px_rgba(0,10,20,0.05)]">
                            <p className="text-sm text-[#000A14]/55">Published Posts</p>
                            <h3 className="mt-2 text-[28px] font-semibold text-[#000A14]">
                                {totalPosts.toLocaleString()}
                            </h3>
                        </div>
                    </div>

                    <div className="mt-7 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                        <div className="rounded-[22px] border border-[#000A14]/10 bg-white p-6 shadow-[0_10px_26px_rgba(0,10,20,0.05)]">
                            <h3 className="text-[18px] font-semibold text-[#000A14]">
                                Post Engagement
                            </h3>

                            <div className="mt-6 h-[320px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={data.engagementData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#E8ECF3" />
                                        <XAxis dataKey="post" stroke="#000A14" fontSize={12} />
                                        <YAxis stroke="#000A14" fontSize={12} />
                                        <Tooltip />
                                        <Bar dataKey="value" fill="#212F8A" radius={[10, 10, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="rounded-[22px] border border-[#000A14]/10 bg-white p-6 shadow-[0_10px_26px_rgba(0,10,20,0.05)]">
                            <h3 className="text-[18px] font-semibold text-[#000A14]">
                                Recent Posts
                            </h3>

                            <div className="mt-5 space-y-4">
                                {data.recentPosts.map((item) => (
                                    <div
                                        key={item.id}
                                        className="rounded-2xl border border-[#000A14]/8 bg-[#F7F8FC] px-5 py-4"
                                    >
                                        <p className="text-[15px] font-semibold text-[#000A14]">
                                            {item.title}
                                        </p>

                                        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-[#000A14]/55">
                                            <span>{item.date}</span>
                                            <span>•</span>
                                            <span>{item.reach}</span>
                                            <span>•</span>
                                            <span>{item.engagement}</span>
                                        </div>

                                        {item.link && (
                                            <a
                                                href={item.link}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="mt-3 inline-flex text-sm font-medium text-[#212F8A] transition hover:opacity-80"
                                            >
                                                View Post
                                            </a>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}