export default function LoginLoading() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-[#FDFDFE] text-[#000A14]">
            <div className="w-full max-w-md rounded-[28px] border border-[#000A14]/10 bg-white p-8 text-center shadow-[0_20px_60px_rgba(0,10,20,0.10)]">
                <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#212F8A]/15 border-t-[#212F8A]" />
                <p className="mt-4 text-sm text-[#000A14]/65">Preparing sign in...</p>
            </div>
        </main>
    );
}