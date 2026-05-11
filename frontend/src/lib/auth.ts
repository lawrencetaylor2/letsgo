// lib/auth.ts
export const GATEWAY_URL =
    process.env.NEXT_PUBLIC_GATEWAY_URL ?? "http://localhost:8081";

export function redirectToLogin() {
    // Sends browser to gateway → gateway redirects to auth server
    window.location.href = `${GATEWAY_URL}/oauth2/authorization/spring`;
}

export function redirectToGoogleLogin() {
    window.location.href = `${GATEWAY_URL}/oauth2/authorization/google`;
}

export function redirectToLogout() {
    window.location.href = `${GATEWAY_URL}/logout`;
}
