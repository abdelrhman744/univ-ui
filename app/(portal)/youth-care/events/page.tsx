import PortalPageHeader from "@/components/portal/shared/portal-page-header";
import { CalendarDays, MapPin, Users } from "lucide-react";

const events = [
    {
        title: "Sports Event",
        date: "March 20, 2026",
        location: "Main Stadium",
        participants: "320 participants",
    },
    {
        title: "Cultural Festival",
        date: "March 24, 2026",
        location: "University Hall",
        participants: "420 participants",
    },
    {
        title: "Student Conference",
        date: "April 2, 2026",
        location: "Conference Center",
        participants: "280 participants",
    },
];

export default function YouthCareEventsPage() {
    return (
        <div className="px-8 py-7">
            <PortalPageHeader
                title="Events"
                subtitle="Browse university activities, programs, and student events"
            />

            <div className="mt-7 space-y-5">
                {events.map((event) => (
                    <div
                        key={event.title}
                        className="rounded-[22px] border border-[#000A14]/10 bg-white p-6 shadow-[0_10px_26px_rgba(0,10,20,0.05)]"
                    >
                        <h3 className="text-[18px] font-semibold text-[#000A14]">
                            {event.title}
                        </h3>

                        <div className="mt-4 flex flex-wrap gap-5 text-sm text-[#000A14]/65">
                            <span className="inline-flex items-center gap-2">
                                <CalendarDays size={16} />
                                {event.date}
                            </span>

                            <span className="inline-flex items-center gap-2">
                                <MapPin size={16} />
                                {event.location}
                            </span>

                            <span className="inline-flex items-center gap-2">
                                <Users size={16} />
                                {event.participants}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}