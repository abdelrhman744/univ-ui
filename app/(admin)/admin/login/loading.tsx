// app/login/loading.tsx
export default function LoginLoading() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-[#070c16] text-white">
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
                <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-white/20 border-t-white" />
                <p className="mt-4 text-sm text-white/70">Preparing sign in...</p>
            </div>
        </main>
    );
}