export type EngagementItem = {
    post: string;
    value: number;
};

export type RecentPost = {
    id: string;
    title: string;
    date: string;
    reach: string;
    engagement: string;
    link?: string;
};

export type FacebookSummary = {
    totalReach: number;
    totalEngagement: number;
    totalPosts: number;
};

export type FacebookOverviewResponse = {
    summary: FacebookSummary;
    engagementData: EngagementItem[];
    recentPosts: RecentPost[];
};