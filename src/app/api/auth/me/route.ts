import { NextResponse } from "next/server";
import { getAccessToken } from "@/lib/auth/cookies";
import { jwtDecode } from "jwt-decode";


export async function GET() {
    const accessToken = await getAccessToken();
    if (!accessToken) return NextResponse.json({ loggedIn: false });

    try {
        const decoded: any = jwtDecode(accessToken);
        return NextResponse.json({
            loggedIn: true,
            user: {
                name: decoded.name,
                email: decoded.email,
                sub: decoded.sub,
            },
        });
    } catch {
        return NextResponse.json({ loggedIn: false });
    }
}
