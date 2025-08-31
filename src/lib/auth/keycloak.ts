import { clientEnv as env } from "@/lib/env";


export const kc = {
    issuer: env.NEXT_PUBLIC_KEYCLOAK_ISSUER.replace(/\/$/, ""),
    clientId: env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID,
    redirectUri: env.NEXT_PUBLIC_KEYCLOAK_REDIRECT_URI,
    logoutRedirectUri: env.NEXT_PUBLIC_KEYCLOAK_LOGOUT_REDIRECT_URI,
};

export const endpoints = {
    authorize: `${kc.issuer}/protocol/openid-connect/auth`,
    token: `${kc.issuer}/protocol/openid-connect/token`,
    logout: `${kc.issuer}/protocol/openid-connect/logout`,
    jwks: `${kc.issuer}/protocol/openid-connect/certs`,
};
