// import { NextRequest, NextResponse } from "next/server";
// import { exchangeCodeForTokens } from "@/lib/auth/tokens";

// export async function GET(req: NextRequest) {
//     const url = new URL(req.url);
//     const code = url.searchParams.get("code");
//     const state = url.searchParams.get("state");
//     const cookies = req.cookies;
//     const savedState = cookies.get("oidc_state")?.value;
//     const codeVerifier = cookies.get("pkce_verifier")?.value;

//     if (!code || !state || !savedState || state !== savedState || !codeVerifier) {
//         return NextResponse.json({ error: "Invalid OIDC callback" }, { status: 400 });
//     }

// try {
//     await exchangeCodeForTokens(code, codeVerifier);
// } catch {
//     return NextResponse.json({ error: "Token exchange failed" }, { status: 400 });
// }

//     const res = NextResponse.redirect("/");
//     res.cookies.delete("oidc_state");
//     res.cookies.delete("pkce_verifier");
//     return res;
// }
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { exchangeCodeForTokens } from "@/lib/auth/tokens";

export async function GET(req: Request) {
    const url = new URL(req.url);
    const code = url.searchParams.get("code");
    const state = url.searchParams.get("state");

    const c = await cookies();
    const savedState = c.get("oidc_state")?.value;
    const codeVerifier = c.get("pkce_verifier")?.value;

    if (!code || !state || !savedState || state !== savedState || !codeVerifier) {
        return NextResponse.json({ error: "Invalid OIDC callback" }, { status: 400 });
    }

    try {
        await exchangeCodeForTokens(code, codeVerifier);
    } catch (err: any) {
        console.error("Token exchange failed:", err);
        return NextResponse.json({ error: "Token exchange failed", detail: err.message }, { status: 400 });
    }

    // Use absolute URL for redirect
    const baseUrl = url.origin;
    const res = NextResponse.redirect(baseUrl);

    c.delete("oidc_state");
    c.delete("pkce_verifier");

    return res;
}



