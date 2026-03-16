import PortalPageHeader from "@/components/portal/shared/portal-page-header";
import AssistantIntroCard from "@/components/portal/shared/assistant-intro-card";
import ChatInput from "@/components/portal/shared/chat-input";
import { Sparkles } from "lucide-react";

export default function PresidentChatbotPage() {
    return (
        <div className="px-8 py-7">
            <PortalPageHeader
                title="President AI Assistant"
                subtitle="Ask about system activity, departments, and executive insights"
            />

            <div className="mt-6">
                <AssistantIntroCard
                    title="Nigine Executive Assistant"
                    description="Ask about university activity, department uploads, document usage, and system-wide trends."
                />
            </div>

            <section className="mt-6 rounded-[22px] border border-[#000A14]/10 bg-white p-6 shadow-[0_10px_26px_rgba(0,10,20,0.05)]">
                <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#212F8A]/8 text-[#212F8A]">
                        <Sparkles size={18} />
                    </div>

                    <div className="w-full rounded-2xl bg-[#F7F8FC] px-5 py-5 text-[15px] leading-8 text-[#000A14]">
                        Hello! I&apos;m the Nigine executive assistant. I can help you
                        explore system activity, department analytics, and institutional
                        document insights.
                    </div>
                </div>

                <ChatInput
                    placeholder="Ask about university analytics..."
                    helperText="Example: Which department uploaded the most documents this week?"
                />
            </section>
        </div>
    );
}