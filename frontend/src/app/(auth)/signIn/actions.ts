"use server";

import { cookies, headers } from "next/headers";
import { getActionErrorMessageFromStatus } from "./errors";

export type MagicLinkResult =
    | { success: true; email: string }
    | {
          success: false;
          errorCode: string;
          errorMessage: string;
      };

export async function sendMagicLink(
    prevState: MagicLinkResult | null,
    formData: FormData,
): Promise<MagicLinkResult> {
    const username = (formData.get("username") as string | null)?.trim() ?? "";

    if (!username) {
        return {
            success: false,
            errorCode: "missing_username",
            errorMessage: "Please enter your email or username.",
        };
    }

    // Read the CSRF token from the cookie store (server-side)
    const cookieStore = await cookies();
    console.log("Cookie:", cookieStore.toString());

    const csrfToken = cookieStore.get("XSRF-TOKEN")?.value ?? "";

    try {
        const res = await fetch("http://localhost:8081/magic-link/generate", {
            method: "POST",
            headers: {
                "X-XSRF-TOKEN": csrfToken,

                // Forward cookies so the backend session cookie is included
                Cookie: cookieStore.toString(),
            },
            body: new URLSearchParams(
                Object.fromEntries(formData.entries()) as Record<
                    string,
                    string
                >,
            ),

            // 'credentials: include' is a browser concept — not needed server-side.
            // The Cookie header above handles session forwarding.
            cache: "no-store",
        });

        if (!res.ok) {
            console.log("Error:", res.status, res.statusText);
            const debug = await res.json().catch(() => ({}));
            console.log("Backend error payload:", debug);

            const mapped = getActionErrorMessageFromStatus(res.status);
            return {
                success: false,
                errorCode: mapped.errorCode,
                errorMessage: mapped.errorMessage,
            };
        }

        return { success: true, email: username };
    } catch {
        return {
            success: false,
            errorCode: "network_error",
            errorMessage:
                "Can’t reach the sign-in server. Check your connection and try again.",
        };
    }
}
