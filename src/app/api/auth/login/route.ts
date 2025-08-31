import { NextRequest, NextResponse } from "next/server";
import { endpoints, kc } from "@/lib/auth/keycloak";

// Simple PKCE utils (you can extract to a util)
async function sha256(verifier: string) {
    const data = new TextEncoder().encode(verifier);
    const digest = await crypto.subtle.digest("SHA-256", data);
    return Buffer.from(digest).toString("base64url");
}
function randomString(n = 64) {
    const arr = crypto.getRandomValues(new Uint8Array(n));
    return Buffer.from(arr).toString("base64url");
}

export async function GET(req: NextRequest) {
    const state = randomString(24);
    const codeVerifier = randomString(64);
    const codeChallenge = await sha256(codeVerifier);

    // Store verifier & state in a short-lived cookie
    const res = NextResponse.redirect(`${endpoints.authorize}?` + new URLSearchParams({
        client_id: kc.clientId,
        redirect_uri: kc.redirectUri,
        response_type: "code",
        scope: "openid profile email",
        code_challenge_method: "S256",
        code_challenge: codeChallenge,
        state,
    }).toString());

    // res.cookies.set("pkce_verifier", codeVerifier, { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 300 });
    // res.cookies.set("oidc_state", state, { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 300 });

    const isProd = process.env.NODE_ENV === "production";

    res.cookies.set("pkce_verifier", codeVerifier, { httpOnly: true, secure: isProd, sameSite: "lax", path: "/", maxAge: 300 });
    res.cookies.set("oidc_state", state, { httpOnly: true, secure: isProd, sameSite: "lax", path: "/", maxAge: 300 });


    return res;
}
