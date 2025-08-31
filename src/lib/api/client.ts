// import { ApiResponse } from "@/types/backend-response-type";

import { ApiResponse } from "@/types/backend-response-type";
import { serverEnv } from "../env";

// /** Client-side fetch to call our BFF proxy */
// export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
//     const res = await fetch(`/api/proxy${path.startsWith("/") ? "" : "/"}${path}`, {
//         ...init,
//         headers: {
//             "Content-Type": "application/json",
//             ...(init?.headers ?? {}),
//         },
//         // no need for credentials if same-site cookies
//     });
//     if (!res.ok) {
//         const err = await safeJson(res);
//         throw new Error(err?.error || `API error ${res.status}`);
//     }

//     const json: ApiResponse<T> = await res.json();
//     return json.data;
// }

// async function safeJson(r: Response) {
//     try {
//         return await r.json();
//     } catch {
//         return null;
//     }
// }



export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
    const DEFAULT_COUNTRY = serverEnv.NEXT_PUBLIC_DEFAULT_COUNTRY ?? "US";
    const DEFAULT_LANGUAGE = serverEnv.NEXT_PUBLIC_DEFAULT_LANGUAGE ?? "en";

    console.log("Default Country:", DEFAULT_COUNTRY);
    console.log("Default Language:", DEFAULT_LANGUAGE);

    const res = await fetch(`/api/proxy${path.startsWith("/") ? "" : "/"}${path}`, {
        ...init,
        headers: {
            "Content-Type": "application/json",
            "X-Country-Code": DEFAULT_COUNTRY,
            "X-Language-Code": DEFAULT_LANGUAGE,
            ...(init?.headers ?? {}),
        },
        credentials: "include",
    });

    if (!res.ok) {
        const err = await safeJson(res);
        throw new Error(err?.error || err?.detail || `API error ${res.status}`);
    }

    const json: ApiResponse<T> = await res.json();
    // console.log("=========================> API Response Data:", json.data);
    return json.data;
}


async function safeJson(r: Response) { try { return await r.json(); } catch { return null; } }