export default function PortalLoading() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-[#FDFDFE] text-[#000A14]">
            <div className="flex flex-col items-center gap-4">
                <div className="h-11 w-11 animate-spin rounded-full border-4 border-[#212F8A]/15 border-t-[#212F8A]" />
                <p className="text-sm text-[#000A14]/65">Loading portal...</p>
            </div>
        </main>
    );
}