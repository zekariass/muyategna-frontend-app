import { NextResponse } from "next/server";
import { refreshTokensIfNeeded } from "@/lib/auth/tokens";

export async function POST() {
    const at = await refreshTokensIfNeeded();
    return NextResponse.json({ ok: !!at });
}
