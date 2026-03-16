import { NextResponse } from "next/server";
import type { FacebookOverviewResponse } from "@/lib/types/media";

export async function GET() {
    const data: FacebookOverviewResponse = {
        summary: {
            totalReach: 18300,
            totalEngagement: 6420,
            totalPosts: 12,
        },
        engagementData: [
            { post: "Post 1", value: 3200 },
            { post: "Post 2", value: 4700 },
            { post: "Post 3", value: 3900 },
            { post: "Post 4", value: 5200 },
        ],
        recentPosts: [
            {
                id: "post-1",
                title: "Open Day Announcement",
                date: "March 8, 2026",
                reach: "5.2K reach",
                engagement: "1.8K engagement",
                link: "https://facebook.com",
            },
            {
                id: "post-2",
                title: "Sports Event Coverage",
                date: "March 5, 2026",
                reach: "4.8K reach",
                engagement: "1.6K engagement",
                link: "https://facebook.com",
            },
            {
                id: "post-3",
                title: "Cultural Festival Highlights",
                date: "March 2, 2026",
                reach: "4.1K reach",
                engagement: "1.2K engagement",
                link: "https://facebook.com",
            },
        ],
    };

    return NextResponse.json(data, { status: 200 });
}