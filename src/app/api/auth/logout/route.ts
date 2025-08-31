import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { endpoints, kc } from "@/lib/auth/keycloak";
import { clearTokens } from "@/lib/auth/cookies";

// async function clearTokens() {
//     const c = await cookies();
//     c.delete("access_token");
//     c.delete("refresh_token");
//     c.delete("id_token"); // ✅ also remove after logout
//     c.delete("oidc_state");
//     c.delete("pkce_verifier");
// }

export async function GET() {
    const c = await cookies();
    const idToken = c.get("id_token")?.value; // ✅ grab id_token first

    await clearTokens();

    // Build logout URL with required params
    const logoutUrl = new URL(endpoints.logout);
    logoutUrl.searchParams.set("post_logout_redirect_uri", kc.logoutRedirectUri);

    if (idToken) {
        logoutUrl.searchParams.set("id_token_hint", idToken); // ✅ required
    }

    return NextResponse.redirect(logoutUrl.toString());
}
