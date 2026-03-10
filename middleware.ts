import { NextRequest, NextResponse } from "next/server"

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl
    const isLoggedIn = request.cookies.get("admin-session")?.value

    // اسمح بصفحة اللوجين بدون ريديركت
    if (pathname === "/admin/login") {
        return NextResponse.next()
    }

    // أي صفحة تحت /admin تحتاج تسجيل دخول
    if (pathname.startsWith("/admin") && !isLoggedIn) {
        return NextResponse.redirect(new URL("/admin/login", request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ["/admin/:path*"],
}