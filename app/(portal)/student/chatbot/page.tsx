import PortalPageHeader from "@/components/portal/shared/portal-page-header";
import AssistantIntroCard from "@/components/portal/shared/assistant-intro-card";
import ChatInput from "@/components/portal/shared/chat-input";
import { Sparkles } from "lucide-react";

export default function StudentChatbotPage() {
    return (
        <div className="px-8 py-7">
            <PortalPageHeader
                title="Student AI Assistant"
                subtitle="Ask about your academic documents and university information"
            />

            <div className="mt-6">
                <AssistantIntroCard
                    title="Nigine AI Assistant"
                    description="Your personal academic assistant. Ask me anything about your program regulations, course materials, academic calendar, or general university information."
                />
            </div>

            <section className="mt-6 rounded-[22px] border border-[#000A14]/10 bg-white p-6 shadow-[0_10px_26px_rgba(0,10,20,0.05)]">
                <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#212F8A]/8 text-[#212F8A]">
                        <Sparkles size={18} />
                    </div>

                    <div className="w-full rounded-2xl bg-[#F7F8FC] px-5 py-5 text-[15px] leading-8 text-[#000A14]">
                        Hello! I&apos;m the Nigine AI assistant. I can help you with
                        program regulations, academic documents, course information, and
                        general university questions. How can I assist you today?
                    </div>
                </div>

                <ChatInput
                    placeholder="Ask about your academic documents..."
                    helperText="AI assistant can help with program regulations, course materials, and general university information."
                />
            </section>
        </div>
    );
}