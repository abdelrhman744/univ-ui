import PortalPageHeader from "@/components/portal/shared/portal-page-header";
import AssistantIntroCard from "@/components/portal/shared/assistant-intro-card";
import ChatInput from "@/components/portal/shared/chat-input";
import { Sparkles } from "lucide-react";

export default function GuestPage() {
    return (
        <div className="mx-auto max-w-5xl">
            <PortalPageHeader
                title="Guest AI Assistant"
                subtitle="Ask about public university information"
            />

            <div className="mt-6">
                <AssistantIntroCard
                    title="Ask about public university information"
                    description="Guests can ask the AI assistant about public documents, departments, regulations, tuition, and general university information."
                />
            </div>

            <section className="mt-6 rounded-[22px] border border-[#000A14]/10 bg-white p-6 shadow-[0_10px_26px_rgba(0,10,20,0.05)]">
                <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#212F8A]/8 text-[#212F8A]">
                        <Sparkles size={18} />
                    </div>

                    <div className="w-full rounded-2xl bg-[#F7F8FC] px-5 py-5">
                        <p className="text-sm text-[#000A14]">
                            Hello! I&apos;m the Nigine AI assistant.
                        </p>

                        <p className="mt-3 text-sm leading-7 text-[#000A14]/70">
                            You can ask me about public university information such as
                            regulations, departments, tuition fees, or announcements.
                        </p>

                        <p className="mt-3 text-sm leading-7 text-[#000A14]/70">
                            Guests only have access to public information.
                        </p>

                        <p className="mt-3 text-xs text-[#000A14]/40">04:54 PM</p>
                    </div>
                </div>

                <ChatInput
                    placeholder="Ask about public university information..."
                    helperText="Press Enter to send • Guest access limited to public information only"
                />
            </section>
        </div>
    );
}