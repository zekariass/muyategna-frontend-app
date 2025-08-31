import { cookies } from "next/headers";
import { clientEnv as env } from "@/lib/env";

const common = {
    httpOnly: true,
    secure: true,
    sameSite: "lax" as const,
    path: "/",
};

export async function setTokens(accessToken: string, refreshToken: string, idToken: string) {
    const c = await cookies();
    c.set(env.COOKIE_NAME_ACCESS, accessToken, { ...common, maxAge: 60 * 5 }); // ~50m
    c.set(env.COOKIE_NAME_REFRESH, refreshToken, { ...common, maxAge: 60 * 60 * 24 * 7 }); // 7d
    c.set("id_token", idToken, { ...common, maxAge: 60 * 5 }); // 7d, for logout
}

export async function clearTokens() {
    const c = await cookies();
    c.delete(env.COOKIE_NAME_ACCESS);
    c.delete(env.COOKIE_NAME_REFRESH);
    c.delete("id_token"); // also remove after logout
}

export async function getAccessToken() {
    const c = await cookies();
    return c.get(env.COOKIE_NAME_ACCESS)?.value;
}
export async function getRefreshToken() {
    const c = await cookies();
    return c.get(env.COOKIE_NAME_REFRESH)?.value;
}

export async function getIdToken() {
    const c = await cookies();
    return c.get("id_token")?.value;
}
