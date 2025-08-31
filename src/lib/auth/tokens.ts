import { clientEnv } from "@/lib/env";
import { endpoints } from "./keycloak";
import { getAccessToken, getRefreshToken, setTokens, clearTokens } from "./cookies";

export async function exchangeCodeForTokens(code: string, codeVerifier: string) {
    const body = new URLSearchParams({
        grant_type: "authorization_code",
        client_id: clientEnv.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID,
        redirect_uri: clientEnv.NEXT_PUBLIC_KEYCLOAK_REDIRECT_URI,
        code,
        code_verifier: codeVerifier,
    });

    const res = await fetch(endpoints.token, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
        cache: "no-store",
    });

    if (!res.ok) throw new Error("Token exchange failed");
    const json = await res.json();
    setTokens(json.access_token, json.refresh_token, json.id_token);
    return json;
}

export async function refreshTokensIfNeeded(): Promise<string | null> {
    const rt = await getRefreshToken();
    if (!rt) return null;

    const body = new URLSearchParams({
        grant_type: "refresh_token",
        client_id: clientEnv.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID,
        refresh_token: rt,
    });

    const res = await fetch(endpoints.token, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
        cache: "no-store",
    });

    if (!res.ok) {
        clearTokens();
        return null;
    }

    const json = await res.json();
    setTokens(json.access_token, json.refresh_token ?? rt, json.id_token);
    return json.access_token as string;
}

/** Returns a valid access token, attempting refresh if needed (cheap check: 401 handled in proxy) */
export async function getValidAccessToken() {
    // We deliberately *don’t* decode/inspect exp; instead, proxy handles 401 & refresh on demand.
    return getAccessToken();
}
