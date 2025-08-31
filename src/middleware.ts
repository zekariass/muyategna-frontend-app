import { NextRequest, NextResponse } from "next/server";
import { clientEnv } from "@/lib/env";

export function middleware(req: NextRequest) {
    const at = req.cookies.get(clientEnv.COOKIE_NAME_ACCESS)?.value;

    // Protect everything under /protected (example)
    if (req.nextUrl.pathname.startsWith("/protected") && !at) {
        const login = new URL("/api/auth/login", req.url);
        return NextResponse.redirect(login);
    }
    return NextResponse.next();
}

export const config = {
    matcher: ["/protected/:path*"],
};
