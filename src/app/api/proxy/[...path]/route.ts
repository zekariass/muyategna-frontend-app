// import { NextRequest, NextResponse } from "next/server";
// import { serverApi } from "@/lib/api/server";
// import { getValidAccessToken, refreshTokensIfNeeded } from "@/lib/auth/tokens";

// export const runtime = "nodejs"; // ensure Node runtime for axios & cookies

// export async function GET(req: NextRequest, { params }: { params: { path: string[] } }) {

//     return handleProxy(req, params);
// }
// export async function POST(req: NextRequest, { params }: { params: { path: string[] } }) {
//     return handleProxy(req, params);
// }
// export async function PUT(req: NextRequest, { params }: { params: { path: string[] } }) {
//     return handleProxy(req, params);
// }
// export async function PATCH(req: NextRequest, { params }: { params: { path: string[] } }) {
//     return handleProxy(req, params);
// }
// export async function DELETE(req: NextRequest, { params }: { params: { path: string[] } }) {
//     return handleProxy(req, params);
// }

// async function handleProxy(req: NextRequest, params: { path: string[] }) {
//     const path = "/" + params.path.join("/");
//     const method = req.method as any;
//     const body = method === "GET" || method === "DELETE" ? undefined : await req.text(); // pass raw

//     let at = await getValidAccessToken();

//     try {
//         const res = await serverApi.request({
//             url: path,
//             method,
//             data: body,
//             headers: {
//                 "Content-Type": req.headers.get("content-type") ?? undefined,
//                 Authorization: at ? `Bearer ${at}` : undefined,
//             },
//             // forward query params
//             params: Object.fromEntries(new URL(req.url).searchParams.entries()),
//             validateStatus: () => true,
//         });

//         // If 401 from Spring -> try refresh once
//         if (res.status === 401) {
//             const newAt = await refreshTokensIfNeeded();
//             if (newAt) {
//                 const retry = await serverApi.request({
//                     url: path,
//                     method,
//                     data: body,
//                     headers: {
//                         "Content-Type": req.headers.get("content-type") ?? undefined,
//                         Authorization: `Bearer ${newAt}`,
//                     },
//                     params: Object.fromEntries(new URL(req.url).searchParams.entries()),
//                     validateStatus: () => true,
//                 });
//                 return toNextResponse(retry);
//             }
//         }

//         return toNextResponse(res);
//     } catch (e: any) {
//         return NextResponse.json({ error: "Proxy error", detail: e.message }, { status: 502 });
//     }
// }

// function toNextResponse(res: any) {
//     const headers = new Headers();
//     for (const [k, v] of Object.entries(res.headers ?? {})) {
//         if (typeof v === "string") headers.set(k, v);
//     }
//     return new NextResponse(res.data ? JSON.stringify(res.data) : null, {
//         status: res.status,
//         headers,
//     });
// }



// import { NextRequest, NextResponse } from "next/server";
// import { serverApi } from "@/lib/api/server";
// import { getValidAccessToken, refreshTokensIfNeeded } from "@/lib/auth/tokens";

// export const runtime = "nodejs"; // required for axios + cookies

// export async function GET(req: NextRequest, context: { params: { path: string[] } }) {
//     const params = await context.params;
//     return handleProxy(req, params);
// }

// export async function POST(req: NextRequest, context: { params: { path: string[] } }) {
//     const params = await context.params;
//     return handleProxy(req, params);
// }

// export async function PUT(req: NextRequest, context: { params: { path: string[] } }) {
//     const params = await context.params;
//     return handleProxy(req, params);
// }

// export async function PATCH(req: NextRequest, context: { params: { path: string[] } }) {
//     const params = await context.params;
//     return handleProxy(req, params);
// }

// export async function DELETE(req: NextRequest, context: { params: { path: string[] } }) {
//     const params = await context.params;
//     return handleProxy(req, params);
// }

// // -------------------- Proxy Logic --------------------
// async function handleProxy(req: NextRequest, params: { path: string[] }) {
//     const path = "/" + params.path.join("/");
//     const method = req.method as any;
//     const body = method === "GET" || method === "DELETE" ? undefined : await req.text();
//     const queryParams = Object.fromEntries(new URL(req.url).searchParams.entries());

//     let accessToken = await getValidAccessToken();

//     try {
//         const res = await serverApi.request({
//             url: path,
//             method,
//             data: body,
//             headers: {
//                 "Content-Type": req.headers.get("content-type") ?? undefined,
//                 Authorization: accessToken ? `Bearer ${accessToken}` : undefined,
//             },
//             params: queryParams,
//             validateStatus: () => true,
//         });

//         // Retry once if 401
//         if (res.status === 401) {
//             const newAccessToken = await refreshTokensIfNeeded();
//             if (newAccessToken) {
//                 const retry = await serverApi.request({
//                     url: path,
//                     method,
//                     data: body,
//                     headers: {
//                         "Content-Type": req.headers.get("content-type") ?? undefined,
//                         Authorization: `Bearer ${newAccessToken}`,
//                     },
//                     params: queryParams,
//                     validateStatus: () => true,
//                 });
//                 return toNextResponse(retry);
//             }
//         }

//         return toNextResponse(res);
//     } catch (e: any) {
//         return NextResponse.json({ error: "Proxy error", detail: e.message }, { status: 502 });
//     }
// }

// function toNextResponse(res: any) {
//     const headers = new Headers();
//     for (const [k, v] of Object.entries(res.headers ?? {})) {
//         if (typeof v === "string") headers.set(k, v);
//     }
//     return new NextResponse(res.data ? JSON.stringify(res.data) : null, {
//         status: res.status,
//         headers,
//     });
// }



import { NextRequest, NextResponse } from "next/server";
import { serverApi } from "@/lib/api/server";
import { getValidAccessToken, refreshTokensIfNeeded } from "@/lib/auth/tokens";

export const runtime = "nodejs"; // required for axios + cookies

export async function GET(req: NextRequest, context: { params: { path: string[] } }) {
    const params = await context.params;
    return handleProxy(req, params);
}

export async function POST(req: NextRequest, context: { params: { path: string[] } }) {
    const params = await context.params;
    return handleProxy(req, params);
}

export async function PUT(req: NextRequest, context: { params: { path: string[] } }) {
    const params = await context.params;
    return handleProxy(req, params);
}

export async function PATCH(req: NextRequest, context: { params: { path: string[] } }) {
    const params = await context.params;
    return handleProxy(req, params);
}

export async function DELETE(req: NextRequest, context: { params: { path: string[] } }) {
    const params = await context.params;
    return handleProxy(req, params);
}

// -------------------- Proxy Logic --------------------
async function handleProxy(req: NextRequest, params: { path: string[] }) {
    const path = "/" + params.path.join("/");
    const method = req.method as any;
    const body = method === "GET" || method === "DELETE" ? undefined : await req.text();
    const queryParams = Object.fromEntries(new URL(req.url).searchParams.entries());

    let accessToken = await getValidAccessToken();

    try {
        const res = await serverApi.request({
            url: path,
            method,
            data: body,
            headers: {
                "Content-Type": req.headers.get("content-type") ?? undefined,
                Authorization: accessToken ? `Bearer ${accessToken}` : undefined,
                "X-Country-Code": req.headers.get("X-Country-Code"),
                "X-Language-Code": req.headers.get("X-Language-Code")
            },
            params: queryParams,
            validateStatus: () => true,
        });

        // Retry once if 401
        if (res.status === 401) {
            const newAccessToken = await refreshTokensIfNeeded();
            if (newAccessToken) {
                const retry = await serverApi.request({
                    url: path,
                    method,
                    data: body,
                    headers: {
                        "Content-Type": req.headers.get("content-type") ?? undefined,
                        Authorization: `Bearer ${newAccessToken}`,
                        "X-Country-Code": req.headers.get("X-Country-Code"),
                        "X-Language-Code": req.headers.get("X-Language-Code"),
                    },
                    params: queryParams,
                    validateStatus: () => true,
                });
                return toNextResponse(retry);
            }
        }

        return toNextResponse(res);
    } catch (e: any) {
        return NextResponse.json({ error: "Proxy error", detail: e.message }, { status: 502 });
    }
}

function toNextResponse(res: any) {
    const headers = new Headers();
    for (const [k, v] of Object.entries(res.headers ?? {})) {
        if (typeof v === "string") headers.set(k, v);
    }
    return new NextResponse(res.data ? JSON.stringify(res.data) : null, {
        status: res.status,
        headers,
    });
}
