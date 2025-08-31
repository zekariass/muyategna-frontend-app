// import { z } from "zod";

// const envSchema = z.object({
//     NEXT_PUBLIC_API_URL: z.url(),          // Spring Boot base URL (internal/private)
//     KEYCLOAK_ISSUER: z.url(),              // e.g. https://auth.example.com/realms/myrealm
//     KEYCLOAK_CLIENT_ID: z.string(),
//     KEYCLOAK_CLIENT_SECRET: z.string().optional(),  // public SPA flow shouldn't need it; route handler can still use PKCE no secret
//     NEXT_PUBLIC_APP_URL: z.url(),          // e.g. https://frontend.example.com
//     KEYCLOAK_REDIRECT_URI: z.url(),        // e.g. https://frontend.example.com/api/auth/callback
//     COOKIE_NAME_ACCESS: z.string().default("kc_at"),
//     COOKIE_NAME_REFRESH: z.string().default("kc_rt"),
//     NODE_ENV: z.enum(["development", "production", "test"]).default("development")
// });

// export const env = envSchema.parse({
//     NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
//     KEYCLOAK_ISSUER: process.env.KEYCLOAK_ISSUER,
//     KEYCLOAK_CLIENT_ID: process.env.KEYCLOAK_CLIENT_ID,
//     KEYCLOAK_CLIENT_SECRET: process.env.KEYCLOAK_CLIENT_SECRET,
//     NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
//     KEYCLOAK_REDIRECT_URI: process.env.KEYCLOAK_REDIRECT_URI,
//     COOKIE_NAME_ACCESS: process.env.COOKIE_NAME_ACCESS,
//     COOKIE_NAME_REFRESH: process.env.COOKIE_NAME_REFRESH,
//     NODE_ENV: process.env.NODE_ENV,
// });


import { z } from "zod";

// 1️⃣ Define server-only env
const serverEnvSchema = z.object({
    KEYCLOAK_CLIENT_SECRET: z.string().optional(),
    NEXT_PUBLIC_DEFAULT_COUNTRY: z.string().default("ET"),
    NEXT_PUBLIC_DEFAULT_LANGUAGE: z.string().default("am_ET"),
});

// 2️⃣ Define client-exposed env
const clientEnvSchema = z.object({
    NEXT_PUBLIC_API_URL: z.url(),
    NEXT_PUBLIC_APP_URL: z.url(),
    NEXT_PUBLIC_KEYCLOAK_ISSUER: z.url(),
    NEXT_PUBLIC_KEYCLOAK_CLIENT_ID: z.string(),
    NEXT_PUBLIC_KEYCLOAK_REDIRECT_URI: z.url(),
    NEXT_PUBLIC_KEYCLOAK_LOGOUT_REDIRECT_URI: z.url().optional(),
    COOKIE_NAME_ACCESS: z.string().default("kc_at"),
    COOKIE_NAME_REFRESH: z.string().default("kc_rt"),
    NEXT_PUBLIC_NODE_ENV: z.enum(["development", "production", "test"]).default("development"),


});

// 3️⃣ Parse env variables
export const serverEnv = serverEnvSchema.parse({
    KEYCLOAK_CLIENT_SECRET: process.env.KEYCLOAK_CLIENT_SECRET,
    NEXT_PUBLIC_DEFAULT_COUNTRY: process.env.NEXT_PUBLIC_DEFAULT_COUNTRY,
    NEXT_PUBLIC_DEFAULT_LANGUAGE: process.env.NEXT_PUBLIC_DEFAULT_LANGUAGE,
});

export const clientEnv = clientEnvSchema.parse({
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_KEYCLOAK_ISSUER: process.env.NEXT_PUBLIC_KEYCLOAK_ISSUER,
    NEXT_PUBLIC_KEYCLOAK_CLIENT_ID: process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID,
    NEXT_PUBLIC_KEYCLOAK_REDIRECT_URI: process.env.NEXT_PUBLIC_KEYCLOAK_REDIRECT_URI,
    NEXT_PUBLIC_KEYCLOAK_LOGOUT_REDIRECT_URI: process.env.NEXT_PUBLIC_KEYCLOAK_LOGOUT_REDIRECT_URI,
    COOKIE_NAME_ACCESS: process.env.COOKIE_NAME_ACCESS,
    COOKIE_NAME_REFRESH: process.env.COOKIE_NAME_REFRESH,
    NEXT_PUBLIC_NODE_ENV: process.env.NEXT_PUBLIC_NODE_ENV,
});
