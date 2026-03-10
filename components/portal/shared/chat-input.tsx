"use client";

import { Send } from "lucide-react";

type ChatInputProps = {
    placeholder: string;
    helperText?: string;
};

export default function ChatInput({
    placeholder,
    helperText,
}: ChatInputProps) {
    return (
        <>
            <div className="mt-8 flex items-center gap-3">
                <input
                    placeholder={placeholder}
                    className="h-14 flex-1 rounded-2xl border border-[#000A14]/10 bg-[#FDFDFE] px-5 text-[15px] text-[#000A14] outline-none placeholder:text-[#000A14]/35"
                />

                <button className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#212F8A] text-white shadow-[0_10px_24px_rgba(33,47,138,0.22)] transition hover:brightness-105">
                    <Send size={20} />
                </button>
            </div>

            {helperText ? (
                <p className="mt-4 text-center text-sm text-[#000A14]/45">
                    {helperText}
                </p>
            ) : null}
        </>
    );
}